import { CalendarDays, Sun } from "lucide-react";
import type { SegmentedOption } from "../../../components/segmented-control";
import type { DashboardTab } from "../types/dashboard";

export const DASHBOARD_TAB_OPTIONS: SegmentedOption<DashboardTab>[] = [
  { key: "today", label: "Hôm nay", icon: Sun },
  { key: "plan", label: "Kế hoạch", icon: CalendarDays },
];
