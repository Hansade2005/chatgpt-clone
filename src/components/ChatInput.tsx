"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import {
  ArrowUp,
  Paperclip,
  Mic,
  Globe,
  ImageIcon,
  Square,
} from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  isStreaming: boolean;
  onStopStreaming: () => void;
}

export default function ChatInput({
  onSendMessage,
  isLoading,
  isStreaming,
  onStopStreaming,
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 200) + "px";
    }
  }, [input]);

  // Auto-focus on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    onSendMessage(trimmed);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="bg-token-main-surface-primary px-4 pb-4 pt-2" data-testid="chat-input-container">
      <div className="max-w-3xl mx-auto">
        <div className="relative flex flex-col bg-token-surface-primary rounded-2xl border border-token-border shadow-lg">
          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message ChatGPT..."
            className="w-full bg-transparent text-token-text-primary placeholder-token-text-tertiary resize-none px-4 pt-3.5 pb-2 outline-none text-sm max-h-52 min-h-[52px]"
            rows={1}
            disabled={isLoading && !isStreaming}
            data-testid="chat-input"
          />

          {/* Bottom row with actions */}
          <div className="flex items-center justify-between px-3 pb-2.5">
            {/* Left action buttons */}
            <div className="flex items-center gap-0.5">
              <button
                className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-token-text-secondary"
                title="Attach file"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <button
                className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-token-text-secondary"
                title="Search the web"
              >
                <Globe className="w-4 h-4" />
              </button>
              <button
                className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-token-text-secondary"
                title="Upload image"
              >
                <ImageIcon className="w-4 h-4" />
              </button>
              <button
                className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-token-text-secondary"
                title="Use voice"
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>

            {/* Send / Stop button */}
            {isStreaming ? (
              <button
                onClick={onStopStreaming}
                className="p-1.5 rounded-full bg-token-text-primary text-token-main-surface-primary hover:opacity-80 transition-opacity"
                data-testid="stop-button"
                title="Stop generating"
              >
                <Square className="w-4 h-4" fill="currentColor" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!input.trim() || isLoading}
                className="p-1.5 rounded-full bg-token-text-primary text-token-main-surface-primary disabled:opacity-30 hover:opacity-80 transition-opacity disabled:hover:opacity-30"
                data-testid="send-button"
              >
                <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>

        <p className="text-[11px] text-token-text-tertiary text-center mt-2">
          ChatGPT can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
}
