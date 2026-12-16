/**
 * Palate journal domain logic.
 *
 * Pure functions: no DOM, no storage and no framework dependency.
 * These are intended to be reused by the original HTML application
 * after its embedded dataset and UI are separated.
 */

export type Dish = Readonly<{
  id: string;
  name: string;
  region: string;
  diet: "V" | "N" | "E" | string;
  flavor?: string;
}>;

export type Entry = Readonly<{
  tastedAt?: string;
  rating?: number;
  note?: string;
}>;

export type Journal = Readonly<Record<string, Entry>>;
export type Filter = Readonly<{
  query?: string;
  region?: string;
  diet?: string;
  flavor?: string;
  status?: "all" | "untasted" | "tasted" | "unrated" | "rated";
}>;

const normalized = (value: string) =>
  value.normalize("NFKD").toLocaleLowerCase().trim();

export function filterDishes(
  dishes: readonly Dish[],
  tastedIds: ReadonlySet<string>,
  journal: Journal,
  filter: Filter = {}
): Dish[] {
  const q = normalized(filter.query ?? "");
  return dishes.filter((dish) => {
    const tasted = tastedIds.has(dish.id);
    const entry = journal[dish.id];
    const rated = tasted && entry?.rating !== undefined;
    if (q && !normalized([dish.name, dish.region, dish.flavor ?? ""].join(" ")).includes(q)) return false;
    if (filter.region && dish.region !== filter.region) return false;
    if (filter.diet && dish.diet !== filter.diet) return false;
    if (filter.flavor && dish.flavor !== filter.flavor) return false;
    switch (filter.status) {
      case "tasted": return tasted;
      case "untasted": return !tasted;
      case "rated": return rated;
      case "unrated": return tasted && !rated;
      default: return true;
    }
  });
}

export function progress(dishes: readonly Dish[], tastedIds: ReadonlySet<string>) {
  const ids = new Set(dishes.map((dish) => dish.id));
  const tasted = [...tastedIds].filter((id) => ids.has(id)).length;
  return {
    tasted,
    total: ids.size,
    percentage: ids.size === 0 ? 0 : Math.round((tasted / ids.size) * 100),
  };
}

export function updateRating(
  journal: Journal,
  dishId: string,
  rating: number | null
): Journal {
  if (rating !== null && (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
    throw new RangeError("Rating must be an integer between 1 and 5");
  }
  const previous = journal[dishId] ?? {};
  const next = { ...previous };
  if (rating === null) delete next.rating;
  else next.rating = rating;
  return { ...journal, [dishId]: next };
}

export type Backup = {
  app: "palate";
  version: 3;
  completed: string[];
  journal: Record<string, Entry>;
};

export function makeBackup(
  dishes: readonly Dish[],
  tastedIds: ReadonlySet<string>,
  journal: Journal
): Backup {
  const valid = new Set(dishes.map((dish) => dish.id));
  const completed = [...tastedIds].filter((id) => valid.has(id)).sort();
  const clean: Record<string, Entry> = {};
  for (const id of completed) {
    const entry = journal[id];
    if (!entry) continue;
    clean[id] = {
      ...(entry.tastedAt ? { tastedAt: entry.tastedAt } : {}),
      ...(entry.rating !== undefined ? { rating: entry.rating } : {}),
      ...(entry.note ? { note: entry.note } : {}),
    };
  }
  return { app: "palate", version: 3, completed, journal: clean };
}

/** Parse untrusted imported JSON. Never overwrite persisted state before this succeeds. */
export function parseBackup(input: unknown, dishes: readonly Dish[]): Backup {
  if (!input || typeof input !== "object") throw new Error("Invalid backup");
  const raw = input as Record<string, unknown>;
  if (raw.app !== "palate" || raw.version !== 3 || !Array.isArray(raw.completed)) {
    throw new Error("Unsupported backup format");
  }
  const valid = new Set(dishes.map((dish) => dish.id));
  if (!raw.completed.every((id) => typeof id === "string" && valid.has(id))) {
    throw new Error("Backup references unknown dishes");
  }
  if (!raw.journal || typeof raw.journal !== "object" || Array.isArray(raw.journal)) {
    throw new Error("Invalid journal");
  }
  const journal: Record<string, Entry> = {};
  for (const [id, value] of Object.entries(raw.journal)) {
    if (!valid.has(id) || !value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error("Invalid journal entry");
    }
    const e = value as Record<string, unknown>;
    if (e.rating !== undefined && (!Number.isInteger(e.rating) || (e.rating as number) < 1 || (e.rating as number) > 5)) {
      throw new Error("Invalid rating");
    }
    if (e.note !== undefined && (typeof e.note !== "string" || e.note.length > 2000)) {
      throw new Error("Invalid note");
    }
    if (e.tastedAt !== undefined && (typeof e.tastedAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(e.tastedAt))) {
      throw new Error("Invalid date");
    }
    journal[id] = e as Entry;
  }
  return { app: "palate", version: 3, completed: [...new Set(raw.completed as string[])], journal };
}
