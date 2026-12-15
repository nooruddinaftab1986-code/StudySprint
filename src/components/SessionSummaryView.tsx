import type { SessionSummary } from "@/lib/session-summary";

/**
 * End-of-session summary (PRD R8). Plain links force a full page load, so
 * "Study again" re-reads the saved boxes and the deck page shows fresh boxes.
 */
export function SessionSummaryView({
  deckId,
  summary,
}: {
  deckId: string;
  summary: SessionSummary;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">Session complete</h2>
      <p>
        You studied {summary.total} {summary.total === 1 ? "card" : "cards"}:{" "}
        <span className="font-medium">{summary.correct} correct</span>,{" "}
        <span className="font-medium">{summary.wrong} wrong</span>.
      </p>
      <div className="flex gap-3">
        <a href={`/decks/${deckId}/study`} className="rounded bg-gray-900 px-4 py-2 text-white">
          Study again
        </a>
        <a href={`/decks/${deckId}`} className="rounded border border-gray-900 px-4 py-2">
          Back to deck
        </a>
      </div>
    </section>
  );
}
