import type { HabitLog, StreakTier } from "../types/habit";

// 10 cấp theo số ngày giữ chuỗi liên tục; ảnh ở public/tiers.
export const STREAK_TIERS: StreakTier[] = [
  { level: 1, minDays: 1, image: "/tiers/tier-1.png" },
  { level: 2, minDays: 3, image: "/tiers/tier-2.png" },
  { level: 3, minDays: 7, image: "/tiers/tier-3.png" },
  { level: 4, minDays: 14, image: "/tiers/tier-4.png" },
  { level: 5, minDays: 21, image: "/tiers/tier-5.png" },
  { level: 6, minDays: 30, image: "/tiers/tier-6.png" },
  { level: 7, minDays: 60, image: "/tiers/tier-7.png" },
  { level: 8, minDays: 90, image: "/tiers/tier-8.png" },
  { level: 9, minDays: 180, image: "/tiers/tier-9.png" },
  { level: 10, minDays: 365, image: "/tiers/tier-10.png" },
];

export const STREAK_FLAME_IMAGE = "/tiers/tier-streak.png";

export const EMPTY_HABIT_LOG: HabitLog = { checks: {}, completedDays: [] };
