import "server-only";
import { getDb } from "./client";

export type Deck = {
  id: string;
  name: string;
  created_at: string;
};

/** All decks, newest first (PRD R2). */
export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await getDb()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });

  if (error) throw new Error(`listDecks failed: ${error.message}`);
  return data;
}

/** One deck by id, or null if it doesn't exist. `id` must be a valid UUID. */
export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await getDb()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`getDeck failed: ${error.message}`);
  return data;
}

/** Inserts a deck. `name` must already be validated and trimmed. */
export async function createDeck(name: string): Promise<void> {
  const { error } = await getDb().from("decks").insert({ name });
  if (error) throw new Error(`createDeck failed: ${error.message}`);
}
