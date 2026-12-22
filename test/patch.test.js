import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parse } from "yaml";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const pkg = JSON.parse(read("package.json"));
const rows = parse(read("cordis.patch.yml")).flatMap((entry) => entry.insert);
const { config } = rows[0];

test("the package is an installable dsh bundle without scripts that run on install", () => {
  assert.equal(pkg.dsh.bundle.patch, "./cordis.patch.yml");
  assert.ok(pkg.files.includes("cordis.patch.yml"));
  for (const hook of ["preinstall", "install", "postinstall", "prepare"]) assert.equal(pkg.scripts[hook], undefined);
});

test("it adds one provider row and nothing else", () => {
  assert.equal(rows.length, 1);
  assert.equal(rows[0].name, "@deepseek-ai/dsh-llm-pi-ai/provider");
  assert.equal(config.provider, "nodehelix");
  assert.equal(config.api, "openai-completions");
  assert.equal(config.baseURL, "https://nodehelix.io/api/v1");
});

test("the key is only named, never included", () => {
  assert.equal(config.apiKeyEnv, "NODEHELIX_API_KEY");
  assert.doesNotMatch(read("cordis.patch.yml"), /nh_sk_/);
});

test("every model is complete, unique and listed in the README", () => {
  const ids = config.models.map((model) => model.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const model of config.models) {
    assert.ok(model.name && model.contextWindow > 0);
    assert.equal(model.maxTokens, 32768);
    assert.ok(model.input.includes("text"));
    const line = `| \`${model.id}\` | ${model.contextWindow.toLocaleString("en-US")} | ${model.input.includes("image") ? "yes " : ""}|`;
    assert.ok(read("README.md").includes(line), line);
  }
});
