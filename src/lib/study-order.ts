export type StudyOrderFields = { id: string; box: number; created_at: string };

/**
 * Study order (PRD §10 rule 5): box ascending, then created_at ascending
 * (oldest first), then id ascending. Returns a new array.
 */
export function orderCardsForStudy<T extends StudyOrderFields>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      Date.parse(a.created_at) - Date.parse(b.created_at) ||
      (a.id < b.id ? -1 : a.id > b.id ? 1 : 0),
  );
}
