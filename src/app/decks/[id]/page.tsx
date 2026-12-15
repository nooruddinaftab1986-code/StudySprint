import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { AddCardForm } from "@/components/AddCardForm";
import { DeckLoadError } from "@/components/DeckLoadError";
import { DeckNotFound } from "@/components/DeckNotFound";
import { loadDeck } from "@/lib/db/load-deck";
import { addCardAction } from "./actions";

type Params = Promise<{ id: string }>;

export default function DeckPage({ params }: { params: Params }) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <Link href="/" className="text-sm text-gray-600 underline">
        ← All decks
      </Link>
      <Suspense fallback={<p className="text-gray-600">Loading deck…</p>}>
        <DeckView params={params} />
      </Suspense>
    </main>
  );
}

async function DeckView({ params }: { params: Params }) {
  const { id } = await params;
  await connection(); // read fresh data at request time, never during prerender
  const data = await loadDeck(id);

  if (data.status === "not-found") return <DeckNotFound />;
  if (data.status === "error") return <DeckLoadError />;

  const { deck, cards } = data;
  return (
    <>
      <h1 className="text-3xl font-bold break-words">{deck.name}</h1>
      {cards.length > 0 && (
        // Plain link: a full load so study always reads the saved boxes.
        <a
          href={`/decks/${deck.id}/study`}
          className="self-start rounded bg-gray-900 px-4 py-2 text-white"
        >
          Study ({cards.length} {cards.length === 1 ? "card" : "cards"})
        </a>
      )}
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Add a card</h2>
        <AddCardForm action={addCardAction.bind(null, deck.id)} />
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards ({cards.length})</h2>
        {cards.length === 0 ? (
          <p className="text-gray-600">Add cards to start studying.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex flex-col gap-1 rounded border border-gray-200 px-4 py-3"
              >
                <p className="break-words">
                  <span className="font-medium">Q:</span> {card.front}
                </p>
                <p className="break-words">
                  <span className="font-medium">A:</span> {card.back}
                </p>
                <p className="text-sm text-gray-600">Box {card.box}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
