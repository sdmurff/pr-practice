import { tasks, inOrder, dueLabel, isOverdue } from "./tasks.js";

const list = document.querySelector("#tasks");
for (const t of inOrder(tasks)) {
  const li = document.createElement("li");
  for (const [name, text] of [["title", t.title], ["who", t.who]]) {
    const s = document.createElement("span"); s.className = name; s.textContent = text; li.append(s);
  }
  const label = dueLabel(t);
  if (label) {
    const s = document.createElement("span"); s.className = isOverdue(t) ? "due late" : "due"; s.textContent = label; li.append(s);
  }
  list.append(li);
}
