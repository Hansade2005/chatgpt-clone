"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import Sidebar from "@/components/Sidebar";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import WelcomeScreen from "@/components/WelcomeScreen";
import { Conversation, Message, ModelId } from "@/types/chat";
import {
  getAllConversations,
  saveConversation,
  deleteConversation as deleteConversationFromDB,
} from "@/lib/chatStore";
import { Menu, PanelLeftClose } from "lucide-react";

export default function Home() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState<ModelId>("gpt-4o");
  const [loaded, setLoaded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  );

  // Load conversations from IndexedDB on mount
  useEffect(() => {
    async function load() {
      try {
        const stored = await getAllConversations();
        if (stored.length > 0) {
          setConversations(stored);
        }
      } catch (e) {
        console.error("Failed to load conversations:", e);
      }
      setLoaded(true);
    }
    load();
  }, []);

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages, scrollToBottom]);

  // Persist conversation to IndexedDB
  const persistConversation = useCallback(async (conv: Conversation) => {
    try {
      await saveConversation(conv);
    } catch (e) {
      console.error("Failed to persist conversation:", e);
    }
  }, []);

  const createNewChat = useCallback(() => {
    const newConv: Conversation = {
      id: uuidv4(),
      title: "New Chat",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      messages: [],
      model: selectedModel,
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
    setSidebarOpen(false);
    persistConversation(newConv);
    return newConv;
  }, [selectedModel, persistConversation]);

  const handleSendMessage = useCallback(
    async (content: string) => {
      let targetConvId = activeConversationId;
      let targetConv: Conversation | undefined;

      // Create a new conversation if none is active
      if (!targetConvId) {
        const newConv = createNewChat();
        targetConvId = newConv.id;
        targetConv = newConv;
      }

      // Add user message
      const userMessage: Message = {
        id: uuidv4(),
        role: "user",
        content,
        created_at: new Date().toISOString(),
      };

      // Add placeholder assistant message for streaming
      const assistantMessageId = uuidv4();
      const assistantMessage: Message = {
        id: assistantMessageId,
        role: "assistant",
        content: "",
        created_at: new Date().toISOString(),
        model: selectedModel,
        isStreaming: true,
      };

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== targetConvId) return conv;
          const updatedMessages = [...conv.messages, userMessage, assistantMessage];
          return {
            ...conv,
            messages: updatedMessages,
            title:
              conv.title === "New Chat"
                ? content.slice(0, 40) + (content.length > 40 ? "..." : "")
                : conv.title,
            updated_at: new Date().toISOString(),
          };
        })
      );

      setIsLoading(true);
      setIsStreaming(true);

      // Abort controller for cancellation
      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content,
            conversationId: targetConvId,
            model: selectedModel,
          }),
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No response body");

        const decoder = new TextDecoder();
        let fullContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n\n").filter((line) => line.startsWith("data: "));

          for (const line of lines) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.done) {
                // Mark streaming as complete
                setConversations((prev) => {
                  const updated = prev.map((conv) => {
                    if (conv.id !== targetConvId) return conv;
                    return {
                      ...conv,
                      messages: conv.messages.map((msg) =>
                        msg.id === assistantMessageId
                          ? { ...msg, content: fullContent, isStreaming: false }
                          : msg
                      ),
                    };
                  });
                  // Persist the final state
                  const finalConv = updated.find((c) => c.id === targetConvId);
                  if (finalConv) persistConversation(finalConv);
                  return updated;
                });
              } else {
                fullContent += data.content;
                setConversations((prev) =>
                  prev.map((conv) => {
                    if (conv.id !== targetConvId) return conv;
                    return {
                      ...conv,
                      messages: conv.messages.map((msg) =>
                        msg.id === assistantMessageId
                          ? { ...msg, content: fullContent }
                          : msg
                      ),
                    };
                  })
                );
              }
            } catch {
              // Skip malformed JSON
            }
          }
        }
      } catch (error) {
        if ((error as Error).name === "AbortError") {
          // User cancelled - mark streaming as done
          setConversations((prev) => {
            const updated = prev.map((conv) => {
              if (conv.id !== targetConvId) return conv;
              return {
                ...conv,
                messages: conv.messages.map((msg) =>
                  msg.id === assistantMessageId
                    ? {
                        ...msg,
                        content: msg.content || "*(Generation stopped)*",
                        isStreaming: false,
                      }
                    : msg
                ),
              };
            });
            const finalConv = updated.find((c) => c.id === targetConvId);
            if (finalConv) persistConversation(finalConv);
            return updated;
          });
        } else {
          console.error("Failed to send message:", error);
          setConversations((prev) => {
            const updated = prev.map((conv) => {
              if (conv.id !== targetConvId) return conv;
              return {
                ...conv,
                messages: conv.messages.map((msg) =>
                  msg.id === assistantMessageId
                    ? {
                        ...msg,
                        content:
                          "Sorry, something went wrong. Please try again.",
                        isStreaming: false,
                      }
                    : msg
                ),
              };
            });
            const finalConv = updated.find((c) => c.id === targetConvId);
            if (finalConv) persistConversation(finalConv);
            return updated;
          });
        }
      } finally {
        setIsLoading(false);
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    [activeConversationId, createNewChat, selectedModel, persistConversation]
  );

  const handleStopGenerating = useCallback(() => {
    abortControllerRef.current?.abort();
  }, []);

  const handleDeleteConversation = useCallback(
    (id: string) => {
      setConversations((prev) => prev.filter((c) => c.id !== id));
      deleteConversationFromDB(id);
      if (activeConversationId === id) {
        setActiveConversationId(null);
      }
    },
    [activeConversationId]
  );

  const handlePinConversation = useCallback(
    (id: string) => {
      setConversations((prev) => {
        const updated = prev.map((conv) =>
          conv.id === id ? { ...conv, pinned: !conv.pinned } : conv
        );
        const conv = updated.find((c) => c.id === id);
        if (conv) persistConversation(conv);
        return updated;
      });
    },
    [persistConversation]
  );

  // Show loading state while IndexedDB loads
  if (!loaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#343541]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-white/20 border-t-emerald-400 rounded-full animate-spin" />
          <p className="text-sm text-gray-400">Loading conversations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#343541]">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={(id) => {
          setActiveConversationId(id);
          setSidebarOpen(false);
          // Load model from conversation
          const conv = conversations.find((c) => c.id === id);
          if (conv?.model) setSelectedModel(conv.model);
        }}
        onNewChat={createNewChat}
        onDeleteConversation={handleDeleteConversation}
        onPinConversation={handlePinConversation}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center gap-3 px-4 py-2.5 border-b border-white/5 bg-[#343541]">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
            data-testid="sidebar-toggle"
            title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          >
            {sidebarOpen ? (
              <PanelLeftClose size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>
          <h1
            className="text-sm font-medium text-gray-200 truncate"
            data-testid="header-title"
          >
            {activeConversation?.title || "New chat"}
          </h1>
        </header>

        {/* Messages / Welcome */}
        {!activeConversation || activeConversation.messages.length === 0 ? (
          <WelcomeScreen onSuggestionClick={handleSendMessage} />
        ) : (
          <div
            className="flex-1 overflow-y-auto scrollbar-thin"
            data-testid="messages-container"
          >
            {activeConversation.messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          onStopGenerating={handleStopGenerating}
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
        />
      </main>
    </div>
  );
}
