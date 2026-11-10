import { Check, Columns3, Plus } from "lucide-react";
import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "../../../components/button";
import { SegmentedControl } from "../../../components/segmented-control";
import { cn } from "../../../utils/cn";
import { KANBAN_COLUMNS } from "../constants/kanban-columns";
import { TASK_VIEW_OPTIONS } from "../constants/view-options";
import type { TaskStatus, TaskView } from "../types/task";

interface TodoToolbarProps {
  view: TaskView;
  hiddenColumns: Set<TaskStatus>;
  onViewChange: (view: TaskView) => void;
  onToggleColumn: (status: TaskStatus) => void;
  onAddClick: () => void;
}

export default function TodoToolbar({
  view,
  hiddenColumns,
  onViewChange,
  onToggleColumn,
  onAddClick,
}: TodoToolbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const hiddenCount = hiddenColumns.size;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <SegmentedControl
        options={TASK_VIEW_OPTIONS}
        value={view}
        onChange={onViewChange}
      />

      {view === "board" && (
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                "gap-1.5 rounded-lg border border-input px-2.5 py-1.5 text-xs",
                hiddenCount > 0 && "text-foreground",
              )}
            >
              <Columns3 className="h-3.5 w-3.5" />
              Cột
              {hiddenCount > 0 && (
                <span className="rounded-full bg-foreground px-1.5 py-0.5 text-xs leading-none text-background">
                  {KANBAN_COLUMNS.length - hiddenCount}/{KANBAN_COLUMNS.length}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-44 p-2">
            <p className="mb-2 px-1 text-xs font-semibold text-muted-foreground">
              Hiển thị cột
            </p>
            <ul className="flex flex-col gap-1">
              {KANBAN_COLUMNS.map((column) => {
                const isVisible = !hiddenColumns.has(column.key);

                return (
                  <li key={column.key}>
                    <Button
                      variant="ghost"
                      onClick={() => onToggleColumn(column.key)}
                      className="w-full justify-start gap-2 rounded-md px-2 py-1.5 text-foreground"
                    >
                      <span className={cn("h-2 w-2 rounded-full", column.dotClassName)} />
                      <span
                        className={cn(
                          "flex-1 text-left font-normal",
                          !isVisible && "text-muted-foreground line-through",
                        )}
                      >
                        {column.label}
                      </span>
                      <span
                        className={cn(
                          "inline-flex h-4 w-4 items-center justify-center rounded border-2 transition-colors",
                          isVisible && "border-foreground bg-foreground text-background",
                          !isVisible && "border-input",
                        )}
                      >
                        {isVisible && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                    </Button>
                  </li>
                );
              })}
            </ul>
          </PopoverContent>
        </Popover>
      )}

      <Button
        onClick={onAddClick}
        aria-label="Thêm task"
        className="shrink-0 whitespace-nowrap rounded-full px-2 py-1.5 sm:px-3"
      >
        <Plus className="h-4 w-4" />
        <span className="hidden sm:inline">Thêm task</span>
      </Button>
    </div>
  );
}
