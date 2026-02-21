"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy, User, Sparkles } from "lucide-react";
import { Message } from "@/types/chat";

interface ChatMessageProps {
  message: Message;
}

function CodeBlock({
  className,
  children,
}: {
  className?: string;
  children: string;
}) {
  const [copied, setCopied] = useState(false);
  const language = className?.replace("language-", "") || "text";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-4 rounded-lg overflow-hidden bg-[#1e1e1e] border border-white/10">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] text-xs text-gray-400 border-b border-white/5">
        <span className="font-mono">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 hover:text-white transition-colors"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check size={14} />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>
      {/* Code */}
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
        <code className={`language-${language} text-gray-200`}>
          {children.trim()}
        </code>
      </pre>
    </div>
  );
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopyMessage = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`group py-6 px-4 md:px-8 transition-colors ${
        isUser ? "bg-transparent" : "bg-[#444654]"
      }`}
      data-testid={`message-${message.role}`}
    >
      <div className="max-w-3xl mx-auto flex gap-4">
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${
            isUser
              ? "bg-gradient-to-br from-purple-500 to-purple-700"
              : "bg-gradient-to-br from-emerald-400 to-teal-600"
          }`}
          data-testid={`avatar-${message.role}`}
        >
          {isUser ? (
            <User size={16} className="text-white" />
          ) : (
            <Sparkles size={16} className="text-white" />
          )}
        </div>

        {/* Message content */}
        <div className="flex-1 min-w-0">
          {/* Role label */}
          <div className="text-xs font-semibold text-gray-400 mb-1">
            {isUser ? "You" : "ChatGPT"}
          </div>

          {isUser ? (
            <div
              className="text-sm leading-relaxed whitespace-pre-wrap break-words text-gray-100"
              data-testid="message-content"
            >
              {message.content}
            </div>
          ) : (
            <div
              className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:p-0 prose-pre:bg-transparent prose-headings:text-gray-100 prose-a:text-blue-400 prose-strong:text-gray-100 prose-code:text-emerald-300 prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-code:before:content-none prose-code:after:content-none prose-table:text-sm prose-th:text-gray-300 prose-td:text-gray-300 prose-th:border-gray-600 prose-td:border-gray-600"
              data-testid="message-content"
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ className, children, ...props }) {
                    const isBlock =
                      className?.startsWith("language-") ||
                      String(children).includes("\n");
                    if (isBlock) {
                      return (
                        <CodeBlock className={className}>
                          {String(children)}
                        </CodeBlock>
                      );
                    }
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                  pre({ children }) {
                    return <>{children}</>;
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>

              {/* Streaming cursor */}
              {message.isStreaming && (
                <span className="inline-block w-2 h-4 bg-white/70 animate-pulse ml-0.5" />
              )}
            </div>
          )}

          {/* Action buttons for assistant messages */}
          {!isUser && !message.isStreaming && (
            <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleCopyMessage}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors p-1 rounded hover:bg-white/5"
                title="Copy response"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
