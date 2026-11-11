export interface Habit {
  id: string;
  name: string;
}

// Nhật ký tick theo ngày. completedDays chốt ngày đã tick ĐỦ tại thời điểm tick,
// nên thêm thói quen mới sau này không làm ngày cũ bị tính lại thành thiếu.
export interface HabitLog {
  checks: Record<string, string[]>; // "YYYY-MM-DD" -> id thói quen đã tick ngày đó
  completedDays: string[]; // "YYYY-MM-DD", tăng dần
}

export interface StreakTier {
  level: number;
  minDays: number;
  image: string;
}

export interface StreakInfo {
  current: number; // chuỗi đang giữ (tính cả hôm nay nếu đã đủ)
  best: number;
  lost: number; // độ dài chuỗi vừa đứt, 0 nếu không đứt
  isBroken: boolean; // hôm qua bỏ lỡ và hôm nay chưa thắp lại
  isTodayComplete: boolean;
  doneToday: number;
  totalToday: number;
  tier: StreakTier | null;
  nextTier: StreakTier | null;
}
