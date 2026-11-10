export type ReminderUnit = "day" | "week" | "month";

export type ReminderPerson = "me" | "wife" | "child";

// Bộ lọc widget: một người hoặc cả nhà.
export type ReminderPersonFilter = ReminderPerson | "all";

export interface Reminder {
  id: string;
  title: string;
  person: ReminderPerson;
  interval: number; // lặp mỗi `interval` `unit`
  unit: ReminderUnit;
  nextDueDate: string; // ISO "YYYY-MM-DD" — lần tới cần làm
  lastCompletedDate: string | null;
  previousDueDate: string | null; // ngày trước khi tick, để bỏ tick khôi phục đúng
  createdAt: string;
}
