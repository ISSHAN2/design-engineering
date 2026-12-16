import type { Dish, Journal } from "./journal";

export type LegacyJournalEntry = { rating: number; remark: string };
export type LegacyState = {
  completed: Set<string>;
  journal: Record<string, LegacyJournalEntry>;
};

/**
 * Adapter for the original Palate HTML app's two localStorage keys.
 * Call with strings from localStorage; storage access itself belongs to the UI.
 */
export function readLegacyState(
  completedJSON: string | null,
  journalJSON: string | null,
  dishes: readonly Dish[]
): LegacyState {
  const valid = new Set(dishes.map((dish) => dish.id));
  const parse = (raw: string | null): unknown => {
    try { return JSON.parse(raw ?? "null"); }
    catch { return null; }
  };

  const completedRaw = parse(completedJSON);
  const completed = new Set<string>(
    Array.isArray(completedRaw)
      ? completedRaw.filter((id): id is string => typeof id === "string" && valid.has(id))
      : []
  );

  const journalRaw = parse(journalJSON);
  const journal: Record<string, LegacyJournalEntry> = {};
  if (journalRaw && typeof journalRaw === "object" && !Array.isArray(journalRaw)) {
    for (const dish of dishes) {
      const value = (journalRaw as Record<string, unknown>)[dish.id];
      if (!value || typeof value !== "object" || Array.isArray(value)) continue;
      const entry = value as Record<string, unknown>;
      const rating = typeof entry.rating === "number" && Number.isInteger(entry.rating)
        && entry.rating >= 1 && entry.rating <= 5 ? entry.rating : 0;
      const remark = typeof entry.remark === "string" ? entry.remark.slice(0, 4000) : "";
      if (rating || remark) journal[dish.id] = { rating, remark };
    }
  }
  return { completed, journal };
}

/** Convert the original remark field to the new domain's note field. */
export function toDomainJournal(legacy: LegacyState): Journal {
  const next: Record<string, { rating?: number; note?: string }> = {};
  for (const [id, entry] of Object.entries(legacy.journal)) {
    next[id] = {
      ...(entry.rating ? { rating: entry.rating } : {}),
      ...(entry.remark ? { note: entry.remark } : {}),
    };
  }
  return next;
}
