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

export type SaveAnswerResult = { status: "saved" | "already-moved"; box: number } | { status: "not-found" };

/**
 * Compare-and-set (PRD §14): set the box to `toBox` only if the card is still
 * in `fromBox`. If nothing matched, return the card's current box without
 * applying the answer again. This is a lightweight retry safeguard, not full
 * idempotency: a mismatch may be an earlier save of this answer or a
 * concurrent change by another visitor; in both cases this answer is dropped.
 */
export async function saveAnswer(
  cardId: string,
  fromBox: number,
  toBox: number,
): Promise<SaveAnswerResult> {
  const db = getDb();
  const { data: updated, error } = await db
    .from("cards")
    .update({ box: toBox })
    .eq("id", cardId)
    .eq("box", fromBox)
    .select("box");
  if (error) throw new Error(`saveAnswer failed: ${error.message}`);
  if (updated.length > 0) return { status: "saved", box: updated[0].box };

  const { data: current, error: readError } = await db
    .from("cards")
    .select("box")
    .eq("id", cardId)
    .maybeSingle();
  if (readError) throw new Error(`saveAnswer read failed: ${readError.message}`);
  if (!current) return { status: "not-found" };
  return { status: "already-moved", box: current.box };
}
