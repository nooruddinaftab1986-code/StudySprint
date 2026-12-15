import type { SessionSummary } from "@/lib/session-summary";
import { buttonPrimary, buttonSecondary } from "./ui";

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
    <section className="index-card flex flex-col gap-6 px-6 pb-8 sm:px-10">
      <h2 className="flex h-14 items-center text-xl font-bold">Session complete</h2>
      <p className="text-lg">
        You studied {summary.total} {summary.total === 1 ? "card" : "cards"}:{" "}
        <span className="font-bold text-accent">{summary.correct} correct</span>,{" "}
        <span className="font-bold">{summary.wrong} wrong</span>.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={`/decks/${deckId}/study`} className={buttonPrimary}>
          Study again
        </a>
        <a href={`/decks/${deckId}`} className={buttonSecondary}>
          Back to deck
        </a>
      </div>
    </section>
  );
}
