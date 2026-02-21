"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Search,
  MessageSquare,
  Trash2,
  Pin,
  PinOff,
  X,
  ExternalLink,
} from "lucide-react";
import { Conversation } from "@/types/chat";

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
  onPinConversation?: (id: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

function groupConversationsByDate(conversations: Conversation[]) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const lastWeek = new Date(today);
  lastWeek.setDate(lastWeek.getDate() - 7);
  const lastMonth = new Date(today);
  lastMonth.setMonth(lastMonth.getMonth() - 1);

  const groups: { label: string; conversations: Conversation[] }[] = [
    { label: "Pinned", conversations: [] },
    { label: "Today", conversations: [] },
    { label: "Yesterday", conversations: [] },
    { label: "Previous 7 Days", conversations: [] },
    { label: "Previous 30 Days", conversations: [] },
    { label: "Older", conversations: [] },
  ];

  for (const conv of conversations) {
    if (conv.pinned) {
      groups[0].conversations.push(conv);
      continue;
    }

    const date = new Date(conv.updated_at);
    if (date >= today) {
      groups[1].conversations.push(conv);
    } else if (date >= yesterday) {
      groups[2].conversations.push(conv);
    } else if (date >= lastWeek) {
      groups[3].conversations.push(conv);
    } else if (date >= lastMonth) {
      groups[4].conversations.push(conv);
    } else {
      groups[5].conversations.push(conv);
    }
  }

  return groups.filter((g) => g.conversations.length > 0);
}

export default function Sidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  onPinConversation,
  isOpen,
  onToggle,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return conversations;
    const q = searchQuery.toLowerCase();
    return conversations.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.messages.some((m) => m.content.toLowerCase().includes(q))
    );
  }, [conversations, searchQuery]);

  const groupedConversations = useMemo(
    () => groupConversationsByDate(filteredConversations),
    [filteredConversations]
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={onToggle}
          data-testid="sidebar-overlay"
        />
      )}

      <aside
        className={`fixed md:relative z-50 h-full w-[260px] bg-[#171717] flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
        data-testid="sidebar"
      >
        {/* Header */}
        <div className="p-3 space-y-2">
          <div className="flex items-center gap-2">
            <button
              onClick={onNewChat}
              className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-sm font-medium"
              data-testid="new-chat-button"
            >
              <Plus size={16} />
              <span>New chat</span>
            </button>
            <button
              onClick={onToggle}
              className="md:hidden p-2 rounded-lg hover:bg-white/5"
            >
              <X size={18} />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-3 py-2 text-xs text-gray-200 placeholder-gray-500 outline-none focus:border-white/20 transition-colors"
              data-testid="sidebar-search"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Conversations List */}
        <nav
          className="flex-1 overflow-y-auto px-2 pb-2 scrollbar-thin"
          data-testid="conversation-list"
        >
          {conversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center mt-12 px-4">
              <MessageSquare size={32} className="text-gray-600 mb-3" />
              <p className="text-sm text-gray-500">No conversations yet</p>
              <p className="text-xs text-gray-600 mt-1">
                Start a new chat to begin
              </p>
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="text-center mt-8 px-4">
              <p className="text-sm text-gray-500">No results found</p>
              <p className="text-xs text-gray-600 mt-1">
                Try a different search term
              </p>
            </div>
          ) : (
            groupedConversations.map((group) => (
              <div key={group.label} className="mb-2">
                <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">
                  {group.label}
                </h3>
                {group.conversations.map((conv) => (
                  <div
                    key={conv.id}
                    className={`group relative flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer text-sm mb-0.5 transition-colors ${
                      activeConversationId === conv.id
                        ? "bg-white/10 text-white"
                        : "text-gray-300 hover:bg-white/5"
                    }`}
                    onClick={() => onSelectConversation(conv.id)}
                    onMouseEnter={() => setHoveredId(conv.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    data-testid={`conversation-item-${conv.id}`}
                  >
                    <MessageSquare size={14} className="shrink-0 text-gray-500" />
                    <span className="truncate flex-1 text-[13px]">
                      {conv.title}
                    </span>

                    {/* Action buttons */}
                    {hoveredId === conv.id && (
                      <div className="flex items-center gap-0.5 shrink-0">
                        {onPinConversation && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onPinConversation(conv.id);
                            }}
                            className="p-1 rounded hover:bg-white/10 text-gray-400 hover:text-white"
                            title={conv.pinned ? "Unpin" : "Pin"}
                          >
                            {conv.pinned ? (
                              <PinOff size={13} />
                            ) : (
                              <Pin size={13} />
                            )}
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteConversation(conv.id);
                          }}
                          className="p-1 rounded hover:bg-white/10 text-gray-400 hover:text-red-400"
                          data-testid={`delete-conversation-${conv.id}`}
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))
          )}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-white/5">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-xs font-bold">
              U
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">User</p>
              <p className="text-[10px] text-gray-500">Free Plan</p>
            </div>
            <ExternalLink size={14} className="text-gray-500" />
          </div>
        </div>
      </aside>
    </>
  );
}
