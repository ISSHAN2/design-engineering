import { describe, expect, it } from "vitest";
import { readLegacyState, toDomainJournal } from "./legacy";
import type { Dish } from "./journal";

const dishes: Dish[] = [{ id: "a", name: "Masor Tenga", region: "Indian", diet: "N" }];

describe("legacy HTML app migration", () => {
  it("reads the original two-key storage format", () => {
    const state = readLegacyState('["a","unknown"]', '{"a":{"rating":5,"remark":"Bright and sour"}}', dishes);
    expect([...state.completed]).toEqual(["a"]);
    expect(toDomainJournal(state)).toEqual({ a: { rating: 5, note: "Bright and sour" } });
  });
  it("recovers safely from corrupted browser data", () => {
    expect(readLegacyState("{", "not-json", dishes)).toEqual({ completed: new Set(), journal: {} });
  });
  it("rejects out-of-range ratings and unknown entries", () => {
    const state = readLegacyState('["a"]', '{"a":{"rating":9,"remark":"ok"},"x":{"rating":5}}', dishes);
    expect(state.journal).toEqual({ a: { rating: 0, remark: "ok" } });
  });
});
