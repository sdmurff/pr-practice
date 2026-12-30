// The tasks and the rules about them. Nothing here touches the page.
export const tasks = [
  { id: 1, title: "Write the welcome message", who: "Ana" },
  { id: 2, title: "Fix the sign-up form", who: "Ben" },
  { id: 3, title: "Order the team shirts", who: "Cam" },
  { id: 4, title: "Plan the spring demo", who: "Dee" },
];

/** The order the list shows them in. */
export const inOrder = (list) => [...list].sort((a, b) => a.id - b.id);
