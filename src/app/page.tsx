"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import WelcomeScreen from "@/components/WelcomeScreen";
import { Conversation, Message, ModelId } from "@/types/chat";
import { PanelLeft } from "lucide-react";

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// LocalStorage helpers
const STORAGE_KEY = "chatgpt-clone-conversations";

function loadConversations(): Conversation[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveConversations(conversations: Conversation[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  } catch {
    // Storage full or unavailable
  }
}

export default function Home() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedModel, setSelectedModel] = useState<ModelId>("gpt-4o");
  const [streamingContent, setStreamingContent] = useState("");
  const [initialized, setInitialized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  );

  // Load from localStorage on mount
  useEffect(() => {
    const loaded = loadConversations();
    if (loaded.length > 0) {
      setConversations(loaded);
    }
    setInitialized(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (initialized) {
      saveConversations(conversations);
    }
  }, [conversations, initialized]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages, streamingContent, scrollToBottom]);

  const createNewChat = useCallback(() => {
    const newConv: Conversation = {
      id: generateId(),
      title: "New Chat",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      messages: [],
      model: selectedModel,
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
    setSidebarOpen(false);
    return newConv;
  }, [selectedModel]);

  const handleStopGenerating = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const handleSendMessage = useCallback(
    async (content: string) => {
      let targetConvId = activeConversationId;

      if (!targetConvId) {
        const newConv = createNewChat();
        targetConvId = newConv.id;
      }

      const userMessage: Message = {
        id: generateId(),
        role: "user",
        content,
        created_at: new Date().toISOString(),
      };

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== targetConvId) return conv;
          const updatedMessages = [...conv.messages, userMessage];
          return {
            ...conv,
            messages: updatedMessages,
            title:
              conv.title === "New Chat"
                ? content.slice(0, 30) + (content.length > 30 ? "..." : "")
                : conv.title,
            updated_at: new Date().toISOString(),
          };
        })
      );

      setIsLoading(true);
      setStreamingContent("");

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
          throw new Error("Failed to fetch");
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No reader");

        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const text = decoder.decode(value, { stream: true });
          const lines = text.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.type === "content") {
                  accumulated += data.content;
                  setStreamingContent(accumulated);
                }
              } catch {
                // Ignore parse errors
              }
            }
          }
        }

        // Add the complete assistant message
        if (accumulated) {
          const assistantMessage: Message = {
            id: generateId(),
            role: "assistant",
            content: accumulated,
            created_at: new Date().toISOString(),
            model: selectedModel,
          };

          setConversations((prev) =>
            prev.map((conv) => {
              if (conv.id !== targetConvId) return conv;
              return {
                ...conv,
                messages: [...conv.messages, assistantMessage],
                updated_at: new Date().toISOString(),
              };
            })
          );
        }
      } catch (error: any) {
        if (error.name === "AbortError") {
          // User stopped generating - save what we have
          if (streamingContent) {
            const partialMessage: Message = {
              id: generateId(),
              role: "assistant",
              content: streamingContent,
              created_at: new Date().toISOString(),
              model: selectedModel,
            };

            setConversations((prev) =>
              prev.map((conv) => {
                if (conv.id !== targetConvId) return conv;
                return {
                  ...conv,
                  messages: [...conv.messages, partialMessage],
                  updated_at: new Date().toISOString(),
                };
              })
            );
          }
        } else {
          console.error("Failed to send message:", error);
          const errorMessage: Message = {
            id: generateId(),
            role: "assistant",
            content:
              "Sorry, something went wrong. Please try again.",
            created_at: new Date().toISOString(),
          };

          setConversations((prev) =>
            prev.map((conv) => {
              if (conv.id !== targetConvId) return conv;
              return {
                ...conv,
                messages: [...conv.messages, errorMessage],
                updated_at: new Date().toISOString(),
              };
            })
          );
        }
      } finally {
        setIsLoading(false);
        setStreamingContent("");
        abortControllerRef.current = null;
      }
    },
    [activeConversationId, createNewChat, selectedModel, streamingContent]
  );

  const handleDeleteConversation = useCallback(
    (id: string) => {
      setConversations((prev) => prev.filter((c) => c.id !== id));
      if (activeConversationId === id) {
        setActiveConversationId(null);
      }
    },
    [activeConversationId]
  );

  const showWelcome =
    !activeConversation || activeConversation.messages.length === 0;

  return (
    <div className="flex h-screen overflow-hidden bg-[#343541]">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={(id) => {
          setActiveConversationId(id);
          setSidebarOpen(false);
        }}
        onNewChat={createNewChat}
        onDeleteConversation={handleDeleteConversation}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
      />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Header */}
        <header className="flex items-center gap-3 px-4 py-3 border-b border-[#3e3f4b] bg-[#343541]/80 backdrop-blur-sm sticky top-0 z-10">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg hover:bg-[#2a2b32] transition-colors text-gray-400 hover:text-gray-200"
            data-testid="sidebar-toggle"
            title="Toggle sidebar"
          >
            <PanelLeft size={20} />
          </button>
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <h1
              className="text-sm font-medium text-gray-200 truncate"
              data-testid="header-title"
            >
              {activeConversation?.title || "New Chat"}
            </h1>
            {activeConversation && (
              <span className="text-xs text-[#8e8ea0] shrink-0 hidden sm:inline">
                · {activeConversation.model || "GPT-4o"}
              </span>
            )}
          </div>
        </header>

        {/* Messages / Welcome */}
        {showWelcome ? (
          <WelcomeScreen onSuggestionClick={handleSendMessage} />
        ) : (
          <div
            className="flex-1 overflow-y-auto scroll-smooth"
            data-testid="messages-container"
          >
            {activeConversation!.messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {/* Streaming message */}
            {isLoading && streamingContent && (
              <ChatMessage
                message={{
                  id: "streaming",
                  role: "assistant",
                  content: streamingContent,
                  created_at: new Date().toISOString(),
                  model: selectedModel,
                }}
                isStreaming={true}
              />
            )}

            {/* Loading indicator (before streaming starts) */}
            {isLoading && !streamingContent && (
              <div
                className="py-6 px-4 md:px-8 bg-[#444654]"
                data-testid="loading-indicator"
              >
                <div className="max-w-3xl mx-auto flex gap-4 md:gap-6">
                  <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shrink-0">
                    <div className="typing-dots flex gap-1">
                      <span
                        className="w-1.5 h-1.5 bg-white/80 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-white/80 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-white/80 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold mb-1 text-gray-200">
                      ChatGPT
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                      <span>Thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} className="h-4" />
          </div>
        )}

        {/* Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          onStopGenerating={handleStopGenerating}
        />
      </main>
    </div>
  );
}
