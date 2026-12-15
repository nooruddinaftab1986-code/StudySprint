import { MAX_BOX } from "@/lib/leitner";

/**
 * Shows which Leitner box (1–5) a card is in: five slots, filled up to the box.
 * The visible "Box N" text keeps the information readable without the slots.
 */
export function BoxIndicator({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span className="flex gap-1" aria-hidden="true">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span
            key={i}
            className={`h-3 w-2 rounded-[2px] ${i < box ? "bg-accent" : "border border-line bg-stock"}`}
          />
        ))}
      </span>
      Box {box}
    </span>
  );
}
