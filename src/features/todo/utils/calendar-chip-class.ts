import { daysFromToday } from "../../../utils/date";
import { STATUS_CHIP_CLASS } from "../constants/kanban-columns";
import type { Task } from "../types/task";

const OVERDUE_CHIP_CLASS =
  "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300";

const IMPORTANT_CHIP_CLASS =
  "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300";

// Chưa xong mà quá hạn thì hổ phách, quan trọng thì đỏ; còn lại theo màu cột.
export function getCalendarChipClass(task: Task): string {
  const isOpen = task.status !== "done";

  if (isOpen && task.dueDate && daysFromToday(task.dueDate) < 0) return OVERDUE_CHIP_CLASS;
  if (isOpen && task.important) return IMPORTANT_CHIP_CLASS;

  return STATUS_CHIP_CLASS[task.status];
}
