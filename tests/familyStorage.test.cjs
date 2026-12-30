const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const ts = require("typescript");

// Execute the repository's TypeScript using the existing compiler, without extra dependencies.
require.extensions[".ts"] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    fileName: filename,
  });
  module._compile(outputText, filename);
};
const {
  STORAGE_KEY,
  createInitialFamily,
  loadFamily,
  saveFamily,
} = require("../src/infrastructure/familyStorage.ts");
const storage = () => {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
};

test("first access creates the demonstration and reload restores all family data", () => {
  const local = storage();
  const first = loadFamily(local);
  assert.equal(first.writable, true);
  const state = first.state;
  state.name = "Responsável de teste";
  state.notifications = false;
  const second = structuredClone(state.children[0]);
  second.id = "second-child";
  second.name = "Criança de teste";
  second.photo = "data:image/png;base64,example";
  second.entries["6-penta-rotina"] = {
    date: "2026-12-01",
    place: "UBS",
    professional: "Equipe",
    notes: "Registro",
    proof: "data:image/png;base64,proof",
  };
  second.reminders[0].done = true;
  second.reminders[0].snooze = "2026-12-02";
  state.children.push(second);
  state.active = second.id;
  assert.equal(saveFamily(local, state), "");
  const reloaded = loadFamily(local);
  assert.deepEqual(reloaded.state, state);
  assert.equal(reloaded.error, "");
});

test("deleted profiles remain deleted after reload", () => {
  const local = storage();
  const state = createInitialFamily();
  state.children = [
    {
      ...state.children[0],
      id: "remaining",
      entries: {},
      readings: [],
      visits: [],
      reminders: [],
      memories: [],
      sleep: [],
    },
  ];
  state.active = "remaining";
  saveFamily(local, state);
  assert.deepEqual(loadFamily(local).state, state);
});

test("missing active profile falls back to an existing child", () => {
  const local = storage();
  const state = createInitialFamily();
  state.active = "removed";
  saveFamily(local, state);
  assert.equal(loadFamily(local).state.active, state.children[0].id);
});

test("invalid JSON, unsupported versions and malformed nested records are preserved", () => {
  const local = storage();
  const state = createInitialFamily();
  for (const raw of [
    "{broken",
    JSON.stringify({ version: 99, ...state }),
    JSON.stringify({ version: 1, ...state, children: [] }),
    JSON.stringify({
      version: 1,
      ...state,
      children: [{ ...state.children[0], readings: [{ date: "invalid" }] }],
    }),
  ]) {
    local.setItem(STORAGE_KEY, raw);
    const loaded = loadFamily(local);
    assert.equal(loaded.writable, false);
    assert.ok(loaded.error);
    assert.ok(loaded.state.children.length);
    assert.equal(local.getItem(STORAGE_KEY), raw);
  }
});

test("blocked reads produce a visible error state instead of throwing", () => {
  const loaded = loadFamily({
    getItem() {
      throw new Error("blocked");
    },
    setItem() {},
  });
  assert.equal(loaded.writable, false);
  assert.ok(loaded.error);
});

test("quota failures retain the previous snapshot and allow a later retry", () => {
  const local = storage();
  const state = createInitialFamily();
  saveFamily(local, state);
  const before = local.getItem(STORAGE_KEY);
  state.name = "Changed";
  const failing = {
    getItem: local.getItem,
    setItem() {
      throw new DOMException("Full", "QuotaExceededError");
    },
  };
  assert.ok(saveFamily(failing, state));
  assert.equal(local.getItem(STORAGE_KEY), before);
  assert.equal(saveFamily(local, state), "");
  assert.equal(loadFamily(local).state.name, "Changed");
});
