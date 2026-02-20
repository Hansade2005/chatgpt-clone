"use client";

import { Message } from "@/types/chat";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`py-6 px-4 md:px-8 ${
        isUser ? "bg-chat-user" : "bg-chat-assistant"
      }`}
      data-testid={`message-${message.role}`}
    >
      <div className="max-w-3xl mx-auto flex gap-4">
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-sm flex items-center justify-center shrink-0 text-sm font-bold ${
            isUser ? "bg-purple-600" : "bg-green-600"
          }`}
          data-testid={`avatar-${message.role}`}
        >
          {isUser ? "U" : "AI"}
        </div>

        {/* Message content */}
        <div className="flex-1 min-w-0">
          <div
            className="prose prose-invert max-w-none text-sm leading-relaxed whitespace-pre-wrap break-words"
            data-testid="message-content"
          >
            {message.content}
          </div>
        </div>
      </div>
    </div>
  );
}
