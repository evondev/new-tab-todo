import type { TaskScope } from "../../todo/types/task";

export type TodaySource = "task" | "reminder";

export type TodayWhenTone = "overdue" | "today" | "upcoming";

export type TodayGroupKey = "overdue" | "today" | "undated" | "upcoming";

export interface TodayItem {
  key: string;
  source: TodaySource;
  sourceId: string;
  title: string;
  meta: string; // dòng phụ: cột của task, hoặc chu kỳ của nhắc
  personLabel: string | null; // chỉ nhắc lặp lại có
  isDone: boolean;
  isImportant: boolean;
  scope: TaskScope;
  whenLabel: string | null;
  whenTone: TodayWhenTone;
  sortValue: string; // "YYYY-MM-DD HH:mm" để xếp trong nhóm
}

export interface TodayGroupStyle {
  headingClass: string;
  dotClass: string | null; // null = không có chấm
  isDotPulsing: boolean;
  rowClass: string;
}

export interface TodayGroup {
  key: TodayGroupKey;
  label: string;
  items: TodayItem[];
}
