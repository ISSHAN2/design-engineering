export const STORAGE_KEY = "interaction-lab:v1";

export function createStore(initialState, storage = globalThis.localStorage) {
  let state = structuredClone(initialState);
  const subscribers = new Set();
  const notify = () => subscribers.forEach(listener => listener(getState()));
  const getState = () => structuredClone(state);

  return {
    getState,
    subscribe(listener) {
      subscribers.add(listener);
      return () => subscribers.delete(listener);
    },
    update(updater) {
      const next = updater(getState());
      if (next === undefined) throw new TypeError("Updater must return state");
      state = structuredClone(next);
      notify();
    },
    save(key = STORAGE_KEY) {
      storage.setItem(key, JSON.stringify({ version: 1, data: state }));
    },
    load(key = STORAGE_KEY) {
      const raw = storage.getItem(key);
      if (!raw) return false;
      const payload = JSON.parse(raw);
      if (payload?.version !== 1 || typeof payload.data !== "object" || payload.data === null) {
        throw new Error("Unsupported or invalid saved state");
      }
      state = structuredClone(payload.data);
      notify();
      return true;
    },
    exportJSON() {
      return JSON.stringify({ version: 1, data: state }, null, 2);
    },
    importJSON(raw) {
      const payload = JSON.parse(raw);
      if (payload?.version !== 1 || typeof payload.data !== "object" || payload.data === null) {
        throw new Error("Unsupported or invalid import");
      }
      state = structuredClone(payload.data);
      notify();
    }
  };
}
