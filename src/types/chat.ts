export type Role = "user" | "assistant" | "system";

export type ModelId =
  | "gpt-4o"
  | "gpt-4o-mini"
  | "gpt-4"
  | "gpt-3.5-turbo"
  | "o1-preview"
  | "o1-mini";

export interface Model {
  id: ModelId;
  name: string;
  description: string;
  icon: string;
  maxTokens: number;
  isPremium: boolean;
}

export const AVAILABLE_MODELS: Model[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    description: "Great for most tasks",
    icon: "✨",
    maxTokens: 128000,
    isPremium: false,
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    description: "Fastest model for simple tasks",
    icon: "⚡",
    maxTokens: 128000,
    isPremium: false,
  },
  {
    id: "gpt-4",
    name: "GPT-4",
    description: "Advanced reasoning capabilities",
    icon: "🧠",
    maxTokens: 8192,
    isPremium: true,
  },
  {
    id: "gpt-3.5-turbo",
    name: "GPT-3.5 Turbo",
    description: "Legacy fast model",
    icon: "💬",
    maxTokens: 16385,
    isPremium: false,
  },
  {
    id: "o1-preview",
    name: "o1-preview",
    description: "Best for complex reasoning",
    icon: "🔬",
    maxTokens: 128000,
    isPremium: true,
  },
  {
    id: "o1-mini",
    name: "o1-mini",
    description: "Fast reasoning model",
    icon: "🧪",
    maxTokens: 128000,
    isPremium: true,
  },
];

export interface Message {
  id: string;
  role: Role;
  content: string;
  created_at: string;
  model?: ModelId;
  isStreaming?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  messages: Message[];
  model: ModelId;
  pinned?: boolean;
  archived?: boolean;
}

export interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  isLoading: boolean;
  isStreaming: boolean;
  selectedModel: ModelId;
  sidebarOpen: boolean;
  searchQuery: string;
}
