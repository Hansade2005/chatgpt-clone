"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import {
  Send,
  Square,
  ChevronDown,
  Sparkles,
  Zap,
  Brain,
  MessageSquare,
  FlaskConical,
  TestTube,
} from "lucide-react";
import { ModelId, AVAILABLE_MODELS } from "@/types/chat";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  onStopGenerating?: () => void;
  selectedModel: ModelId;
  onModelChange: (model: ModelId) => void;
}

const MODEL_ICONS: Record<string, React.ReactNode> = {
  "gpt-4o": <Sparkles size={14} />,
  "gpt-4o-mini": <Zap size={14} />,
  "gpt-4": <Brain size={14} />,
  "gpt-3.5-turbo": <MessageSquare size={14} />,
  "o1-preview": <FlaskConical size={14} />,
  "o1-mini": <TestTube size={14} />,
};

export default function ChatInput({
  onSendMessage,
  isLoading,
  onStopGenerating,
  selectedModel,
  onModelChange,
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const [showModelSelector, setShowModelSelector] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const modelSelectorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 200) + "px";
    }
  }, [input]);

  // Close model selector when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modelSelectorRef.current &&
        !modelSelectorRef.current.contains(event.target as Node)
      ) {
        setShowModelSelector(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    onSendMessage(trimmed);
    setInput("");
    // Reset textarea height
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

  const currentModel = AVAILABLE_MODELS.find((m) => m.id === selectedModel);

  return (
    <div
      className="border-t border-white/10 bg-[#343541] p-4"
      data-testid="chat-input-container"
    >
      <div className="max-w-3xl mx-auto">
        {/* Model Selector */}
        <div className="relative mb-3" ref={modelSelectorRef}>
          <button
            onClick={() => setShowModelSelector(!showModelSelector)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm text-gray-300 border border-white/10"
            data-testid="model-selector-button"
          >
            {MODEL_ICONS[selectedModel]}
            <span>{currentModel?.name || "GPT-4o"}</span>
            <ChevronDown
              size={14}
              className={`transition-transform ${showModelSelector ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown */}
          {showModelSelector && (
            <div className="absolute bottom-full mb-2 left-0 w-72 bg-[#2d2d2d] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="p-2 border-b border-white/10">
                <p className="text-xs text-gray-400 px-2 py-1">
                  Select a model
                </p>
              </div>
              <div className="p-1 max-h-64 overflow-y-auto">
                {AVAILABLE_MODELS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => {
                      onModelChange(model.id);
                      setShowModelSelector(false);
                    }}
                    className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors ${
                      selectedModel === model.id
                        ? "bg-white/10"
                        : "hover:bg-white/5"
                    }`}
                    data-testid={`model-option-${model.id}`}
                  >
                    <span className="text-lg mt-0.5">{model.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-200">
                          {model.name}
                        </span>
                        {model.isPremium && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-medium">
                            PLUS
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {model.description}
                      </p>
                    </div>
                    {selectedModel === model.id && (
                      <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="relative flex items-end bg-[#40414f] rounded-xl border border-white/10 shadow-lg focus-within:border-white/20 transition-colors">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message ChatGPT..."
            className="flex-1 bg-transparent text-white placeholder-gray-400 resize-none px-4 py-3.5 pr-12 outline-none text-sm max-h-52 leading-relaxed"
            rows={1}
            disabled={isLoading}
            data-testid="chat-input"
          />
          <div className="absolute right-2 bottom-2.5">
            {isLoading ? (
              <button
                onClick={onStopGenerating}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                title="Stop generating"
                data-testid="stop-button"
              >
                <Square size={16} className="text-gray-300" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!input.trim()}
                className={`p-1.5 rounded-lg transition-all duration-200 ${
                  input.trim()
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-white/10 text-gray-500 cursor-not-allowed"
                }`}
                data-testid="send-button"
              >
                <Send size={16} />
              </button>
            )}
          </div>
        </div>

        <p className="text-[11px] text-gray-500 text-center mt-2">
          ChatGPT can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
}
