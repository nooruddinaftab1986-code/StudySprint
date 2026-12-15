import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { DeckLoadError } from "@/components/DeckLoadError";
import { DeckNotFound } from "@/components/DeckNotFound";
import { StudySession } from "@/components/StudySession";
import { loadDeck } from "@/lib/db/load-deck";
import { orderCardsForStudy } from "@/lib/study-order";

type Params = Promise<{ id: string }>;

export default function StudyPage({ params }: { params: Params }) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <Suspense fallback={<p className="text-gray-600">Loading study session…</p>}>
        <StudyView params={params} />
      </Suspense>
    </main>
  );
}

async function StudyView({ params }: { params: Params }) {
  const { id } = await params;
  await connection(); // read fresh boxes at request time, never during prerender
  const data = await loadDeck(id);

  if (data.status === "not-found") return <DeckNotFound />;
  if (data.status === "error") return <DeckLoadError />;

  const { deck, cards } = data;
  return (
    <>
      <Link href={`/decks/${deck.id}`} className="text-sm text-gray-600 underline">
        ← Back to deck
      </Link>
      <h1 className="text-3xl font-bold break-words">Study: {deck.name}</h1>
      {cards.length === 0 ? (
        <p className="text-gray-600">Add cards to start studying.</p>
      ) : (
        <StudySession
          deckId={deck.id}
          // Order is fixed once, here, when the session starts (PRD R7).
          cards={orderCardsForStudy(cards).map(({ id, front, back, box }) => ({
            id,
            front,
            back,
            box,
          }))}
        />
      )}
    </>
  );
}
