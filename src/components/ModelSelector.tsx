"use client";

import { useState, useRef, useEffect } from "react";
import { ModelId, ModelInfo, AVAILABLE_MODELS } from "@/types/chat";
import {
  ChevronDown,
  Sparkles,
  Zap,
  Brain,
  BoltIcon,
  Lightbulb,
  Cpu,
  Check,
  Crown,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  zap: Zap,
  brain: Brain,
  bolt: BoltIcon,
  lightbulb: Lightbulb,
  cpu: Cpu,
};

interface ModelSelectorProps {
  selectedModel: ModelId;
  onModelChange: (model: ModelId) => void;
}

export default function ModelSelector({
  selectedModel,
  onModelChange,
}: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentModel = AVAILABLE_MODELS.find((m) => m.id === selectedModel)!;
  const Icon = iconMap[currentModel.icon] || Sparkles;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-sm font-medium"
        data-testid="model-selector"
      >
        <Icon className="w-4 h-4" />
        <span>{currentModel.name}</span>
        <ChevronDown
          className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-72 bg-token-surface-primary border border-token-border rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="p-2">
            <p className="text-xs text-token-text-secondary px-3 py-2 font-medium">
              Model
            </p>
            {AVAILABLE_MODELS.map((model) => {
              const ModelIcon = iconMap[model.icon] || Sparkles;
              const isSelected = model.id === selectedModel;

              return (
                <button
                  key={model.id}
                  onClick={() => {
                    onModelChange(model.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                    isSelected
                      ? "bg-token-surface-secondary"
                      : "hover:bg-token-surface-secondary/50"
                  }`}
                  data-testid={`model-option-${model.id}`}
                >
                  <ModelIcon className="w-5 h-5 mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{model.name}</span>
                      {model.isPremium && (
                        <Crown className="w-3 h-3 text-yellow-500" />
                      )}
                    </div>
                    <p className="text-xs text-token-text-secondary mt-0.5">
                      {model.description}
                    </p>
                  </div>
                  {isSelected && (
                    <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
