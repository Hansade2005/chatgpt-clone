"use client";

import {
  Code,
  Lightbulb,
  PenLine,
  GraduationCap,
  Sparkles,
} from "lucide-react";

interface WelcomeScreenProps {
  onSuggestionClick: (text: string) => void;
}

const suggestions = [
  {
    icon: <Code size={18} className="text-blue-400" />,
    title: "Write a Python script",
    subtitle: "to sort a list of numbers",
    prompt: "Write a Python script to sort a list of numbers",
  },
  {
    icon: <Lightbulb size={18} className="text-amber-400" />,
    title: "Explain quantum computing",
    subtitle: "in simple terms",
    prompt: "Explain quantum computing in simple terms",
  },
  {
    icon: <PenLine size={18} className="text-emerald-400" />,
    title: "Help me brainstorm",
    subtitle: "names for my new startup",
    prompt: "Help me brainstorm names for my new startup",
  },
  {
    icon: <GraduationCap size={18} className="text-purple-400" />,
    title: "Explain the difference",
    subtitle: "between let, const, and var",
    prompt: "Explain the difference between let, const, and var in JavaScript",
  },
];

export default function WelcomeScreen({
  onSuggestionClick,
}: WelcomeScreenProps) {
  return (
    <div
      className="flex flex-col items-center justify-center flex-1 px-4 py-8"
      data-testid="welcome-screen"
    >
      {/* Animated Logo */}
      <div className="relative mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Sparkles size={32} className="text-white" />
        </div>
        <div className="absolute inset-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 animate-ping opacity-20" />
      </div>

      <h1
        className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
        data-testid="welcome-title"
      >
        ChatGPT Clone
      </h1>
      <p className="text-gray-400 text-sm mb-10 text-center max-w-md">
        Your AI assistant for coding, writing, learning, and creative
        brainstorming. Ask me anything!
      </p>

      {/* Suggestion Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSuggestionClick(suggestion.prompt)}
            className="group text-left p-4 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-200"
            data-testid={`suggestion-${index}`}
          >
            <div className="flex items-center gap-3 mb-2">
              {suggestion.icon}
              <span className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">
                {suggestion.title}
              </span>
            </div>
            <p className="text-xs text-gray-500 pl-8">
              {suggestion.subtitle}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-6 text-xs text-gray-600">
        <span>⚡ Free to use</span>
        <span>🔒 Private conversations</span>
        <span>🌐 Works offline</span>
      </div>
    </div>
  );
}
