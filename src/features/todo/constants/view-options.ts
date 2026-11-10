import { CalendarDays, LayoutList } from "lucide-react";
import type { SegmentedOption } from "../../../components/segmented-control";
import type { TaskView } from "../types/task";

export const TASK_VIEW_OPTIONS: SegmentedOption<TaskView>[] = [
  { key: "board", label: "Board", icon: LayoutList },
  { key: "calendar", label: "Lịch", icon: CalendarDays },
];
