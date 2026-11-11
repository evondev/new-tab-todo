import { cn } from "../../../utils/cn";
import { STREAK_FLAME_IMAGE } from "../constants/streak-tiers";
import type { StreakInfo } from "../types/habit";
import { getDisplayTier, getTierProgress } from "../utils/streak-display";
import StreakStatus from "./streak-status";

interface StreakHeroProps {
  streak: StreakInfo;
}

export default function StreakHero({ streak }: StreakHeroProps) {
  const displayTier = getDisplayTier(streak);
  const progress = getTierProgress(streak);
  const remaining = streak.totalToday - streak.doneToday;
  const isDim = streak.isBroken || !displayTier;

  return (
    <div
      className={cn(
        "mb-3 rounded-xl p-3",
        streak.isBroken && "bg-rose-500/10",
        !streak.isBroken && streak.isTodayComplete && "bg-amber-500/10",
        !streak.isBroken && !streak.isTodayComplete && "bg-background",
      )}
    >
      <div className="flex items-center gap-3">
        <img
          src={displayTier?.image ?? STREAK_FLAME_IMAGE}
          alt={displayTier ? `Cấp ${displayTier.level}` : ""}
          width={64}
          height={64}
          className={cn(
            "h-16 w-16 shrink-0 object-contain",
            isDim && "opacity-60 grayscale",
          )}
        />

        <div className="min-w-0 flex-1">
          <p className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold tabular-nums text-foreground">
              {streak.current}
            </span>
            <span className="text-sm text-muted">ngày liên tiếp</span>
          </p>
          <p className="text-xs text-muted">
            {streak.tier ? `Cấp ${streak.tier.level}` : "Chưa có cấp"} · Kỷ lục{" "}
            {streak.best} ngày
          </p>

          {streak.nextTier && (
            <div className="mt-2">
              <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                <div
                  className="h-full rounded-full bg-amber-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-muted">
                Còn {streak.nextTier.minDays - streak.current} ngày lên Cấp{" "}
                {streak.nextTier.level}
              </p>
            </div>
          )}
        </div>
      </div>

      <StreakStatus streak={streak} remaining={remaining} />
    </div>
  );
}
