import { describe, expect, it } from "vitest";
import { orderCardsForStudy } from "./study-order";

const card = (id: string, box: number, created_at: string) => ({
  id,
  box,
  created_at,
});

describe("orderCardsForStudy", () => {
  // T4 (mandatory)
  it("puts the Box 1 card first given cards in boxes 3, 1, 2", () => {
    const cards = [
      card("a", 3, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-01T00:00:00Z"),
      card("c", 2, "2026-01-01T00:00:00Z"),
    ];
    const ordered = orderCardsForStudy(cards);
    expect(ordered[0].id).toBe("b");
    expect(ordered.map((c) => c.box)).toEqual([1, 2, 3]);
  });

  // T10
  it("shows the older card first within the same box", () => {
    const cards = [
      card("newer", 2, "2026-01-02T00:00:00Z"),
      card("older", 2, "2026-01-01T00:00:00Z"),
    ];
    expect(orderCardsForStudy(cards).map((c) => c.id)).toEqual([
      "older",
      "newer",
    ]);
  });

  // T11
  it("orders by id when box and created_at are equal", () => {
    const t = "2026-01-01T00:00:00Z";
    const cards = [card("c", 1, t), card("a", 1, t), card("b", 1, t)];
    expect(orderCardsForStudy(cards).map((c) => c.id)).toEqual(["a", "b", "c"]);
  });

  it("compares timestamps as instants, not text", () => {
    const cards = [
      card("later", 1, "2026-01-01T10:00:00+05:00"), // 05:00Z
      card("earlier", 1, "2026-01-01T04:00:00Z"),
    ];
    expect(orderCardsForStudy(cards).map((c) => c.id)).toEqual([
      "earlier",
      "later",
    ]);
  });

  // T12
  it("does not change the input array", () => {
    const cards = [
      card("a", 3, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-01T00:00:00Z"),
    ];
    const before = [...cards];
    orderCardsForStudy(cards);
    expect(cards).toEqual(before);
  });

  // T12
  it("returns an empty list for no cards", () => {
    expect(orderCardsForStudy([])).toEqual([]);
  });

  it("keeps extra card fields", () => {
    const cards = [{ ...card("a", 1, "2026-01-01T00:00:00Z"), front: "Q" }];
    expect(orderCardsForStudy(cards)[0].front).toBe("Q");
  });
});
