export const DECK_NAME_MAX_LENGTH = 80;

export type DeckNameResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

/** Trims the deck name and checks it is 1–80 characters (PRD §11). */
export function validateDeckName(input: string): DeckNameResult {
  const value = input.trim();

  if (value.length === 0) {
    return { ok: false, error: "Deck name is required" };
  }
  if (value.length > DECK_NAME_MAX_LENGTH) {
    return {
      ok: false,
      error: `Deck name must be ${DECK_NAME_MAX_LENGTH} characters or fewer`,
    };
  }
  return { ok: true, value };
}
