export const MIN_BOX = 1;
export const MAX_BOX = 5;

/** Leitner rule (PRD §10): correct moves up one box (max 5); wrong goes to Box 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

/** True for an integer box from 1 to 5 (validates untrusted input, PRD §11). */
export function isValidBox(box: unknown): box is number {
  return Number.isInteger(box) && (box as number) >= MIN_BOX && (box as number) <= MAX_BOX;
}
