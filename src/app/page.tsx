"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import WelcomeScreen from "@/components/WelcomeScreen";
import ModelSelector from "@/components/ModelSelector";
import { useConversations } from "@/lib/hooks";
import { PanelLeftOpen, Share } from "lucide-react";

export default function Home() {
  const {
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
  } = useConversations();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages, scrollToBottom]);

  // Apply theme to html element
  useEffect(() => {
    document.documentElement.className = settings.theme;
  }, [settings.theme]);

  const toggleTheme = useCallback(() => {
    updateSettings({ theme: settings.theme === "dark" ? "light" : "dark" });
  }, [settings.theme, updateSettings]);

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === "o") {
        e.preventDefault();
        createNewChat();
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === "s") {
        e.preventDefault();
        setSidebarOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [createNewChat]);

  // Handle mobile sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!isInitialized) {
    return (
      <div className="flex h-screen items-center justify-center bg-token-main-surface-primary">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-token-text-tertiary border-t-token-text-primary rounded-full animate-spin" />
          <p className="text-sm text-token-text-secondary">Loading...</p>
        </div>
      </div>
    );
  }

  const handleSend = (content: string) => {
    sendMessage(content);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={(id) => setActiveConversationId(id)}
        onNewChat={createNewChat}
        onDeleteConversation={deleteConversation}
        onRenameConversation={renameConversation}
        onTogglePin={togglePin}
        onClearAll={clearAll}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((prev) => !prev)}
        theme={settings.theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-token-main-surface-primary">
        {/* Header */}
        <header className="flex items-center justify-between px-3 py-2 h-12 shrink-0">
          <div className="flex items-center gap-1">
            {!sidebarOpen && (
              <>
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors"
                  data-testid="sidebar-toggle"
                  title="Open sidebar (Ctrl+Shift+S)"
                >
                  <PanelLeftOpen className="w-5 h-5" />
                </button>
                <button
                  onClick={createNewChat}
                  className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors"
                  title="New chat (Ctrl+Shift+O)"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </>
            )}
            <ModelSelector
              selectedModel={settings.selectedModel}
              onModelChange={(model) =>
                updateSettings({ selectedModel: model })
              }
            />
          </div>

          <div className="flex items-center gap-1">
            <button
              className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-token-text-secondary"
              title="Share conversation"
            >
              <Share className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Messages / Welcome */}
        {!activeConversation || activeConversation.messages.length === 0 ? (
          <WelcomeScreen onSuggestionClick={handleSend} />
        ) : (
          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto scroll-smooth"
            data-testid="messages-container"
          >
            <div className="pb-32">
              {activeConversation.messages.map((message, index) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  isStreaming={
                    isStreaming &&
                    index === activeConversation.messages.length - 1 &&
                    message.role === "assistant"
                  }
                />
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}

        {/* Input */}
        <ChatInput
          onSendMessage={handleSend}
          isLoading={isLoading}
          isStreaming={isStreaming}
          onStopStreaming={stopStreaming}
        />
      </main>
    </div>
  );
}
