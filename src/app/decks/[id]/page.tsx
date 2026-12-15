import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { AddCardForm } from "@/components/AddCardForm";
import { BoxIndicator } from "@/components/BoxIndicator";
import { DeckLoadError } from "@/components/DeckLoadError";
import { DeckNotFound } from "@/components/DeckNotFound";
import { buttonPrimary, pageTitle, quietLink } from "@/components/ui";
import { loadDeck } from "@/lib/db/load-deck";
import { addCardAction } from "./actions";

type Params = Promise<{ id: string }>;

export default function DeckPage({ params }: { params: Params }) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8">
      <Link href="/" className={`${quietLink} self-start`}>
        All decks
      </Link>
      <Suspense fallback={<p className="text-muted">Loading deck…</p>}>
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
      <div className="flex flex-col gap-4">
        <h1 className={pageTitle}>{deck.name}</h1>
        {cards.length > 0 && (
          // Plain link: a full load so study always reads the saved boxes.
          <a href={`/decks/${deck.id}/study`} className={`${buttonPrimary} self-start`}>
            Study ({cards.length} {cards.length === 1 ? "card" : "cards"})
          </a>
        )}
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Add a card</h2>
        <AddCardForm action={addCardAction.bind(null, deck.id)} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Cards ({cards.length})</h2>
        {cards.length === 0 ? (
          <p className="text-muted">Add cards to start studying.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex flex-col gap-2 rounded-md border border-line bg-stock px-4 py-3"
              >
                <p className="font-bold break-words">
                  <span className="sr-only">Question: </span>
                  {card.front}
                </p>
                <p className="break-words text-muted">
                  <span className="sr-only">Answer: </span>
                  {card.back}
                </p>
                <BoxIndicator box={card.box} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
