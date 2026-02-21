import { Conversation, Message, ModelId } from "@/types/chat";

// Simple in-memory store for conversations (no auth needed for demo)
let conversations: Conversation[] = [];
let nextId = 1;

function generateId(): string {
  return `conv-${nextId++}-${Date.now()}`;
}

function generateMessageId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getConversations(): Conversation[] {
  return [...conversations].sort(
    (a, b) =>
      new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  );
}

export function getConversation(id: string): Conversation | undefined {
  return conversations.find((c) => c.id === id);
}

export function createConversation(
  title: string = "New Chat",
  model: ModelId = "gpt-4o"
): Conversation {
  const now = new Date().toISOString();
  const conv: Conversation = {
    id: generateId(),
    title,
    created_at: now,
    updated_at: now,
    messages: [],
    model,
  };
  conversations.push(conv);
  return conv;
}

export function addMessage(
  conversationId: string,
  role: Message["role"],
  content: string
): Message | null {
  const conv = conversations.find((c) => c.id === conversationId);
  if (!conv) return null;

  const message: Message = {
    id: generateMessageId(),
    role,
    content,
    created_at: new Date().toISOString(),
  };
  conv.messages.push(message);
  conv.updated_at = new Date().toISOString();

  if (
    conv.title === "New Chat" &&
    role === "user" &&
    conv.messages.length === 1
  ) {
    conv.title = content.slice(0, 30) + (content.length > 30 ? "..." : "");
  }

  return message;
}

export function deleteConversation(id: string): boolean {
  const index = conversations.findIndex((c) => c.id === id);
  if (index === -1) return false;
  conversations.splice(index, 1);
  return true;
}

export function clearAllConversations(): void {
  conversations = [];
}
