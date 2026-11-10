export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getTodayIso(): string {
  return formatIsoDate(new Date());
}

export function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

export function toDateOnly(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function parseIsoDate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);

  return new Date(year, month - 1, day);
}

export function addMonths(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + amount, date.getDate());
}

const WEEKDAY_SHORT_LABELS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

// "T6, 13/11", thêm " · 19:30" khi có giờ.
export function formatShortDate(iso: string, time: string | null = null): string {
  const date = parseIsoDate(iso);
  const dateLabel = `${WEEKDAY_SHORT_LABELS[date.getDay()]}, ${date.getDate()}/${date.getMonth() + 1}`;

  return time ? `${dateLabel} · ${time}` : dateLabel;
}

// Số ngày từ hôm nay tới ngày iso (dương = tương lai, âm = quá khứ).
export function daysFromToday(iso: string): number {
  const today = toDateOnly(new Date()).getTime();
  const target = parseIsoDate(iso).getTime();

  return Math.round((target - today) / 86_400_000);
}
