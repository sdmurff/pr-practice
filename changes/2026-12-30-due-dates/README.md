# Each task can have a due date, and the list puts the most urgent first

**For:** everyone on the team. **Try it:** run `npm run dev`, open http://localhost:4600, and read the list from top to bottom.

1 screen · 2 parts changed · 1 table changed

## What changed
1. `+` A label on each task that has a due date: Overdue, Due tomorrow, or Due in 5 days.
2. `~` The order. The most urgent task is first, and tasks with no due date are last.

## Screen

| Today | After |
|---|---|
| ![The list today, in the order the tasks were added](list-today.png) | ![The list after, with due labels, most urgent first](list-after.png) |

## Flow: how the list decides what to show

```mermaid
flowchart LR
  subgraph Today
    direction TB
    A1[Get the tasks] --> A2[Put them in the order they were added] --> A3[Show the task and the person]
  end
  subgraph After
    direction TB
    B1[Get the tasks] --> B2["2 ~ Put the soonest due first"] --> B3{"1 + Is it past its due date?"}
    B3 -->|Yes| B4["+ Show Overdue in red"]
    B3 -->|No| B5["+ Show the days left"]
  end
```

## Schema

| | Today | After |
|---|---|---|
| **Tasks** (`tasks`) | the task, and who has it | `+` the day it is due (`due_on`), which can be empty |

- **Who can see or change it:** no change.
- **Tasks already there:** they stay as they are, with no due date.
- **Going back:** the old version of the app ignores the new column.

## Careful look
- `migrations/0002_due_date.sql` changes a table, so the mentor has to approve.

## Does not change
The tasks themselves, and who has each one.

## Not tested
Phones. A task due in a different time zone.
