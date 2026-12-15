export type SessionSummary = { correct: number; wrong: number; total: number };

/** Counts a session's answers (true = correct, false = wrong). PRD R8. */
export function summarizeSession(answers: boolean[]): SessionSummary {
  const correct = answers.filter(Boolean).length;
  return { correct, wrong: answers.length - correct, total: answers.length };
}
