import { describe, expect, it } from "vitest";
import { isValidBox, nextBox } from "./leitner";

describe("nextBox", () => {
  // T1 (mandatory)
  it("moves a card in Box 2 answered correctly to Box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  // T2 (mandatory)
  it("keeps a card in Box 5 answered correctly in Box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  // T3 (mandatory)
  it("sends a card in Box 4 answered wrong to Box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  // T7
  it("moves a card in Box 1 answered correctly to Box 2", () => {
    expect(nextBox(1, true)).toBe(2);
  });

  // T8
  it("keeps a card in Box 1 answered wrong in Box 1", () => {
    expect(nextBox(1, false)).toBe(1);
  });

  // T9
  it("sends a card in Box 5 answered wrong to Box 1", () => {
    expect(nextBox(5, false)).toBe(1);
  });
});

describe("isValidBox", () => {
  it.each([1, 2, 3, 4, 5])("accepts Box %i", (box) => {
    expect(isValidBox(box)).toBe(true);
  });

  it.each([0, 6, -1, 2.5, Number.NaN, "3", null, undefined])(
    "rejects %j",
    (box) => {
      expect(isValidBox(box)).toBe(false);
    },
  );
});
