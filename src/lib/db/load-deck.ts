import "server-only";
import { listCards, type Card } from "./cards";
import { getDeck, type Deck } from "./decks";
import { isValidId } from "@/lib/id-validation";

export type DeckData =
  | { status: "ok"; deck: Deck; cards: Card[] }
  | { status: "not-found" }
  | { status: "error" };

/** Loads a deck and its cards for the deck and study pages (PRD R3, R9). */
export async function loadDeck(id: string): Promise<DeckData> {
  if (!isValidId(id)) return { status: "not-found" };
  try {
    const deck = await getDeck(id);
    if (!deck) return { status: "not-found" };
    return { status: "ok", deck, cards: await listCards(id) };
  } catch (err) {
    console.error(err instanceof Error ? err.message : "loading deck failed");
    return { status: "error" };
  }
}
