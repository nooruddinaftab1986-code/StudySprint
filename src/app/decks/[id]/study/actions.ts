"use server";

import { saveAnswer } from "@/lib/db/cards";
import { isValidId } from "@/lib/id-validation";
import { isValidBox, nextBox } from "@/lib/leitner";

export type RecordAnswerResult =
  | { ok: true; box: number }
  | { ok: false; error: string };

const SAVE_ERROR = "Couldn't save your answer.";

/**
 * Saves one study answer (PRD §14). The client sends the box the card was in
 * when shown; the server computes the new box, so a client can never choose
 * one (SEC6). Any visitor can call this, so every input is checked (SEC5).
 */
export async function recordAnswer(
  cardId: unknown,
  correct: unknown,
  fromBox: unknown,
): Promise<RecordAnswerResult> {
  if (
    typeof cardId !== "string" ||
    !isValidId(cardId) ||
    typeof correct !== "boolean" ||
    !isValidBox(fromBox)
  ) {
    return { ok: false, error: SAVE_ERROR };
  }

  try {
    const result = await saveAnswer(cardId, fromBox, nextBox(fromBox, correct));
    if (result.status === "not-found") return { ok: false, error: SAVE_ERROR };
    return { ok: true, box: result.box };
  } catch (err) {
    console.error(err instanceof Error ? err.message : "recordAnswer failed");
    return { ok: false, error: SAVE_ERROR };
  }
}
