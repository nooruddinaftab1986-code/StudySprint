import "server-only";
import { getDb } from "./client";
import type { CardInput } from "@/lib/card-validation";

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

/** A deck's cards for display, oldest first (PRD R3). */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getDb()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });

  if (error) throw new Error(`listCards failed: ${error.message}`);
  return data;
}

/**
 * Inserts a card. Inputs must already be validated and trimmed.
 * The box is never sent: the database default (Box 1) applies (PRD R6, SEC6).
 */
export async function addCard(
  deckId: string,
  { front, back }: CardInput,
): Promise<void> {
  const { error } = await getDb()
    .from("cards")
    .insert({ deck_id: deckId, front, back });

  if (error) throw new Error(`addCard failed: ${error.message}`);
}
