import Link from "next/link";
import { buttonSecondary } from "./ui";

export function DeckNotFound() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-[1.75rem] font-bold">Deck not found</h1>
      <Link href="/" className={buttonSecondary}>
        Back to all decks
      </Link>
    </div>
  );
}
