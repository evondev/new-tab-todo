import { Pencil } from "lucide-react";
import { CheckCircle } from "../../../components/check-circle";
import { IconButton } from "../../../components/icon-button";
import { cn } from "../../../utils/cn";
import {
  HIDDEN_ROW_ACTION_CLASS,
  IMPORTANT_BADGE_CLASS,
  SCOPE_BADGE_CLASS,
  TODAY_WHEN_CLASS,
} from "../constants/today-styles";
import type { TodayItem as TodayItemData } from "../types/today";

interface TodayItemProps {
  item: TodayItemData;
  className?: string;
  onToggle: () => void;
  onEdit: () => void;
}

export default function TodayItem({ item, className, onToggle, onEdit }: TodayItemProps) {
  const toggleLabel = getToggleLabel(item);
  const whenClass = TODAY_WHEN_CLASS[item.whenTone];
  const scopeLabel = item.scope === "week" ? "Tuần này" : "Tháng này";

  return (
    <li
      className={cn(
        "group flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-background",
        className,
      )}
    >
      <CheckCircle isChecked={item.isDone} label={toggleLabel} onToggle={onToggle} />

      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-2">
          {item.personLabel && (
            <span className="shrink-0 rounded-full bg-background px-2 py-0.5 text-xs font-medium text-muted group-hover:bg-surface">
              {item.personLabel}
            </span>
          )}
          <p
            title={item.title}
            className={cn(
              "min-w-0 flex-1 truncate text-sm font-medium text-foreground",
              item.isDone && "text-muted line-through",
            )}
          >
            {item.title}
          </p>
        </div>

        {/* Màn hẹp: ngày và cờ quan trọng dồn xuống dòng phụ để tên việc còn chỗ. */}
        <p className="mt-0.5 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          <span>{item.meta}</span>
          {item.whenLabel && (
            <span className={cn("tabular-nums sm:hidden", whenClass)}>
              {item.whenLabel}
            </span>
          )}
          {item.isImportant && (
            <span className="font-medium text-red-700 sm:hidden dark:text-red-400">
              Quan trọng
            </span>
          )}
        </p>
      </div>

      <div className="hidden shrink-0 items-center gap-2 sm:flex">
        {item.isImportant && (
          <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", IMPORTANT_BADGE_CLASS)}>
            Quan trọng
          </span>
        )}
        {item.scope && (
          <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", SCOPE_BADGE_CLASS)}>
            {scopeLabel}
          </span>
        )}
        {item.whenLabel && (
          <span className={cn("text-xs tabular-nums", whenClass)}>{item.whenLabel}</span>
        )}
      </div>

      <IconButton
        icon={Pencil}
        label="Sửa"
        onClick={onEdit}
        className={cn("shrink-0", HIDDEN_ROW_ACTION_CLASS)}
      />
    </li>
  );
}

function getToggleLabel(item: TodayItemData): string {
  if (item.source === "task") return "Hoàn thành task";

  return item.isDone ? "Bỏ đánh dấu đã làm" : "Đánh dấu đã làm";
}
