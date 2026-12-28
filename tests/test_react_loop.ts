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

test("a count of zero is kept", () => {
  assert.deepStrictEqual(loopOfType("count", { loopType: "count", count: 0 }), { loopType: "count", count: 0 });
});

test("no loop can be chosen", () => {
  assert.deepStrictEqual(loopOfType("none", { loopType: "count", count: 5 }), { loopType: "none", count: 5 });
});

test("the value of another loop type survives a switch and back", () => {
  const count = { loopType: "count", count: 5 } as const;
  assert.strictEqual(loopOfType("count", loopOfType("none", count)).count, 5);
  assert.strictEqual(loopOfType("count", loopOfType("while", count)).count, 5);
  const whileLoop = { loopType: "while", while: ":llm.text" } as const;
  assert.strictEqual(loopOfType("while", loopOfType("none", whileLoop)).while, ":llm.text");
  assert.strictEqual(loopOfType("while", loopOfType("count", whileLoop)).while, ":llm.text");
});
