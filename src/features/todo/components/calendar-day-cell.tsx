import type { KeyboardEvent, MouseEvent } from "react";
import { Button } from "../../../components/button";
import { cn } from "../../../utils/cn";
import type { CalendarCell } from "../../../utils/calendar-month";
import type { Task } from "../types/task";
import { getCalendarChipClass } from "../utils/calendar-chip-class";

interface CalendarDayCellProps {
  cell: CalendarCell;
  tasks: Task[];
  onSelect: (iso: string) => void;
  onEditTask: (task: Task) => void;
}

const MAX_VISIBLE = 3;

export default function CalendarDayCell({
  cell,
  tasks,
  onSelect,
  onEditTask,
}: CalendarDayCellProps) {
  const visibleTasks = tasks.slice(0, MAX_VISIBLE);
  const hiddenCount = tasks.length - visibleTasks.length;

  function handleCellKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.target !== event.currentTarget) return;
    if (event.key !== "Enter" && event.key !== " ") return;

    event.preventDefault();
    onSelect(cell.iso);
  }

  function handleTaskClick(
    event: MouseEvent<HTMLButtonElement>,
    task: Task,
  ): void {
    // Không để click lan lên ô ngày (ô ngày click = thêm task mới).
    event.stopPropagation();
    onEditTask(task);
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(cell.iso)}
      onKeyDown={handleCellKeyDown}
      title="Thêm task vào ngày này"
      className={cn(
        "flex min-h-23 min-w-0 cursor-pointer flex-col gap-1 rounded-xl bg-background p-1.5 text-left sm:p-2 ring-1 ring-border-card transition-shadow hover:ring-2 hover:ring-ring",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        !cell.isCurrentMonth && "opacity-40",
      )}
    >
      <span
        className={cn(
          "inline-flex h-6 w-6 items-center justify-center self-start rounded-full text-xs font-medium text-foreground",
          cell.isToday && "bg-brand text-white",
        )}
      >
        {cell.dayNumber}
      </span>

      <div className="flex min-w-0 flex-col gap-1">
        {visibleTasks.map((task) => (
          <Button
            key={task.id}
            variant="ghost"
            title={`Sửa: ${task.title}`}
            onClick={(event) => handleTaskClick(event, task)}
            className="block w-full min-w-0 rounded p-0 text-left hover:ring-1 hover:ring-ring"
          >
            <span
              className={cn(
                "block truncate rounded px-1.5 py-0.5 text-xs font-medium",
                getCalendarChipClass(task),
              )}
            >
              {task.dueTime && (
                <span className="font-semibold">{task.dueTime} </span>
              )}
              {task.title}
            </span>
          </Button>
        ))}

        {hiddenCount > 0 && (
          <span className="px-1 text-xs text-muted">+{hiddenCount} nữa</span>
        )}
      </div>
    </div>
  );
}
