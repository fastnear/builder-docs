const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const {
  localizePageModel,
  localizeStructuredFamily,
  localizeStructuredOperation,
} = require("../../scripts/lib/fastnear-localization");
const pageModels = require("../../src/data/generatedFastnearPageModels.json");
const structuredGraph = require("../../src/data/generatedFastnearStructuredGraph.json");

const CYRILLIC = /[а-яё]/i;

function localizedModel(pageModelId) {
  const pageModel = pageModels.find((model) => model.pageModelId === pageModelId);
  assert.ok(pageModel, `missing page model ${pageModelId}`);
  return localizePageModel(pageModel, "ru");
}

function collectByKey(value, keys, found = []) {
  if (Array.isArray(value)) {
    value.forEach((entry) => collectByKey(entry, keys, found));
  } else if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      if (keys.has(key)) found.push(...[].concat(entry).filter((item) => typeof item === "string"));
      collectByKey(entry, keys, found);
    }
  }
  return found;
}

test("RU page models keep the JSON-RPC method and example params in English", () => {
  const status = localizedModel("rpc-status");
  assert.equal(status.interaction.requestMethod, "status");
  for (const example of status.request.examples) {
    assert.equal(example.request.body.method, "status");
  }

  const proof = localizedModel("rpc-light-client-proof");
  for (const example of proof.request.examples) {
    assert.equal(example.request.body.params.type, "transaction");
  }
});

test("RU page models keep schema identifiers in English", () => {
  const identifierKeys = new Set(["name", "required", "enum", "method", "requestMethod", "operationId"]);
  for (const pageModel of pageModels) {
    const localized = localizePageModel(pageModel, "ru");
    const leaked = collectByKey(localized, identifierKeys).filter((value) => CYRILLIC.test(value));
    assert.deepEqual(leaked, [], `${pageModel.pageModelId} translated identifiers`);
  }
});

test("RU field overrides still match fields whose names are English words", () => {
  const latestKey = localizedModel("kv-fastdata-v0-get-latest-key");
  const keyParameter = latestKey.request.parameters.path.find((field) => field.name === "key");
  assert.ok(keyParameter, "path parameter `key` lost its name");

  const historyByKey = localizedModel("kv-fastdata-v0-history-by-key");
  const keyField = historyByKey.interaction.fields.find((field) => field.name === "key");
  assert.equal(keyField.label, "Ключ");
});

test("RU prose is still translated", () => {
  const status = localizedModel("rpc-status");
  assert.match(status.info.summary, CYRILLIC);

  const family = structuredGraph.families.find((entry) => entry.id === "api-transactions");
  const localizedFamily = localizeStructuredFamily(family, "ru");
  assert.equal(localizedFamily.key, "transactions");

  // A structured operation's display `name` is prose; its identifiers are not.
  const rpcStatus = structuredGraph.operations.find((entry) => entry.pageModelId === "rpc-status");
  const localizedRpcStatus = localizeStructuredOperation(rpcStatus, "ru");
  assert.equal(localizedRpcStatus.operationId, "status");
  assert.match(localizedRpcStatus.summary, CYRILLIC);

  const apiStatus = structuredGraph.operations.find((entry) => entry.pageModelId === "fastnear-system-status");
  assert.equal(localizeStructuredOperation(apiStatus, "ru").name, "FastNEAR API - статус");
});

test("runtime and build-time translators share one prose-key list", () => {
  const readProseKeys = (relativePath) => {
    const source = fs.readFileSync(path.join(__dirname, "../..", relativePath), "utf8");
    const match = source.match(/const PROSE_KEYS = new Set\(\[([^\]]*)\]\)/);
    assert.ok(match, `${relativePath} has no PROSE_KEYS`);
    return match[1].replace(/["'\s]/g, "");
  };

  const buildTime = readProseKeys("scripts/lib/fastnear-localization.js");
  assert.equal(readProseKeys("src/utils/fastnearLocalization.js"), buildTime);
  assert.equal(readProseKeys("scripts/generate-page-model-search-content.js"), buildTime);
});
