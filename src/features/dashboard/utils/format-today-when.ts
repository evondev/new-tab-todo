import { parseIsoDate } from "../../../utils/date";

const WEEKDAY_LABELS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

// "T6, 13/11", thêm " · 19:30" khi có giờ.
export function formatShortDate(iso: string, time: string | null = null): string {
  const date = parseIsoDate(iso);
  const dateLabel = `${WEEKDAY_LABELS[date.getDay()]}, ${date.getDate()}/${date.getMonth() + 1}`;

  return time ? `${dateLabel} · ${time}` : dateLabel;
}

export function formatOverdueLabel(diff: number): string {
  return `Quá hạn ${-diff} ngày`;
}
