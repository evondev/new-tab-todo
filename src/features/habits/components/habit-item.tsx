import { Asterisk, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { CheckCircle } from "../../../components/check-circle";
import { IconButton } from "../../../components/icon-button";
import { cn } from "../../../utils/cn";
import type { Habit } from "../types/habit";

interface HabitItemProps {
  habit: Habit;
  isChecked: boolean;
  missedDays: number;
  onToggle: (id: string) => void;
  onToggleRequired: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

const HIDDEN_ACTION_CLASS =
  "pointer-events-none opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100";

export default function HabitItem({
  habit,
  isChecked,
  missedDays,
  onToggle,
  onToggleRequired,
  onRename,
  onDelete,
}: HabitItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(habit.name);

  function startEdit(): void {
    setDraft(habit.name);
    setIsEditing(true);
  }

  function commit(): void {
    onRename(habit.id, draft);
    setIsEditing(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === "Enter") commit();
    if (event.key === "Escape") setIsEditing(false);
  }

  return (
    <li className="group flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-background">
      <CheckCircle
        isChecked={isChecked}
        label={isChecked ? "Bỏ tick hôm nay" : "Hôm nay đã làm"}
        onToggle={() => onToggle(habit.id)}
      />

      {isEditing ? (
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          autoFocus
          aria-label="Tên thói quen"
          className="h-8 min-w-0 flex-1 rounded-md border border-input bg-surface px-2 text-sm text-foreground focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none"
        />
      ) : (
        // Đủ chỗ thì badge đứng cuối dòng; cột hẹp thì badge xuống dòng dưới tên, không cắt tên.
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
          <p
            onDoubleClick={startEdit}
            title={habit.name}
            className={cn(
              "min-w-0 flex-1 basis-40 truncate text-sm font-medium text-foreground",
              isChecked && "text-muted line-through",
            )}
          >
            {habit.name}
          </p>

          {(missedDays > 0 || habit.isRequired) && (
            <div className="flex shrink-0 items-center gap-2">
              {missedDays > 0 && (
                <span className="rounded-full bg-rose-500/10 px-2 py-0.5 text-xs font-medium text-rose-700 dark:text-rose-400">
                  Miss {missedDays} ngày
                </span>
              )}
              {habit.isRequired && (
                <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">
                  Bắt buộc
                </span>
              )}
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-0.5">
        <IconButton
          icon={Asterisk}
          label={habit.isRequired ? "Bỏ bắt buộc" : "Đánh dấu bắt buộc"}
          onClick={() => onToggleRequired(habit.id)}
          className={cn(HIDDEN_ACTION_CLASS, habit.isRequired && "text-brand")}
        />
        <IconButton icon={Pencil} label="Sửa thói quen" onClick={startEdit} className={HIDDEN_ACTION_CLASS} />
        <IconButton
          icon={Trash2}
          label="Xoá thói quen"
          onClick={() => onDelete(habit.id)}
          className={cn(HIDDEN_ACTION_CLASS, "hover:text-rose-500")}
        />
      </div>
    </li>
  );
}
