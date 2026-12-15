import Link from "next/link";

export function DeckNotFound() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-bold">Deck not found</h1>
      <Link href="/" className="underline">
        Back to all decks
      </Link>
    </div>
  );
}
