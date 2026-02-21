import { useState, useEffect, useCallback, useRef } from "react";
import {
  Conversation,
  Message,
  ModelId,
  AppSettings,
  DEFAULT_SETTINGS,
} from "@/types/chat";
import * as db from "./db";

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isInitialized, setIsInitialized] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  );

  // Load from IndexedDB on mount
  useEffect(() => {
    async function init() {
      try {
        const [savedConvs, savedSettings] = await Promise.all([
          db.getAllConversations(),
          db.getSettings(),
        ]);
        setConversations(savedConvs);
        setSettings(savedSettings);
      } catch (err) {
        console.error("Failed to load from IndexedDB:", err);
      } finally {
        setIsInitialized(true);
      }
    }
    init();
  }, []);

  // Save conversation to IndexedDB whenever it changes
  const persistConversation = useCallback(async (conv: Conversation) => {
    try {
      await db.saveConversation(conv);
    } catch (err) {
      console.error("Failed to persist conversation:", err);
    }
  }, []);

  const updateSettings = useCallback(
    async (newSettings: Partial<AppSettings>) => {
      const updated = { ...settings, ...newSettings };
      setSettings(updated);
      try {
        await db.saveSettings(updated);
      } catch (err) {
        console.error("Failed to save settings:", err);
      }
    },
    [settings]
  );

  const createNewChat = useCallback(() => {
    const newConv: Conversation = {
      id: generateId(),
      title: "New Chat",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      messages: [],
      model: settings.selectedModel,
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
    persistConversation(newConv);
    return newConv;
  }, [settings.selectedModel, persistConversation]);

  const sendMessage = useCallback(
    async (content: string, model?: ModelId) => {
      let targetConvId = activeConversationId;
      const currentModel = model || settings.selectedModel;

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

      // Add user message
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== targetConvId) return conv;
          const updated = {
            ...conv,
            messages: [...conv.messages, userMessage],
            title:
              conv.title === "New Chat"
                ? content.slice(0, 40) + (content.length > 40 ? "..." : "")
                : conv.title,
            updated_at: new Date().toISOString(),
            model: currentModel,
          };
          persistConversation(updated);
          return updated;
        })
      );

      setIsLoading(true);
      setIsStreaming(true);

      // Create a placeholder assistant message
      const assistantMsgId = generateId();
      const assistantMessage: Message = {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        created_at: new Date().toISOString(),
        model: currentModel,
      };

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== targetConvId) return conv;
          return {
            ...conv,
            messages: [...conv.messages, assistantMessage],
          };
        })
      );

      try {
        abortControllerRef.current = new AbortController();

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: content, model: currentModel }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) throw new Error("Failed to get response");

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No reader");

        const decoder = new TextDecoder();
        let fullContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const text = decoder.decode(value);
          const lines = text.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") break;

              try {
                const parsed = JSON.parse(data);
                if (parsed.content) {
                  fullContent += parsed.content;

                  setConversations((prev) =>
                    prev.map((conv) => {
                      if (conv.id !== targetConvId) return conv;
                      return {
                        ...conv,
                        messages: conv.messages.map((m) =>
                          m.id === assistantMsgId
                            ? { ...m, content: fullContent }
                            : m
                        ),
                      };
                    })
                  );
                }
              } catch {
                // Skip invalid JSON
              }
            }
          }
        }

        // Persist final state
        setConversations((prev) => {
          const updated = prev.map((conv) => {
            if (conv.id !== targetConvId) return conv;
            const finalConv = {
              ...conv,
              messages: conv.messages.map((m) =>
                m.id === assistantMsgId ? { ...m, content: fullContent } : m
              ),
              updated_at: new Date().toISOString(),
            };
            persistConversation(finalConv);
            return finalConv;
          });
          return updated;
        });
      } catch (error) {
        if ((error as Error).name === "AbortError") {
          // User cancelled
          return;
        }
        console.error("Failed to send message:", error);
        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id !== targetConvId) return conv;
            const errorConv = {
              ...conv,
              messages: conv.messages.map((m) =>
                m.id === assistantMsgId
                  ? {
                      ...m,
                      content:
                        "Sorry, something went wrong. Please try again.",
                    }
                  : m
              ),
            };
            persistConversation(errorConv);
            return errorConv;
          })
        );
      } finally {
        setIsLoading(false);
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    [
      activeConversationId,
      settings.selectedModel,
      createNewChat,
      persistConversation,
    ]
  );

  const stopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
    setIsLoading(false);
  }, []);

  const deleteConversation = useCallback(
    async (id: string) => {
      setConversations((prev) => prev.filter((c) => c.id !== id));
      if (activeConversationId === id) {
        setActiveConversationId(null);
      }
      try {
        await db.deleteConversation(id);
      } catch (err) {
        console.error("Failed to delete conversation:", err);
      }
    },
    [activeConversationId]
  );

  const clearAll = useCallback(async () => {
    setConversations([]);
    setActiveConversationId(null);
    try {
      await db.clearAllConversations();
    } catch (err) {
      console.error("Failed to clear conversations:", err);
    }
  }, []);

  const renameConversation = useCallback(
    async (id: string, title: string) => {
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== id) return conv;
          const updated = { ...conv, title };
          persistConversation(updated);
          return updated;
        })
      );
    },
    [persistConversation]
  );

  const togglePin = useCallback(
    async (id: string) => {
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== id) return conv;
          const updated = { ...conv, pinned: !conv.pinned };
          persistConversation(updated);
          return updated;
        })
      );
    },
    [persistConversation]
  );

  return {
    conversations,
    activeConversation,
    activeConversationId,
    setActiveConversationId,
    isLoading,
    isStreaming,
    settings,
    isInitialized,
    createNewChat,
    sendMessage,
    stopStreaming,
    deleteConversation,
    clearAll,
    renameConversation,
    togglePin,
    updateSettings,
  };
}
