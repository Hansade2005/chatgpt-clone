"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, Check, User, Bot } from "lucide-react";
import { Message } from "@/types/chat";

interface ChatMessageProps {
  message: Message;
  isStreaming?: boolean;
}

function CodeBlock({
  inline,
  className,
  children,
}: {
  inline?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || "");
  const language = match ? match[1] : "";
  const codeString = String(children).replace(/\n$/, "");

  if (inline) {
    return (
      <code className="bg-[#2d2d2d] text-[#e6e6e6] px-1.5 py-0.5 rounded text-[13px] font-mono">
        {children}
      </code>
    );
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-3 rounded-lg overflow-hidden bg-[#1e1e1e] border border-[#333]">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] text-xs text-gray-400 border-b border-[#333]">
        <span className="font-mono">{language || "code"}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-[#404040] transition-colors text-gray-400 hover:text-gray-200"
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
      {/* Code content */}
      <div className="overflow-x-auto">
        <pre className="p-4 text-[13px] leading-relaxed">
          <code className={`font-mono text-[#e6e6e6] ${className || ""}`}>
            {children}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function ChatMessage({ message, isStreaming }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`group py-6 px-4 md:px-8 transition-colors ${
        isUser ? "bg-transparent" : "bg-[#444654]"
      }`}
      data-testid={`message-${message.role}`}
    >
      <div className="max-w-3xl mx-auto flex gap-4 md:gap-6">
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-sm flex items-center justify-center shrink-0 ${
            isUser
              ? "bg-gradient-to-br from-purple-500 to-purple-700"
              : "bg-gradient-to-br from-emerald-500 to-teal-700"
          }`}
          data-testid={`avatar-${message.role}`}
        >
          {isUser ? (
            <User size={16} className="text-white" />
          ) : (
            <Bot size={16} className="text-white" />
          )}
        </div>

        {/* Message content */}
        <div className="flex-1 min-w-0">
          {/* Role label */}
          <div className="text-sm font-semibold mb-1 text-gray-200">
            {isUser ? "You" : "ChatGPT"}
          </div>

          {isUser ? (
            <div
              className="text-[15px] leading-7 text-gray-100 whitespace-pre-wrap break-words"
              data-testid="message-content"
            >
              {message.content}
            </div>
          ) : (
            <div
              className="prose prose-invert max-w-none text-[15px] leading-7 prose-p:my-2 prose-headings:mt-4 prose-headings:mb-2 prose-li:my-0.5 prose-pre:my-0 prose-pre:p-0 prose-pre:bg-transparent prose-code:before:content-none prose-code:after:content-none prose-table:my-3 prose-th:border prose-th:border-[#555] prose-th:px-3 prose-th:py-2 prose-td:border prose-td:border-[#555] prose-td:px-3 prose-td:py-2 prose-strong:text-white prose-a:text-blue-400 prose-hr:border-[#555]"
              data-testid="message-content"
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ inline, className, children, ...props }: any) {
                    return (
                      <CodeBlock inline={inline} className={className}>
                        {children}
                      </CodeBlock>
                    );
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
              {isStreaming && (
                <span className="inline-block w-2 h-5 bg-gray-300 animate-pulse ml-0.5 align-text-bottom" />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
