import test from "node:test"; import assert from "node:assert/strict"; import { readdirSync, readFileSync } from "node:fs"; import { DatabaseSync } from "node:sqlite";
import { tasks, inOrder, dueLabel, isOverdue, day } from "./tasks.js";

test("the list keeps every task", () => assert.equal(inOrder(tasks).length, tasks.length));
test("the migrations run in order on an empty database", () => {
  const db = new DatabaseSync(":memory:");
  for (const f of readdirSync("migrations").sort()) db.exec(readFileSync("migrations/" + f, "utf8"));
  assert.equal(db.prepare("select count(*) n from tasks").get().n, 0);
});
test("a task due two days ago is overdue", () => assert.equal(dueLabel({ due: day(-2) }), "Overdue"));
test("a task due today says Due today, and is not overdue", () => { assert.equal(dueLabel({ due: day() }), "Due today"); assert.equal(isOverdue({ due: day() }), false); });
test("a task due yesterday is overdue", () => assert.equal(dueLabel({ due: day(-1) }), "Overdue"));
test("a task due in five days says so", () => assert.equal(dueLabel({ due: day(5) }), "Due in 5 days"));
test("no due date shows no label, and goes last", () => { assert.equal(dueLabel({ due: null }), ""); assert.equal(inOrder(tasks).at(-1).due, null); });
