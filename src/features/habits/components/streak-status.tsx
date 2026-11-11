import { Flame } from "lucide-react";
import type { StreakInfo } from "../types/habit";

interface StreakStatusProps {
  streak: StreakInfo;
  remaining: number;
}

export default function StreakStatus({ streak, remaining }: StreakStatusProps) {
  if (streak.totalToday === 0) {
    return <p className="mt-3 text-xs text-muted">Thêm thói quen để bắt đầu chuỗi.</p>;
  }

  if (streak.isBroken) {
    return (
      <p className="mt-3 text-xs font-medium text-rose-700 dark:text-rose-400">
        Mất chuỗi {streak.lost} ngày. Tick đủ {streak.totalToday} việc hôm nay để thắp lại.
      </p>
    );
  }

  if (streak.isTodayComplete) {
    return (
      <p className="mt-3 flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400">
        <Flame className="h-3.5 w-3.5 fill-current" />
        Hôm nay đã giữ lửa
      </p>
    );
  }

  return (
    <p className="mt-3 text-xs font-medium text-amber-700 dark:text-amber-400">
      Còn {remaining}/{streak.totalToday} việc để giữ lửa hôm nay
    </p>
  );
}
