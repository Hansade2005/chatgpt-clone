"use client";

interface WelcomeScreenProps {
  onSuggestionClick: (text: string) => void;
}

const suggestions = [
  {
    title: "Explain quantum computing",
    description: "in simple terms",
  },
  {
    title: "Write a Python script",
    description: "to sort a list of numbers",
  },
  {
    title: "Help me brainstorm",
    description: "names for my new startup",
  },
  {
    title: "Explain the difference",
    description: "between let, const, and var",
  },
];

export default function WelcomeScreen({ onSuggestionClick }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-4" data-testid="welcome-screen">
      <h1 className="text-4xl font-bold mb-8" data-testid="welcome-title">
        ChatGPT Clone
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl w-full">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() =>
              onSuggestionClick(`${suggestion.title} ${suggestion.description}`)
            }
            className="text-left p-4 rounded-xl border border-chat-border hover:bg-chat-hover transition-colors"
            data-testid={`suggestion-${index}`}
          >
            <div className="text-sm font-medium">{suggestion.title}</div>
            <div className="text-xs text-gray-400 mt-1">
              {suggestion.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
