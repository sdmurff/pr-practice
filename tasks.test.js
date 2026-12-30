import test from "node:test"; import assert from "node:assert/strict"; import { readdirSync, readFileSync } from "node:fs"; import { DatabaseSync } from "node:sqlite";
import { tasks, inOrder } from "./tasks.js";

test("the list keeps every task", () => assert.equal(inOrder(tasks).length, tasks.length));
test("the migrations run in order on an empty database", () => {
  const db = new DatabaseSync(":memory:");
  for (const f of readdirSync("migrations").sort()) db.exec(readFileSync("migrations/" + f, "utf8"));
  assert.equal(db.prepare("select count(*) n from tasks").get().n, 0);
});
