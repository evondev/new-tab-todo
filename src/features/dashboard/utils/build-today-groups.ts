import { daysFromToday, getTodayIso } from "../../../utils/date";
import { getPersonOption } from "../../reminders/constants/reminder-options";
import type { Reminder } from "../../reminders/types/reminder";
import { getCadenceLabel } from "../../reminders/utils/recurrence";
import { KANBAN_COLUMNS } from "../../todo/constants/kanban-columns";
import type { Task } from "../../todo/types/task";
import { TODAY_GROUP_LABELS } from "../constants/today-styles";
import type { TodayGroup, TodayGroupKey, TodayItem } from "../types/today";
import { formatOverdueLabel, formatShortDate } from "./format-today-when";

// Task thường (không quan trọng) chỉ hiện ở "Sắp tới" khi còn tối đa 2 ngày.
const UPCOMING_WINDOW_DAYS = 2;

const GROUP_ORDER: TodayGroupKey[] = ["overdue", "today", "undated", "upcoming"];

interface PlacedItem {
  group: TodayGroupKey;
  item: TodayItem;
}

function getStatusLabel(task: Task): string {
  return KANBAN_COLUMNS.find((column) => column.key === task.status)?.label ?? "";
}

function placeTask(task: Task): PlacedItem | null {
  if (task.status === "done") return null;

  const base: TodayItem = {
    key: `task-${task.id}`,
    source: "task",
    sourceId: task.id,
    title: task.title,
    meta: getStatusLabel(task),
    personLabel: null,
    isDone: false,
    isImportant: task.important,
    scope: task.scope,
    whenLabel: null,
    whenTone: "upcoming",
    sortValue: `${task.dueDate ?? "9999-12-31"} ${task.dueTime ?? "99:99"}`,
  };

  if (!task.dueDate) {
    return task.important ? { group: "undated", item: base } : null;
  }

  const diff = daysFromToday(task.dueDate);

  if (diff < 0) {
    return { group: "overdue", item: { ...base, whenLabel: formatOverdueLabel(diff), whenTone: "overdue" } };
  }

  if (diff === 0) {
    return { group: "today", item: { ...base, whenLabel: task.dueTime ?? "Hôm nay", whenTone: "today" } };
  }

  const isSoon = diff <= UPCOMING_WINDOW_DAYS && task.status !== "backlog";
  if (!task.important && !isSoon) return null;

  return { group: "upcoming", item: { ...base, whenLabel: formatShortDate(task.dueDate, task.dueTime) } };
}

function placeReminder(reminder: Reminder, todayIso: string): PlacedItem | null {
  const isDoneToday = reminder.lastCompletedDate === todayIso;
  const diff = daysFromToday(reminder.nextDueDate);

  // Đã tick hôm nay thì vẫn giữ trong "Hôm nay" (gạch ngang) để bỏ tick được.
  if (!isDoneToday && diff > 0) return null;

  const base: TodayItem = {
    key: `reminder-${reminder.id}`,
    source: "reminder",
    sourceId: reminder.id,
    title: reminder.title,
    meta: `Nhắc ${getCadenceLabel(reminder.interval, reminder.unit).toLowerCase()}`,
    personLabel: getPersonOption(reminder.person).label,
    isDone: isDoneToday,
    isImportant: false,
    scope: null,
    whenLabel: "Hôm nay",
    whenTone: "today",
    sortValue: `${reminder.nextDueDate} 99:99`,
  };

  if (!isDoneToday && diff < 0) {
    return { group: "overdue", item: { ...base, whenLabel: formatOverdueLabel(diff), whenTone: "overdue" } };
  }

  return { group: "today", item: base };
}

// Gộp task + nhắc lặp lại thành 4 nhóm cho widget Hôm nay; nhóm rỗng bị bỏ.
export function buildTodayGroups(tasks: Task[], reminders: Reminder[]): TodayGroup[] {
  const todayIso = getTodayIso();
  const placed = [
    ...tasks.map(placeTask),
    ...reminders.map((reminder) => placeReminder(reminder, todayIso)),
  ].filter((entry): entry is PlacedItem => entry !== null);

  return GROUP_ORDER.map((groupKey) => ({
    key: groupKey,
    label: TODAY_GROUP_LABELS[groupKey],
    items: placed
      .filter((entry) => entry.group === groupKey)
      .map((entry) => entry.item)
      .sort((first, second) => first.sortValue.localeCompare(second.sortValue)),
  })).filter((group) => group.items.length > 0);
}

// Số việc chưa xong trong Quá hạn + Hôm nay, hiện ở góc widget.
export function countRemaining(groups: TodayGroup[]): number {
  return groups
    .filter((group) => group.key === "overdue" || group.key === "today")
    .reduce((sum, group) => sum + group.items.filter((item) => !item.isDone).length, 0);
}
