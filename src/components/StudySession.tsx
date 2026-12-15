"use client";

import { useRef, useState } from "react";
import { recordAnswer } from "@/app/decks/[id]/study/actions";
import { summarizeSession } from "@/lib/session-summary";
import { BoxIndicator } from "./BoxIndicator";
import { SessionSummaryView } from "./SessionSummaryView";
import { buttonPrimary, buttonSecondary, fieldError } from "./ui";

type CardFaceProps = {
  side: "question" | "answer";
  /** Empty for the answer until Reveal, so it is never in the page early. */
  text: string;
  hidden: boolean;
};

/** One side of the ruled index card. The hidden side is removed from the
 *  accessibility tree and tab order. `h-14` matches the 3.5rem header rule
 *  offset in `.index-card`. */
function CardFace({ side, text, hidden }: CardFaceProps) {
  const flipClass = side === "answer" ? "flip-back" : "";
  return (
    <div
      aria-hidden={hidden}
      inert={hidden}
      className={`index-card flex min-h-72 flex-col px-6 pb-8 sm:min-h-80 sm:px-10 ${flipClass}`}
    >
      <p className="flex h-14 items-center text-sm text-muted">
        {side === "question" ? "Question" : "Answer"}
      </p>
      <p className="flex flex-1 items-center justify-center py-6 text-center text-[1.75rem] leading-snug font-bold break-words">
        {text}
      </p>
    </div>
  );
}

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
    <section className="flex flex-col gap-5" aria-live="polite">
      <div className="flex items-center justify-between gap-3 text-sm text-muted">
        <span>
          Card {index + 1} of {cards.length}
        </span>
        <BoxIndicator box={card.box} />
      </div>

      {/* Keyed by card so the next card starts face-up without animating
          (otherwise its answer would show while flipping back). */}
      <div key={card.id} className="flip">
        <div className={`flip-inner ${revealed ? "is-flipped" : ""}`}>
          <CardFace side="question" hidden={revealed} text={card.front} />
          {/* The answer text is only added on Reveal (AC10); adding it inside
              the aria-live section also gets it announced. */}
          <CardFace side="answer" hidden={!revealed} text={revealed ? card.back : ""} />
        </div>
      </div>

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={`${buttonPrimary} w-full sm:w-auto sm:self-center sm:px-10`}
        >
          Reveal
        </button>
      ) : error ? null : (
        // While a save has failed, only "Try again" (same answer) is offered,
        // so a retry can never record a different answer than the first try.
        <div className="grid grid-cols-2 gap-3 sm:mx-auto sm:w-96">
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(true)}
            className={buttonPrimary}
          >
            Got it
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(false)}
            className={buttonSecondary}
          >
            Missed it
          </button>
        </div>
      )}

      {pending && <p className="text-center text-sm text-muted">Saving…</p>}
      {error && (
        <div role="alert" className="flex flex-col items-center gap-3 text-center">
          <p className={fieldError}>Couldn&apos;t save your answer.</p>
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(error.correct)}
            className={buttonSecondary}
          >
            Try again
          </button>
        </div>
      )}
    </section>
  );
}
