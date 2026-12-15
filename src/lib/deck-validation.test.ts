import { describe, expect, it } from "vitest";
import { validateDeckName } from "./deck-validation";

describe("validateDeckName", () => {
  // T18
  it.each(["", "   ", "\t\n "])(
    "rejects an empty or whitespace-only name (%j)",
    (input) => {
      expect(validateDeckName(input)).toEqual({
        ok: false,
        error: "Deck name is required",
      });
    },
  );

  // T19
  it("accepts a name of exactly 80 characters", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  // T20
  it("rejects a name of 81 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });

  // T21
  it("returns the name trimmed", () => {
    expect(validateDeckName("  Biology  ")).toEqual({
      ok: true,
      value: "Biology",
    });
  });

  it("measures length after trimming", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(`  ${name}  `)).toEqual({ ok: true, value: name });
  });
});
