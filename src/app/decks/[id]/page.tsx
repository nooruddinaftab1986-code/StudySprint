import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { AddCardForm } from "@/components/AddCardForm";
import { listCards, type Card } from "@/lib/db/cards";
import { getDeck, type Deck } from "@/lib/db/decks";
import { isValidId } from "@/lib/id-validation";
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

type DeckData =
  | { status: "ok"; deck: Deck; cards: Card[] }
  | { status: "not-found" }
  | { status: "error" };

async function loadDeck(id: string): Promise<DeckData> {
  if (!isValidId(id)) return { status: "not-found" };
  try {
    const deck = await getDeck(id);
    if (!deck) return { status: "not-found" };
    return { status: "ok", deck, cards: await listCards(id) };
  } catch (err) {
    console.error(err instanceof Error ? err.message : "loading deck failed");
    return { status: "error" };
  }
}

async function DeckView({ params }: { params: Params }) {
  const { id } = await params;
  await connection(); // read fresh data at request time, never during prerender
  const data = await loadDeck(id);

  if (data.status === "not-found") return <DeckNotFound />;
  if (data.status === "error") {
    return (
      <p role="alert" className="text-red-700">
        Couldn&apos;t load this deck. Please refresh the page.
      </p>
    );
  }

  const { deck, cards } = data;
  return (
    <>
      <h1 className="text-3xl font-bold break-words">{deck.name}</h1>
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

function DeckNotFound() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-bold">Deck not found</h1>
      <Link href="/" className="underline">
        Back to all decks
      </Link>
    </div>
  );
}
