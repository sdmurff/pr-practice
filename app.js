import { tasks, inOrder } from "./tasks.js";

const list = document.querySelector("#tasks");
for (const t of inOrder(tasks)) {
  const li = document.createElement("li");
  for (const [name, text] of [["title", t.title], ["who", t.who]]) {
    const s = document.createElement("span"); s.className = name; s.textContent = text; li.append(s);
  }
  list.append(li);
}
