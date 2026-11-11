import { cn } from "../../../utils/cn";
import { TODAY_GROUP_STYLES } from "../constants/today-styles";
import type { TodayGroup } from "../types/today";

interface TodayGroupHeadingProps {
  group: TodayGroup;
}

export default function TodayGroupHeading({ group }: TodayGroupHeadingProps) {
  const style = TODAY_GROUP_STYLES[group.key];

  return (
    <h3
      className={cn(
        "flex items-center gap-2 px-3 pt-3 pb-1 text-xs font-medium",
        style.headingClass,
      )}
    >
      {style.dotClass && (
        <span className="relative flex h-2 w-2">
          {/* Chỉ nhấp nháy khi máy không bật giảm chuyển động. */}
          {style.isDotPulsing && (
            <span
              className={cn(
                "absolute inline-flex h-full w-full rounded-full opacity-60 motion-safe:animate-ping",
                style.dotClass,
              )}
            />
          )}
          <span className={cn("relative inline-flex h-2 w-2 rounded-full", style.dotClass)} />
        </span>
      )}
      {group.label} · {group.items.length}
    </h3>
  );
}
