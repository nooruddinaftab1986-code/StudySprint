import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { CreateDeckForm } from "@/components/CreateDeckForm";
import { pageTitle } from "@/components/ui";
import { listDecks } from "@/lib/db/decks";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8">
      <h1 className={pageTitle}>Your decks</h1>
      <CreateDeckForm />
      <Suspense fallback={<p className="text-muted">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}

async function DeckList() {
  await connection(); // always read fresh data at request time

  let decks;
  try {
    decks = await listDecks();
  } catch (err) {
    console.error(err instanceof Error ? err.message : "listDecks failed");
    return (
      <p role="alert" className="font-bold text-danger">
        Couldn&apos;t load decks. Please refresh the page.
      </p>
    );
  }

  if (decks.length === 0) {
    return <p className="text-muted">No decks yet. Create your first deck.</p>;
  }

  return (
    <ul className="flex flex-col border-t border-line">
      {decks.map((deck) => (
        <li key={deck.id} className="border-b border-line">
          <Link
            href={`/decks/${deck.id}`}
            className="flex min-h-14 items-center px-1 py-3 text-xl font-bold break-words hover:text-accent"
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
