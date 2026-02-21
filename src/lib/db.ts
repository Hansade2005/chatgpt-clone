import { openDB, DBSchema, IDBPDatabase } from "idb";
import { Conversation, AppSettings, DEFAULT_SETTINGS } from "@/types/chat";

interface ChatDBSchema extends DBSchema {
  conversations: {
    key: string;
    value: Conversation;
    indexes: {
      "by-updated": string;
      "by-folder": string;
    };
  };
  settings: {
    key: string;
    value: AppSettings;
  };
}

let dbPromise: Promise<IDBPDatabase<ChatDBSchema>> | null = null;

function getDB(): Promise<IDBPDatabase<ChatDBSchema>> {
  if (!dbPromise) {
    dbPromise = openDB<ChatDBSchema>("chatgpt-clone-db", 1, {
      upgrade(db) {
        const convStore = db.createObjectStore("conversations", {
          keyPath: "id",
        });
        convStore.createIndex("by-updated", "updated_at");
        convStore.createIndex("by-folder", "folder");

        db.createObjectStore("settings", { keyPath: "theme" });
      },
    });
  }
  return dbPromise;
}

// Conversation operations
export async function getAllConversations(): Promise<Conversation[]> {
  const db = await getDB();
  const all = await db.getAll("conversations");
  return all.sort(
    (a, b) =>
      new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  );
}

export async function getConversation(
  id: string
): Promise<Conversation | undefined> {
  const db = await getDB();
  return db.get("conversations", id);
}

export async function saveConversation(conv: Conversation): Promise<void> {
  const db = await getDB();
  await db.put("conversations", conv);
}

export async function deleteConversation(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("conversations", id);
}

export async function clearAllConversations(): Promise<void> {
  const db = await getDB();
  await db.clear("conversations");
}

// Settings operations
export async function getSettings(): Promise<AppSettings> {
  const db = await getDB();
  const settings = await db.get("settings", "dark");
  return settings || DEFAULT_SETTINGS;
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  const db = await getDB();
  await db.put("settings", settings);
}

export async function searchConversations(
  query: string
): Promise<Conversation[]> {
  const all = await getAllConversations();
  const lower = query.toLowerCase();
  return all.filter(
    (conv) =>
      conv.title.toLowerCase().includes(lower) ||
      conv.messages.some((m) => m.content.toLowerCase().includes(lower))
  );
}
