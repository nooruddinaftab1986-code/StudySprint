export const CARD_SIDE_MAX_LENGTH = 200;

export type CardInput = { front: string; back: string };
export type CardErrors = { front?: string; back?: string };

export type CardResult =
  | { ok: true; value: CardInput }
  | { ok: false; errors: CardErrors };

function checkSide(value: string, label: "Front" | "Back"): string | undefined {
  if (value.length === 0) return `${label} is required`;
  if (value.length > CARD_SIDE_MAX_LENGTH) {
    return `${label} must be ${CARD_SIDE_MAX_LENGTH} characters or fewer`;
  }
  return undefined;
}

/** Trims both sides and checks each is 1–200 characters (PRD §11). */
export function validateCard(input: CardInput): CardResult {
  const front = input.front.trim();
  const back = input.back.trim();

  const errors: CardErrors = {};
  const frontError = checkSide(front, "Front");
  const backError = checkSide(back, "Back");
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;

  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value: { front, back } };
}
