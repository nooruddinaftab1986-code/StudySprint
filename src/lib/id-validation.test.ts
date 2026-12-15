import { describe, expect, it } from "vitest";
import { isValidId } from "./id-validation";

// T22
describe("isValidId", () => {
  it.each([
    "21bdfbf5-8096-400e-9242-ca29c945f13c",
    "21BDFBF5-8096-400E-9242-CA29C945F13C",
  ])("accepts a well-formed UUID (%s)", (id) => {
    expect(isValidId(id)).toBe(true);
  });

  it.each([
    "",
    "abc",
    "not-a-real-id",
    " 21bdfbf5-8096-400e-9242-ca29c945f13c ",
    "21bdfbf5-8096-400e-9242-ca29c945f13",
    "21bdfbf5x8096-400e-9242-ca29c945f13c",
  ])("rejects a malformed id (%j)", (id) => {
    expect(isValidId(id)).toBe(false);
  });
});
