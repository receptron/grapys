import test from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";

const LAST_VERSION_READING_NDARRAY_CACHE = "0.2.79";

test("web-llm stays at the version that can load TinySwallow", () => {
  const { dependencies } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

  assert.strictEqual(
    dependencies["@mlc-ai/web-llm"],
    LAST_VERSION_READING_NDARRAY_CACHE,
    "Later versions read tensor-cache.json, which the TinySwallow model does not provide. Open the TinySwallow chat before changing this.",
  );
});
