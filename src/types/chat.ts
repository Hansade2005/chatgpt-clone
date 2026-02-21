export type ModelId =
  | "gpt-4o"
  | "gpt-4o-mini"
  | "gpt-4"
  | "gpt-3.5-turbo"
  | "o1-preview"
  | "o1-mini";

export interface ModelInfo {
  id: ModelId;
  name: string;
  description: string;
  icon: string;
  isPremium: boolean;
}

export const AVAILABLE_MODELS: ModelInfo[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    description: "Most capable model, great for complex tasks",
    icon: "sparkles",
    isPremium: true,
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    description: "Fast and efficient for everyday tasks",
    icon: "zap",
    isPremium: false,
  },
  {
    id: "gpt-4",
    name: "GPT-4",
    description: "Advanced reasoning and instruction following",
    icon: "brain",
    isPremium: true,
  },
  {
    id: "gpt-3.5-turbo",
    name: "GPT-3.5 Turbo",
    description: "Fast responses for simple tasks",
    icon: "bolt",
    isPremium: false,
  },
  {
    id: "o1-preview",
    name: "o1-preview",
    description: "Advanced reasoning with chain-of-thought",
    icon: "lightbulb",
    isPremium: true,
  },
  {
    id: "o1-mini",
    name: "o1-mini",
    description: "Fast reasoning model",
    icon: "cpu",
    isPremium: true,
  },
];

export interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  created_at: string;
  model?: ModelId;
}

export interface Conversation {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  messages: Message[];
  model: ModelId;
  pinned?: boolean;
  folder?: string;
}

export type Theme = "dark" | "light";

export interface AppSettings {
  theme: Theme;
  selectedModel: ModelId;
  sendWithEnter: boolean;
  fontSize: "small" | "medium" | "large";
}

export const DEFAULT_SETTINGS: AppSettings = {
  theme: "dark",
  selectedModel: "gpt-4o",
  sendWithEnter: true,
  fontSize: "medium",
};
