"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { ArrowUp, Square } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  onStopGenerating?: () => void;
}

export default function ChatInput({
  onSendMessage,
  isLoading,
  onStopGenerating,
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
    // Reset height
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

  const hasContent = input.trim().length > 0;

  return (
    <div
      className="border-t border-[#3e3f4b] bg-[#343541] px-4 py-4 md:py-6"
      data-testid="chat-input-container"
    >
      <div className="max-w-3xl mx-auto">
        <div className="relative flex items-end bg-[#40414f] rounded-xl border border-[#565869] shadow-lg focus-within:border-[#8e8ea0] transition-colors">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message ChatGPT..."
            className="flex-1 bg-transparent text-white placeholder-[#8e8ea0] resize-none px-4 py-3.5 pr-12 outline-none text-[15px] max-h-52 leading-6"
            rows={1}
            disabled={isLoading}
            data-testid="chat-input"
          />
          <div className="absolute right-2 bottom-2.5">
            {isLoading ? (
              <button
                onClick={onStopGenerating}
                className="p-1.5 rounded-lg bg-gray-200 hover:bg-white transition-colors"
                data-testid="stop-button"
                title="Stop generating"
              >
                <Square size={16} className="text-[#343541]" fill="#343541" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!hasContent}
                className={`p-1.5 rounded-lg transition-all ${
                  hasContent
                    ? "bg-white hover:bg-gray-200 text-[#343541]"
                    : "bg-[#565869] text-[#8e8ea0] cursor-not-allowed"
                }`}
                data-testid="send-button"
                title="Send message"
              >
                <ArrowUp size={16} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>
        <p className="text-[11px] text-[#8e8ea0] text-center mt-2.5 leading-4">
          ChatGPT can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
}
