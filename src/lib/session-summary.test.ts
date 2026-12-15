import { describe, expect, it } from "vitest";
import { summarizeSession } from "./session-summary";

describe("summarizeSession", () => {
  // T23
  it("counts correct and wrong answers", () => {
    expect(summarizeSession([true, false, true, true, false])).toEqual({
      correct: 3,
      wrong: 2,
      total: 5,
    });
  });

  it("counts an all-correct session", () => {
    expect(summarizeSession([true, true])).toEqual({
      correct: 2,
      wrong: 0,
      total: 2,
    });
  });

  // T24
  it("returns zeros for no answers", () => {
    expect(summarizeSession([])).toEqual({ correct: 0, wrong: 0, total: 0 });
  });
});
