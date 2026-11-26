import { STREAK_FLAME_IMAGE } from "../constants/streak-tiers";
import type { StreakInfo } from "../types/habit";
import { getRequirementText } from "../utils/streak-display";

interface StreakBrokenBannerProps {
  streak: StreakInfo;
}

// Đặt ngoài vùng bị tô xám để là thứ duy nhất còn màu trên trang khi đứt chuỗi.
export default function StreakBrokenBanner({ streak }: StreakBrokenBannerProps) {
  return (
    <div
      role="status"
      className="mb-3 flex items-center gap-3 rounded-2xl bg-rose-700 px-4 py-3 text-white"
    >
      <img
        src={STREAK_FLAME_IMAGE}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 shrink-0 object-contain opacity-70 grayscale"
      />
      <div className="min-w-0">
        <p className="text-sm font-semibold">Hôm qua bạn đã đứt chuỗi {streak.lost} ngày.</p>
        <p className="text-sm text-white/85">
          Trang sẽ xám tới khi hôm nay bạn {getRequirementText(streak)}.
        </p>
      </div>
    </div>
  );
}
