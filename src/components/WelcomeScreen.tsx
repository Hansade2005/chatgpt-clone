"use client";

import {
  Code,
  Lightbulb,
  BookOpen,
  Palette,
  Sparkles,
} from "lucide-react";

interface WelcomeScreenProps {
  onSuggestionClick: (text: string) => void;
}

const suggestions = [
  {
    icon: Code,
    title: "Write a Python script",
    description: "to sort a list of numbers using quicksort",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Lightbulb,
    title: "Explain quantum computing",
    description: "in simple terms with examples",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: BookOpen,
    title: "Help me brainstorm",
    description: "names for my new tech startup",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Palette,
    title: "Explain the difference",
    description: "between let, const, and var in JavaScript",
    color: "from-purple-500 to-pink-500",
  },
];

export default function WelcomeScreen({
  onSuggestionClick,
}: WelcomeScreenProps) {
  return (
    <div
      className="flex flex-col items-center justify-center flex-1 px-4 pb-20"
      data-testid="welcome-screen"
    >
      {/* Logo */}
      <div className="relative mb-8">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-emerald-400/20 to-teal-600/20 blur-xl -z-10" />
      </div>

      <h1
        className="text-2xl font-semibold mb-2 text-token-text-primary"
        data-testid="welcome-title"
      >
        How can I help you today?
      </h1>
      <p className="text-token-text-secondary text-sm mb-10">
        Choose a prompt below or type your own message
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
        {suggestions.map((suggestion, index) => {
          const Icon = suggestion.icon;
          return (
            <button
              key={index}
              onClick={() =>
                onSuggestionClick(
                  `${suggestion.title} ${suggestion.description}`
                )
              }
              className="group text-left p-4 rounded-xl border border-token-border hover:bg-token-surface-secondary transition-all duration-200 hover:shadow-md hover:border-token-text-tertiary"
              data-testid={`suggestion-${index}`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-8 h-8 rounded-lg bg-gradient-to-br ${suggestion.color} flex items-center justify-center shrink-0 opacity-80 group-hover:opacity-100 transition-opacity`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-medium text-token-text-primary">
                    {suggestion.title}
                  </div>
                  <div className="text-xs text-token-text-secondary mt-0.5">
                    {suggestion.description}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
