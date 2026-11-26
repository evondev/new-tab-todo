import type { StreakInfo, StreakTier } from "../types/habit";
import { getTierForDays } from "./streak";

// Đứt chuỗi thì vẫn hiện badge cấp vừa mất (tô xám) để thấy mình đã đánh rơi gì.
export function getDisplayTier(streak: StreakInfo): StreakTier | null {
  return streak.isBroken ? getTierForDays(streak.lost) : streak.tier;
}

// Điều kiện giữ lửa hôm nay, dùng ở khối streak và banner đứt chuỗi.
export function getRequirementText(streak: StreakInfo): string {
  if (streak.requiredTotal > 0) return `tick đủ ${streak.requiredTotal} thói quen bắt buộc`;

  return "tick ít nhất 1 thói quen";
}

// Phần trăm đường tới cấp kế tiếp, tính từ mốc của cấp hiện tại.
export function getTierProgress(streak: StreakInfo): number {
  if (!streak.nextTier) return 100;

  const fromDays = streak.tier?.minDays ?? 0;
  const span = streak.nextTier.minDays - fromDays;

  return Math.round(((streak.current - fromDays) / span) * 100);
}
