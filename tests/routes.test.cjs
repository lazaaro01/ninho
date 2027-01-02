const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    fileName: filename,
  });
  module._compile(outputText, filename);
};
const { sitePaths, resolveRoute } = require("../src/routing/routes.ts");

test("landing and application have separate routes, including trailing slashes", () => {
  assert.equal(resolveRoute("/"), "landing");
  assert.equal(resolveRoute("/app"), "app");
  assert.equal(resolveRoute("/app/"), "app");
  assert.equal(resolveRoute("/application"), "not-found");
  assert.equal(resolveRoute("/unknown"), "not-found");
});

test("links and route matching respect Vite base paths", () => {
  assert.deepEqual(sitePaths(), { home: "/", app: "/app", privacy: "/privacidade" });
  assert.deepEqual(sitePaths("/ninho/"), {
    home: "/ninho/",
    app: "/ninho/app",
    privacy: "/ninho/privacidade",
  });
  assert.deepEqual(sitePaths("/ninho"), {
    home: "/ninho/",
    app: "/ninho/app",
    privacy: "/ninho/privacidade",
  });
  assert.equal(resolveRoute("/ninho", "/ninho/"), "landing");
  assert.equal(resolveRoute("/ninho/", "/ninho/"), "landing");
  assert.equal(resolveRoute("/ninho/app", "/ninho/"), "app");
  assert.equal(resolveRoute("/ninho/app/", "/ninho/"), "app");
  assert.equal(resolveRoute("/app", "/ninho/"), "not-found");
});

test("privacy policy supports direct access, trailing slashes and base paths", () => {
  assert.equal(resolveRoute("/privacidade"), "privacy");
  assert.equal(resolveRoute("/privacidade/"), "privacy");
  assert.equal(resolveRoute("/ninho/privacidade", "/ninho/"), "privacy");
  assert.equal(resolveRoute("/ninho/privacidade/", "/ninho/"), "privacy");
  assert.equal(resolveRoute("/privacidade", "/ninho/"), "not-found");
  assert.equal(resolveRoute("/privacidade/unknown"), "not-found");
});
