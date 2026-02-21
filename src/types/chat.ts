export type ModelId = "gpt-4o" | "gpt-4o-mini" | "gpt-4" | "gpt-3.5-turbo";

export interface ModelInfo {
  id: ModelId;
  name: string;
  description: string;
  icon: string;
}

export const AVAILABLE_MODELS: ModelInfo[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    description: "Our smartest and most capable model",
    icon: "✨",
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    description: "Small model for lightweight tasks",
    icon: "⚡",
  },
  {
    id: "gpt-4",
    name: "GPT-4",
    description: "Advanced reasoning capabilities",
    icon: "🧠",
  },
  {
    id: "gpt-3.5-turbo",
    name: "GPT-3.5",
    description: "Great for everyday tasks",
    icon: "💬",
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
}
