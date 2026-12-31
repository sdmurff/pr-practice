-- When the task is due. Empty means no due date, so tasks that already exist are fine as they are.
alter table tasks add column due_on date;
