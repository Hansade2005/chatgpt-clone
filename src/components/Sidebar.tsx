"use client";

import { useState, useMemo } from "react";
import { Conversation } from "@/types/chat";
import {
  Plus,
  Search,
  MessageSquare,
  Trash2,
  Pin,
  PinOff,
  Edit3,
  X,
  Check,
  MoreHorizontal,
  Settings,
  Moon,
  Sun,
  Trash,
  ExternalLink,
} from "lucide-react";
import type { Theme } from "@/types/chat";

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
  onRenameConversation: (id: string, title: string) => void;
  onTogglePin: (id: string) => void;
  onClearAll: () => void;
  isOpen: boolean;
  onToggle: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

function groupConversationsByDate(conversations: Conversation[]) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 86400000);
  const sevenDaysAgo = new Date(today.getTime() - 7 * 86400000);
  const thirtyDaysAgo = new Date(today.getTime() - 30 * 86400000);

  const groups: { label: string; items: Conversation[] }[] = [
    { label: "Pinned", items: [] },
    { label: "Today", items: [] },
    { label: "Yesterday", items: [] },
    { label: "Previous 7 Days", items: [] },
    { label: "Previous 30 Days", items: [] },
    { label: "Older", items: [] },
  ];

  for (const conv of conversations) {
    if (conv.pinned) {
      groups[0].items.push(conv);
      continue;
    }
    const date = new Date(conv.updated_at);
    if (date >= today) groups[1].items.push(conv);
    else if (date >= yesterday) groups[2].items.push(conv);
    else if (date >= sevenDaysAgo) groups[3].items.push(conv);
    else if (date >= thirtyDaysAgo) groups[4].items.push(conv);
    else groups[5].items.push(conv);
  }

  return groups.filter((g) => g.items.length > 0);
}

export default function Sidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  onRenameConversation,
  onTogglePin,
  onClearAll,
  isOpen,
  onToggle,
  theme,
  onToggleTheme,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return conversations;
    const lower = searchQuery.toLowerCase();
    return conversations.filter(
      (c) =>
        c.title.toLowerCase().includes(lower) ||
        c.messages.some((m) => m.content.toLowerCase().includes(lower))
    );
  }, [conversations, searchQuery]);

  const groupedConversations = useMemo(
    () => groupConversationsByDate(filteredConversations),
    [filteredConversations]
  );

  const startEditing = (conv: Conversation) => {
    setEditingId(conv.id);
    setEditTitle(conv.title);
    setMenuOpenId(null);
  };

  const finishEditing = () => {
    if (editingId && editTitle.trim()) {
      onRenameConversation(editingId, editTitle.trim());
    }
    setEditingId(null);
    setEditTitle("");
  };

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
        className={`fixed md:relative z-50 h-full w-[260px] bg-token-sidebar flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
        data-testid="sidebar"
      >
        {/* Header with New Chat */}
        <div className="flex items-center justify-between p-3">
          <button
            onClick={onToggle}
            className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors hidden md:flex"
            title="Close sidebar"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
            </svg>
          </button>
          <button
            onClick={() => {
              onNewChat();
              if (window.innerWidth < 768) onToggle();
            }}
            className="p-1.5 rounded-lg hover:bg-token-surface-secondary transition-colors"
            data-testid="new-chat-button"
            title="New chat"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="px-3 pb-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-token-text-tertiary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chats..."
              className="w-full bg-token-surface-secondary text-token-text-primary placeholder-token-text-tertiary text-sm pl-9 pr-3 py-2 rounded-lg outline-none focus:ring-1 focus:ring-token-border"
              data-testid="search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2"
              >
                <X className="w-3.5 h-3.5 text-token-text-tertiary" />
              </button>
            )}
          </div>
        </div>

        {/* Conversations List */}
        <nav className="flex-1 overflow-y-auto px-2 pb-2" data-testid="conversation-list">
          {groupedConversations.length === 0 ? (
            <p className="text-token-text-tertiary text-sm text-center mt-8 px-4">
              {searchQuery ? "No results found" : "No conversations yet"}
            </p>
          ) : (
            groupedConversations.map((group) => (
              <div key={group.label} className="mb-3">
                <h3 className="text-xs font-medium text-token-text-tertiary px-3 py-2">
                  {group.label}
                </h3>
                {group.items.map((conv) => (
                  <div
                    key={conv.id}
                    className={`group relative flex items-center rounded-lg cursor-pointer text-sm mb-0.5 ${
                      activeConversationId === conv.id
                        ? "bg-token-surface-secondary"
                        : "hover:bg-token-surface-secondary/50"
                    }`}
                    onClick={() => {
                      if (editingId !== conv.id) {
                        onSelectConversation(conv.id);
                        if (window.innerWidth < 768) onToggle();
                      }
                    }}
                    data-testid={`conversation-item-${conv.id}`}
                  >
                    {editingId === conv.id ? (
                      <div className="flex items-center gap-1 w-full px-2 py-1.5">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") finishEditing();
                            if (e.key === "Escape") setEditingId(null);
                          }}
                          className="flex-1 bg-token-surface-primary text-sm px-2 py-1 rounded outline-none border border-token-border"
                          autoFocus
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            finishEditing();
                          }}
                          className="p-1 hover:text-green-500"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingId(null);
                          }}
                          className="p-1 hover:text-red-500"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 px-3 py-2 min-w-0 flex-1">
                          <MessageSquare className="w-4 h-4 shrink-0 text-token-text-secondary" />
                          <span className="truncate flex-1 text-token-text-primary">
                            {conv.title}
                          </span>
                          {conv.pinned && (
                            <Pin className="w-3 h-3 shrink-0 text-token-text-tertiary" />
                          )}
                        </div>

                        {/* Hover actions */}
                        <div className="absolute right-1 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center gap-0.5 bg-token-surface-secondary rounded-md px-0.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setMenuOpenId(
                                menuOpenId === conv.id ? null : conv.id
                              );
                            }}
                            className="p-1 rounded hover:bg-token-surface-primary transition-colors text-token-text-secondary"
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Context menu */}
                        {menuOpenId === conv.id && (
                          <div
                            className="absolute right-0 top-full mt-1 w-48 bg-token-surface-primary border border-token-border rounded-xl shadow-xl z-50 overflow-hidden py-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => startEditing(conv)}
                              className="w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-token-surface-secondary transition-colors"
                            >
                              <Edit3 className="w-4 h-4" />
                              Rename
                            </button>
                            <button
                              onClick={() => {
                                onTogglePin(conv.id);
                                setMenuOpenId(null);
                              }}
                              className="w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-token-surface-secondary transition-colors"
                            >
                              {conv.pinned ? (
                                <>
                                  <PinOff className="w-4 h-4" />
                                  Unpin
                                </>
                              ) : (
                                <>
                                  <Pin className="w-4 h-4" />
                                  Pin
                                </>
                              )}
                            </button>
                            <div className="border-t border-token-border my-1" />
                            <button
                              onClick={() => {
                                onDeleteConversation(conv.id);
                                setMenuOpenId(null);
                              }}
                              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-500 hover:bg-token-surface-secondary transition-colors"
                              data-testid={`delete-conversation-${conv.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            ))
          )}
        </nav>

        {/* Footer */}
        <div className="border-t border-token-border p-2">
          <button
            onClick={onToggleTheme}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-sm"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
            <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
          </button>
          {conversations.length > 0 && (
            <button
              onClick={onClearAll}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-token-surface-secondary transition-colors text-sm text-red-400"
            >
              <Trash className="w-4 h-4" />
              <span>Clear all chats</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
