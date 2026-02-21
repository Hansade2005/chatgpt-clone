"use client";

import {
  Code2,
  Lightbulb,
  BookOpen,
  Pen,
  Sparkles,
} from "lucide-react";

interface WelcomeScreenProps {
  onSuggestionClick: (text: string) => void;
}

const suggestions = [
  {
    icon: <Code2 size={18} className="text-blue-400" />,
    title: "Write a React component",
    subtitle: "with TypeScript and hooks",
    prompt: "Write a React component with TypeScript",
  },
  {
    icon: <Lightbulb size={18} className="text-yellow-400" />,
    title: "Explain quantum computing",
    subtitle: "in simple terms",
    prompt: "Explain quantum computing in simple terms",
  },
  {
    icon: <BookOpen size={18} className="text-green-400" />,
    title: "Help me brainstorm",
    subtitle: "names for my new startup",
    prompt: "Help me brainstorm names for my new startup",
  },
  {
    icon: <Pen size={18} className="text-purple-400" />,
    title: "Write a short story",
    subtitle: "about a programmer",
    prompt: "Write a short story about a programmer",
  },
];

export default function WelcomeScreen({
  onSuggestionClick,
}: WelcomeScreenProps) {
  return (
    <div
      className="flex flex-col items-center justify-center flex-1 px-4"
      data-testid="welcome-screen"
    >
      {/* Logo / Title */}
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 mb-4 shadow-lg shadow-emerald-500/20">
          <Sparkles size={28} className="text-white" />
        </div>
        <h1
          className="text-3xl md:text-4xl font-semibold text-gray-100"
          data-testid="welcome-title"
        >
          ChatGPT
        </h1>
        <p className="text-sm text-[#8e8ea0] mt-2">
          How can I help you today?
        </p>
      </div>

      {/* Suggestion Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSuggestionClick(suggestion.prompt)}
            className="group text-left p-4 rounded-xl border border-[#4d4d4f] hover:bg-[#2a2b32] transition-all duration-200 hover:border-[#6b6b7b] hover:shadow-lg"
            data-testid={`suggestion-${index}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 p-1.5 rounded-lg bg-[#2a2b32] group-hover:bg-[#343541] transition-colors">
                {suggestion.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">
                  {suggestion.title}
                </div>
                <div className="text-xs text-[#8e8ea0] mt-0.5">
                  {suggestion.subtitle}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
