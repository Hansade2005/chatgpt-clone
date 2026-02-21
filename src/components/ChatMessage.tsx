"use client";

import { useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Message } from "@/types/chat";
import {
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  User,
  Bot,
  Volume2,
} from "lucide-react";

interface ChatMessageProps {
  message: Message;
  isStreaming?: boolean;
  onRegenerate?: () => void;
}

function CodeBlock({
  language,
  children,
}: {
  language?: string;
  children: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [children]);

  return (
    <div className="relative group my-3 rounded-xl overflow-hidden border border-token-border">
      <div className="flex items-center justify-between bg-token-code-header px-4 py-2 text-xs text-token-text-secondary">
        <span>{language || "plaintext"}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 hover:text-token-text-primary transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language || "text"}
        style={oneDark}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          padding: "1rem",
          fontSize: "0.875rem",
          background: "var(--code-bg, #1e1e2e)",
        }}
        wrapLongLines
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
}

export default function ChatMessage({
  message,
  isStreaming,
  onRegenerate,
}: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const [reaction, setReaction] = useState<"up" | "down" | null>(null);
  const isUser = message.role === "user";

  const handleCopyMessage = useCallback(async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [message.content]);

  return (
    <div
      className="py-6 px-4 md:px-8 group"
      data-testid={`message-${message.role}`}
    >
      <div className="max-w-3xl mx-auto flex gap-4">
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
            isUser
              ? "bg-gradient-to-br from-purple-500 to-indigo-600"
              : "bg-gradient-to-br from-emerald-500 to-teal-600"
          }`}
          data-testid={`avatar-${message.role}`}
        >
          {isUser ? (
            <User className="w-4 h-4 text-white" />
          ) : (
            <Bot className="w-4 h-4 text-white" />
          )}
        </div>

        {/* Message content */}
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm mb-1">
            {isUser ? "You" : "ChatGPT"}
          </div>
          <div
            className="prose prose-invert max-w-none text-sm leading-relaxed break-words prose-p:my-2 prose-headings:my-3 prose-li:my-0.5 prose-table:my-3 prose-pre:my-0 prose-pre:p-0 prose-pre:bg-transparent"
            data-testid="message-content"
          >
            {isUser ? (
              <p className="whitespace-pre-wrap">{message.content}</p>
            ) : (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || "");
                    const codeString = String(children).replace(/\n$/, "");

                    if (match) {
                      return (
                        <CodeBlock language={match[1]}>{codeString}</CodeBlock>
                      );
                    }

                    return (
                      <code
                        className="bg-token-code-inline px-1.5 py-0.5 rounded text-sm font-mono"
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  },
                  table({ children }) {
                    return (
                      <div className="overflow-x-auto my-3">
                        <table className="min-w-full border-collapse border border-token-border text-sm">
                          {children}
                        </table>
                      </div>
                    );
                  },
                  th({ children }) {
                    return (
                      <th className="border border-token-border bg-token-surface-secondary px-3 py-2 text-left font-medium">
                        {children}
                      </th>
                    );
                  },
                  td({ children }) {
                    return (
                      <td className="border border-token-border px-3 py-2">
                        {children}
                      </td>
                    );
                  },
                  blockquote({ children }) {
                    return (
                      <blockquote className="border-l-4 border-token-border pl-4 italic text-token-text-secondary my-3">
                        {children}
                      </blockquote>
                    );
                  },
                  a({ href, children }) {
                    return (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline"
                      >
                        {children}
                      </a>
                    );
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            )}

            {/* Streaming cursor */}
            {isStreaming && !isUser && (
              <span className="inline-block w-2 h-4 bg-token-text-primary animate-pulse ml-0.5" />
            )}
          </div>

          {/* Action buttons for assistant messages */}
          {!isUser && !isStreaming && message.content && (
            <div className="flex items-center gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleCopyMessage}
                className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-token-text-secondary hover:text-token-text-primary"
                title="Copy message"
                data-testid="copy-message"
              >
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
              <button
                onClick={() => setReaction(reaction === "up" ? null : "up")}
                className={`p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors ${
                  reaction === "up"
                    ? "text-green-500"
                    : "text-token-text-secondary hover:text-token-text-primary"
                }`}
                title="Good response"
              >
                <ThumbsUp className="w-4 h-4" />
              </button>
              <button
                onClick={() => setReaction(reaction === "down" ? null : "down")}
                className={`p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors ${
                  reaction === "down"
                    ? "text-red-500"
                    : "text-token-text-secondary hover:text-token-text-primary"
                }`}
                title="Bad response"
              >
                <ThumbsDown className="w-4 h-4" />
              </button>
              {onRegenerate && (
                <button
                  onClick={onRegenerate}
                  className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-token-text-secondary hover:text-token-text-primary"
                  title="Regenerate response"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-token-text-secondary hover:text-token-text-primary"
                title="Read aloud"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
