import type { TodayGroupKey, TodayGroupStyle, TodayWhenTone } from "../types/today";

export const TODAY_GROUP_LABELS: Record<TodayGroupKey, string> = {
  overdue: "Quá hạn",
  today: "Hôm nay",
  undated: "Quan trọng, chưa có ngày",
  upcoming: "Sắp tới",
};

// Mức chú ý theo nhóm: quá hạn hổ phách + chấm nhấp nháy + nền dòng nhạt;
// hôm nay chấm màu nhấn nhấp nháy; hai nhóm còn lại xám, không chấm.
export const TODAY_GROUP_STYLES: Record<TodayGroupKey, TodayGroupStyle> = {
  overdue: {
    headingClass: "text-amber-700 dark:text-amber-400",
    dotClass: "bg-amber-500",
    isDotPulsing: true,
    rowClass: "bg-amber-500/8 hover:bg-amber-500/14",
  },
  today: {
    headingClass: "text-foreground",
    dotClass: "bg-brand",
    isDotPulsing: true,
    rowClass: "",
  },
  undated: { headingClass: "text-muted", dotClass: null, isDotPulsing: false, rowClass: "" },
  upcoming: { headingClass: "text-muted", dotClass: null, isDotPulsing: false, rowClass: "" },
};

// Quá hạn hổ phách (cần chú ý), hôm nay đậm không màu, còn xa thì mờ.
export const TODAY_WHEN_CLASS: Record<TodayWhenTone, string> = {
  overdue: "font-medium text-amber-700 dark:text-amber-400",
  today: "font-medium text-foreground",
  upcoming: "text-muted",
};

export const IMPORTANT_BADGE_CLASS =
  "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400";

export const SCOPE_BADGE_CLASS =
  "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300";

export const HIDDEN_ROW_ACTION_CLASS =
  "pointer-events-none opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100";
