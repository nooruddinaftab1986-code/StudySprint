"use client";

import { useRef, useState } from "react";
import { recordAnswer } from "@/app/decks/[id]/study/actions";
import { summarizeSession } from "@/lib/session-summary";
import { SessionSummaryView } from "./SessionSummaryView";

export type StudyCard = { id: string; front: string; back: string; box: number };

/**
 * One pass through the cards in the order given (already sorted by the
 * server, PRD R7). Each answer is saved before moving on (PRD §14).
 */
export function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<{ correct: boolean } | null>(null);
  const inFlight = useRef(false); // blocks double clicks before re-render

  if (index >= cards.length) {
    return <SessionSummaryView deckId={deckId} summary={summarizeSession(answers)} />;
  }

  const card = cards[index];

  async function answer(correct: boolean) {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setError(null);
    try {
      const result = await recordAnswer(card.id, correct, card.box);
      if (result.ok) {
        setAnswers((prev) => [...prev, correct]);
        setIndex((i) => i + 1);
        setRevealed(false);
      } else {
        setError({ correct });
      }
    } catch {
      setError({ correct }); // network failure
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <section className="flex flex-col gap-4" aria-live="polite">
      <p className="text-sm text-gray-600">
        Card {index + 1} of {cards.length} · Box {card.box}
      </p>
      <div className="flex flex-col gap-3 rounded border border-gray-300 p-6">
        <p className="text-xl font-medium break-words">{card.front}</p>
        {revealed && <p className="text-lg break-words">{card.back}</p>}
      </div>

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="self-start rounded bg-gray-900 px-4 py-2 text-white"
        >
          Reveal
        </button>
      ) : error ? null : (
        // While a save has failed, only "Try again" (same answer) is offered,
        // so a retry can never record a different answer than the first try.
        <div className="flex gap-3">
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(true)}
            className="rounded bg-green-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Got it
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(false)}
            className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Missed it
          </button>
        </div>
      )}

      {pending && <p className="text-sm text-gray-600">Saving…</p>}
      {error && (
        <div role="alert" className="flex items-center gap-3 text-red-700">
          <p>Couldn&apos;t save your answer.</p>
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(error.correct)}
            className="rounded border border-red-700 px-3 py-1 disabled:opacity-50"
          >
            Try again
          </button>
        </div>
      )}
    </section>
  );
}
