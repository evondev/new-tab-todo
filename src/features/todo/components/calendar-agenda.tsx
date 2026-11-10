import { Button } from "../../../components/button";
import { cn } from "../../../utils/cn";
import type { CalendarCell } from "../../../utils/calendar-month";
import { formatShortDate } from "../../../utils/date";
import type { Task } from "../types/task";
import { getCalendarChipClass } from "../utils/calendar-chip-class";

interface CalendarAgendaProps {
  cells: CalendarCell[];
  tasksByDate: Record<string, Task[]>;
  onEditTask: (task: Task) => void;
}

// Màn hẹp: lưới 7 cột chỉ còn 3–4 ký tự mỗi việc, nên liệt kê theo ngày, đủ tên.
export default function CalendarAgenda({
  cells,
  tasksByDate,
  onEditTask,
}: CalendarAgendaProps) {
  const daysWithTasks = cells.filter(
    (cell) => cell.isCurrentMonth && (tasksByDate[cell.iso]?.length ?? 0) > 0,
  );

  if (daysWithTasks.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-muted">
        Tháng này chưa có task nào có ngày.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {daysWithTasks.map((cell) => (
        <li key={cell.iso} className="flex gap-3">
          <span
            className={cn(
              "w-16 shrink-0 pt-1.5 text-xs font-medium text-muted",
              cell.isToday && "text-brand",
            )}
          >
            {formatShortDate(cell.iso)}
          </span>

          <div className="flex min-w-0 flex-1 flex-col gap-1">
            {tasksByDate[cell.iso].map((task) => (
              <Button
                key={task.id}
                variant="ghost"
                title={`Sửa: ${task.title}`}
                onClick={() => onEditTask(task)}
                className="block h-auto w-full min-w-0 rounded-md p-0 text-left hover:ring-1 hover:ring-ring"
              >
                <span
                  className={cn(
                    "block rounded-md px-2 py-1.5 text-sm font-medium text-pretty",
                    getCalendarChipClass(task),
                  )}
                >
                  {task.dueTime && <span className="font-semibold">{task.dueTime} </span>}
                  {task.title}
                </span>
              </Button>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
