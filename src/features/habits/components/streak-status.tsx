import { Flame } from "lucide-react";
import type { StreakInfo } from "../types/habit";
import { getRequirementText } from "../utils/streak-display";

interface StreakStatusProps {
  streak: StreakInfo;
}

export default function StreakStatus({ streak }: StreakStatusProps) {
  if (streak.totalHabits === 0) {
    return <p className="mt-3 text-xs text-muted">Thêm thói quen để bắt đầu chuỗi.</p>;
  }

  if (streak.isBroken) {
    return (
      <p className="mt-3 text-xs font-medium text-rose-700 dark:text-rose-400">
        Mất chuỗi {streak.lost} ngày. Hôm nay {getRequirementText(streak)} để thắp lại.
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
      {streak.requiredTotal > 0
        ? `Còn ${streak.requiredRemaining}/${streak.requiredTotal} thói quen bắt buộc để giữ lửa hôm nay`
        : "Tick 1 thói quen bất kỳ để giữ lửa hôm nay"}
    </p>
  );
}
