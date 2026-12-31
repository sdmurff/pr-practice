// The tasks and the rules about them. Nothing here touches the page.
const DAY = 24 * 60 * 60 * 1000;
/** Midnight today, plus or minus some days. The synthetic tasks move with the calendar, so the page always has one of each kind. */
export const day = (n = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };

export const tasks = [
  { id: 1, title: "Write the welcome message", who: "Ana", due: null },
  { id: 2, title: "Fix the sign-up form", who: "Ben", due: day(0) },
  { id: 3, title: "Order the team shirts", who: "Cam", due: day(5) },
  { id: 4, title: "Plan the spring demo", who: "Dee", due: day(-2) },
];

export const isOverdue = (t) => t.due !== null && t.due < day();

/** What the task's label says. */
export function dueLabel(t) {
  if (t.due === null) return "";
  if (isOverdue(t)) return "Overdue";
  const n = Math.round((t.due - day()) / DAY);
  if (n === 0) return "Due today";
  return n === 1 ? "Due tomorrow" : `Due in ${n} days`;
}

/** The order the list shows them in: soonest due first, and no due date last. */
export const inOrder = (list) => [...list].sort((a, b) => (a.due ?? Infinity) - (b.due ?? Infinity) || a.id - b.id);
