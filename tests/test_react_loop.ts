import { loopOfType } from "../packages/grapys-react/src/utils/loop";

import test from "node:test";
import assert from "node:assert";

test("a new loop type stores the value that the loop box shows", () => {
  assert.deepStrictEqual(loopOfType("count", { loopType: "none" }), { loopType: "count", count: 1 });
  assert.deepStrictEqual(loopOfType("while", { loopType: "none" }), { loopType: "while", while: true });
});

test("a value that is already there is kept", () => {
  assert.deepStrictEqual(loopOfType("count", { loopType: "count", count: 5 }), { loopType: "count", count: 5 });
  assert.deepStrictEqual(loopOfType("while", { loopType: "while", while: ":llm.text" }), { loopType: "while", while: ":llm.text" });
});

test("values of another loop type are dropped", () => {
  assert.deepStrictEqual(loopOfType("none", { loopType: "count", count: 5 }), { loopType: "none" });
  assert.deepStrictEqual(loopOfType("count", { loopType: "while", while: ":llm.text" }), { loopType: "count", count: 1 });
});
