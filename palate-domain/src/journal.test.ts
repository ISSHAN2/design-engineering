import { describe, expect, it } from "vitest";
import { filterDishes, makeBackup, parseBackup, progress, updateRating, type Dish } from "./journal";

const dishes: Dish[] = [
  { id: "a", name: "Masor Tenga", region: "Indian", diet: "N", flavor: "sour" },
  { id: "b", name: "Scallion pancakes", region: "Chinese", diet: "V", flavor: "savory" },
];
const tasted = new Set(["a", "missing"]);

describe("Palate journal", () => {
  it("counts only known dishes", () => {
    expect(progress(dishes, tasted)).toEqual({ tasted: 1, total: 2, percentage: 50 });
  });
  it("handles an empty catalog", () => {
    expect(progress([], tasted).percentage).toBe(0);
  });
  it("searches without case sensitivity", () => {
    expect(filterDishes(dishes, tasted, {}, { query: "SCALLION" }).map((d) => d.id)).toEqual(["b"]);
  });
  it("distinguishes rated from tasted-but-unrated", () => {
    expect(filterDishes(dishes, tasted, {}, { status: "unrated" }).map((d) => d.id)).toEqual(["a"]);
    expect(filterDishes(dishes, tasted, { a: { rating: 4 } }, { status: "rated" }).map((d) => d.id)).toEqual(["a"]);
  });
  it("does not mutate the previous journal", () => {
    const old = { a: { note: "Try again" } };
    const next = updateRating(old, "a", 5);
    expect(old.a).toEqual({ note: "Try again" });
    expect(next.a).toEqual({ note: "Try again", rating: 5 });
  });
  it("rejects invalid ratings", () => {
    expect(() => updateRating({}, "a", 6)).toThrow(RangeError);
  });
  it("round trips a clean backup", () => {
    const backup = makeBackup(dishes, tasted, { a: { rating: 4 } });
    expect(parseBackup(backup, dishes)).toEqual(backup);
    expect(backup.completed).toEqual(["a"]);
  });
  it("rejects unknown IDs and maliciously oversized notes", () => {
    expect(() => parseBackup({ app: "palate", version: 3, completed: ["x"], journal: {} }, dishes)).toThrow();
    expect(() => parseBackup({ app: "palate", version: 3, completed: ["a"], journal: { a: { note: "x".repeat(2001) } } }, dishes)).toThrow();
  });
});
