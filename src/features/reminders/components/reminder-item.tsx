import { Pencil, Trash2 } from "lucide-react";
import { CheckCircle } from "../../../components/check-circle";
import { IconButton } from "../../../components/icon-button";
import { cn } from "../../../utils/cn";
import { daysFromToday, getTodayIso } from "../../../utils/date";
import { getPersonOption } from "../constants/reminder-options";
import type { Reminder } from "../types/reminder";
import { getCadenceLabel, getDueLabel, getDueTone } from "../utils/recurrence";

interface ReminderItemProps {
  reminder: Reminder;
  onToggle: (id: string) => void;
  onEdit: (reminder: Reminder) => void;
  onDelete: (id: string) => void;
}

// Quá hạn là "cần chú ý" nên hổ phách; hôm nay đậm, không màu; còn xa thì mờ.
const DUE_TONE_CLASS = {
  overdue: "font-medium text-amber-700 dark:text-amber-400",
  today: "font-medium text-foreground",
  upcoming: "text-muted",
} as const;

const HIDDEN_ACTION_CLASS =
  "pointer-events-none opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100";

export default function ReminderItem({
  reminder,
  onToggle,
  onEdit,
  onDelete,
}: ReminderItemProps) {
  const person = getPersonOption(reminder.person);
  const tone = getDueTone(reminder.nextDueDate);

  const isDoneToday = reminder.lastCompletedDate === getTodayIso();
  const isDue = daysFromToday(reminder.nextDueDate) <= 0;
  // Đã tick thì luôn cho bấm lại để bỏ tick (kể cả khi lần tới đã dời đi xa).
  const canToggle = isDoneToday || isDue;

  return (
    <li className="group flex items-center gap-3 rounded-lg px-1 py-2 hover:bg-background">
      <CheckCircle
        isChecked={isDoneToday}
        label={isDoneToday ? "Bỏ đánh dấu đã làm" : "Đánh dấu đã làm"}
        disabled={!canToggle}
        onToggle={() => onToggle(reminder.id)}
      />

      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 rounded-full bg-background px-2 py-0.5 text-xs font-medium text-muted group-hover:bg-surface">
            {person.label}
          </span>
          <p
            title={reminder.title}
            className={cn(
              "min-w-0 flex-1 truncate text-sm font-medium text-foreground",
              isDoneToday && "text-muted line-through",
            )}
          >
            {reminder.title}
          </p>
        </div>
        <p className="mt-0.5 truncate text-xs text-muted">
          {getCadenceLabel(reminder.interval, reminder.unit)} ·{" "}
          {isDoneToday ? (
            <span className="font-medium text-emerald-700 dark:text-emerald-400">
              Đã xong hôm nay
            </span>
          ) : (
            <span className={DUE_TONE_CLASS[tone]}>
              {getDueLabel(reminder.nextDueDate)}
            </span>
          )}
        </p>
      </div>

      <div className="flex items-center gap-0.5">
        <IconButton
          icon={Pencil}
          label="Sửa nhắc"
          onClick={() => onEdit(reminder)}
          className={HIDDEN_ACTION_CLASS}
        />
        <IconButton
          icon={Trash2}
          label="Xoá nhắc"
          onClick={() => onDelete(reminder.id)}
          className={cn(HIDDEN_ACTION_CLASS, "hover:text-rose-500")}
        />
      </div>
    </li>
  );
}
