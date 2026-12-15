import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { CreateDeckForm } from "@/components/CreateDeckForm";
import { listDecks } from "@/lib/db/decks";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Your decks</h2>
        <Suspense fallback={<p className="text-gray-600">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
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
      <p role="alert" className="text-red-700">
        Couldn&apos;t load decks. Please refresh the page.
      </p>
    );
  }

  if (decks.length === 0) {
    return (
      <p className="text-gray-600">No decks yet. Create your first deck.</p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="block rounded border border-gray-200 px-4 py-3 hover:bg-gray-50"
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
