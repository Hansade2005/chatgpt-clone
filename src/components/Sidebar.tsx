"use client";

import { useState } from "react";
import {
  Plus,
  MessageSquare,
  Trash2,
  Search,
  PanelLeftClose,
  Settings,
  ChevronDown,
  Sparkles,
  Zap,
  Brain,
  MessageCircle,
} from "lucide-react";
import { Conversation, ModelId, AVAILABLE_MODELS } from "@/types/chat";

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  selectedModel: ModelId;
  onModelChange: (model: ModelId) => void;
}

const modelIcons: Record<ModelId, React.ReactNode> = {
  "gpt-4o": <Sparkles size={14} />,
  "gpt-4o-mini": <Zap size={14} />,
  "gpt-4": <Brain size={14} />,
  "gpt-3.5-turbo": <MessageCircle size={14} />,
};

function groupConversationsByDate(conversations: Conversation[]) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 86400000);
  const weekAgo = new Date(today.getTime() - 7 * 86400000);
  const monthAgo = new Date(today.getTime() - 30 * 86400000);

  const groups: { label: string; items: Conversation[] }[] = [
    { label: "Today", items: [] },
    { label: "Yesterday", items: [] },
    { label: "Previous 7 Days", items: [] },
    { label: "Previous 30 Days", items: [] },
    { label: "Older", items: [] },
  ];

  conversations.forEach((conv) => {
    const date = new Date(conv.updated_at);
    if (date >= today) groups[0].items.push(conv);
    else if (date >= yesterday) groups[1].items.push(conv);
    else if (date >= weekAgo) groups[2].items.push(conv);
    else if (date >= monthAgo) groups[3].items.push(conv);
    else groups[4].items.push(conv);
  });

  return groups.filter((g) => g.items.length > 0);
}

export default function Sidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  isOpen,
  onToggle,
  selectedModel,
  onModelChange,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showModelPicker, setShowModelPicker] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered = searchQuery
    ? conversations.filter((c) =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : conversations;

  const groups = groupConversationsByDate(filtered);
  const selectedModelInfo = AVAILABLE_MODELS.find((m) => m.id === selectedModel);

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
        className={`fixed md:relative z-50 h-full w-[260px] bg-[#202123] flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
        data-testid="sidebar"
      >
        {/* New Chat + Close */}
        <div className="flex items-center gap-2 p-2">
          <button
            onClick={onNewChat}
            className="flex-1 flex items-center gap-2 px-3 py-3 rounded-lg border border-[#4d4d4f] hover:bg-[#2a2b32] transition-colors text-sm text-gray-200"
            data-testid="new-chat-button"
          >
            <Plus size={16} />
            <span>New chat</span>
          </button>
          <button
            onClick={onToggle}
            className="p-3 rounded-lg hover:bg-[#2a2b32] transition-colors text-gray-400 hidden md:flex"
            title="Close sidebar"
          >
            <PanelLeftClose size={16} />
          </button>
        </div>

        {/* Model Picker */}
        <div className="px-2 pb-2">
          <button
            onClick={() => setShowModelPicker(!showModelPicker)}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#2a2b32] transition-colors text-sm"
          >
            <span className="text-base">{modelIcons[selectedModel]}</span>
            <span className="text-gray-200 flex-1 text-left">
              {selectedModelInfo?.name || "GPT-4o"}
            </span>
            <ChevronDown
              size={14}
              className={`text-gray-400 transition-transform ${showModelPicker ? "rotate-180" : ""}`}
            />
          </button>

          {showModelPicker && (
            <div className="mt-1 bg-[#2a2b32] rounded-lg border border-[#4d4d4f] overflow-hidden">
              {AVAILABLE_MODELS.map((model) => (
                <button
                  key={model.id}
                  onClick={() => {
                    onModelChange(model.id);
                    setShowModelPicker(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-[#343541] transition-colors ${
                    selectedModel === model.id ? "bg-[#343541]" : ""
                  }`}
                >
                  <span className="text-sm">{modelIcons[model.id]}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-gray-200">{model.name}</div>
                    <div className="text-xs text-gray-500 truncate">
                      {model.description}
                    </div>
                  </div>
                  {selectedModel === model.id && (
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search */}
        <div className="px-2 pb-2">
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
              className="w-full bg-[#2a2b32] text-sm text-gray-200 placeholder-gray-500 rounded-lg pl-9 pr-3 py-2 outline-none border border-transparent focus:border-[#4d4d4f] transition-colors"
            />
          </div>
        </div>

        {/* Conversations List */}
        <nav
          className="flex-1 overflow-y-auto px-2 pb-2 scrollbar-thin"
          data-testid="conversation-list"
        >
          {filtered.length === 0 ? (
            <p className="text-gray-500 text-sm text-center mt-8 px-2">
              {searchQuery ? "No matching conversations" : "No conversations yet"}
            </p>
          ) : (
            groups.map((group) => (
              <div key={group.label} className="mb-3">
                <h3 className="text-xs font-medium text-gray-500 px-3 py-2 uppercase tracking-wider">
                  {group.label}
                </h3>
                {group.items.map((conv) => (
                  <div
                    key={conv.id}
                    className={`group flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer text-sm mb-0.5 transition-colors relative ${
                      activeConversationId === conv.id
                        ? "bg-[#343541] text-white"
                        : "text-gray-300 hover:bg-[#2a2b32]"
                    }`}
                    onClick={() => onSelectConversation(conv.id)}
                    onMouseEnter={() => setHoveredId(conv.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    data-testid={`conversation-item-${conv.id}`}
                  >
                    <MessageSquare size={14} className="shrink-0 text-gray-400" />
                    <span className="truncate flex-1">{conv.title}</span>
                    {(hoveredId === conv.id ||
                      activeConversationId === conv.id) && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteConversation(conv.id);
                        }}
                        className="text-gray-500 hover:text-red-400 transition-colors shrink-0"
                        data-testid={`delete-conversation-${conv.id}`}
                        title="Delete conversation"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ))
          )}
        </nav>

        {/* Footer */}
        <div className="p-2 border-t border-[#4d4d4f]">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#2a2b32] transition-colors text-sm text-gray-300">
            <Settings size={16} className="text-gray-400" />
            <span>Settings</span>
          </button>
          <div className="text-[10px] text-gray-600 text-center mt-1.5 pb-1">
            ChatGPT Clone · Built with Next.js
          </div>
        </div>
      </aside>
    </>
  );
}
