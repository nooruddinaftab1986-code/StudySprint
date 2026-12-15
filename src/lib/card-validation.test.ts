import { describe, expect, it } from "vitest";
import { validateCard } from "./card-validation";

const chars = (n: number) => "a".repeat(n);

describe("validateCard", () => {
  // T5 (mandatory)
  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard({ front: "", back: "Answer" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  // T6 (mandatory)
  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "Question", back: chars(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  // T13
  it("rejects an empty back with 'Back is required'", () => {
    expect(validateCard({ front: "Question", back: "" })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  // T14
  it.each(["   ", "\t\n "])(
    "rejects a whitespace-only front (%j) as required",
    (front) => {
      expect(validateCard({ front, back: "Answer" })).toEqual({
        ok: false,
        errors: { front: "Front is required" },
      });
    },
  );

  // AC8 (back side)
  it("rejects a whitespace-only back as required", () => {
    expect(validateCard({ front: "Question", back: " \t " })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  // T15
  it("accepts a 200-character front and back", () => {
    expect(validateCard({ front: chars(200), back: chars(200) })).toEqual({
      ok: true,
      value: { front: chars(200), back: chars(200) },
    });
  });

  // T16
  it("rejects a 201-character front", () => {
    expect(validateCard({ front: chars(201), back: "Answer" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  // T17
  it("trims values and measures length after trimming", () => {
    expect(
      validateCard({ front: `  ${chars(200)}  `, back: "  Mitochondria \n" }),
    ).toEqual({
      ok: true,
      value: { front: chars(200), back: "Mitochondria" },
    });
  });

  it("returns errors for both fields at once", () => {
    expect(validateCard({ front: " ", back: chars(201) })).toEqual({
      ok: false,
      errors: {
        front: "Front is required",
        back: "Back must be 200 characters or fewer",
      },
    });
  });
});
