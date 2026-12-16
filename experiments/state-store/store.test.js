import test from "node:test";
import assert from "node:assert/strict";
import { createStore } from "./store.js";

const memoryStorage = () => {
  const values = new Map();
  return { setItem: (key, value) => values.set(key, value), getItem: key => values.get(key) ?? null };
};

test("updates notify subscribers without leaking mutable state", () => {
  const store = createStore({ count: 0 }, memoryStorage());
  const observed = [];
  store.subscribe(state => observed.push(state.count));
  store.update(state => ({ count: state.count + 1 }));
  const copy = store.getState();
  copy.count = 999;
  assert.equal(store.getState().count, 1);
  assert.deepEqual(observed, [1]);
});

test("saved state round trips", () => {
  const storage = memoryStorage();
  const first = createStore({ checked: false }, storage);
  first.update(() => ({ checked: true }));
  first.save();
  const second = createStore({ checked: false }, storage);
  assert.equal(second.load(), true);
  assert.equal(second.getState().checked, true);
});

test("rejects malformed imports", () => {
  const store = createStore({}, memoryStorage());
  assert.throws(() => store.importJSON('{"version":2,"data":{}}'), /Unsupported/);
});
