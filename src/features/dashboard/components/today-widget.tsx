import { useMemo, useState } from "react";
import { SkeletonRows } from "../../../components/skeleton-rows";
import { WidgetCard } from "../../../components/widget-card";
import { getTodayIso } from "../../../utils/date";
import ReminderFormModal from "../../reminders/components/reminder-form-modal";
import { useReminders } from "../../reminders/hooks/use-reminders";
import type { Reminder } from "../../reminders/types/reminder";
import TaskFormModal from "../../todo/components/task-form-modal";
import { useTasks } from "../../todo/hooks/use-tasks";
import type { Task } from "../../todo/types/task";
import { TODAY_GROUP_STYLES } from "../constants/today-styles";
import type { TodayItem as TodayItemData } from "../types/today";
import { buildTodayGroups, countRemaining } from "../utils/build-today-groups";
import QuickAddForm from "./quick-add-form";
import TodayGroupHeading from "./today-group-heading";
import TodayItem from "./today-item";

interface TaskModalState {
  isOpen: boolean;
  task: Task | null;
  initialDate: string | null;
}

interface ReminderModalState {
  isOpen: boolean;
  reminder: Reminder | null;
}

interface TodayWidgetProps {
  className?: string;
}

const CLOSED_TASK_MODAL: TaskModalState = { isOpen: false, task: null, initialDate: null };

export default function TodayWidget({ className }: TodayWidgetProps) {
  const { tasks, completeTask, saveTask, isLoading: isTasksLoading } = useTasks();
  const {
    reminders,
    toggleToday,
    editReminder,
    isLoading: isRemindersLoading,
  } = useReminders();
  const [taskModal, setTaskModal] = useState<TaskModalState>(CLOSED_TASK_MODAL);
  const [reminderModal, setReminderModal] = useState<ReminderModalState>({
    isOpen: false,
    reminder: null,
  });

  const isLoading = isTasksLoading || isRemindersLoading;
  const groups = useMemo(() => buildTodayGroups(tasks, reminders), [tasks, reminders]);
  const remainingCount = countRemaining(groups);

  function handleQuickAdd(title: string): void {
    saveTask(null, {
      title,
      description: "",
      dueDate: getTodayIso(),
      dueTime: null,
      status: "todo",
    });
  }

  function handleToggle(item: TodayItemData): void {
    if (item.source === "reminder") {
      toggleToday(item.sourceId);
    } else {
      completeTask(item.sourceId);
    }
  }

  function handleEdit(item: TodayItemData): void {
    if (item.source === "reminder") {
      const reminder = reminders.find((entry) => entry.id === item.sourceId) ?? null;
      setReminderModal({ isOpen: true, reminder });
      return;
    }

    const task = tasks.find((entry) => entry.id === item.sourceId) ?? null;
    setTaskModal({ isOpen: true, task, initialDate: null });
  }

  function handleTaskSubmit(values: Parameters<typeof saveTask>[1]): void {
    saveTask(taskModal.task, values);
  }

  function handleReminderSubmit(values: Parameters<typeof editReminder>[1]): void {
    if (reminderModal.reminder) editReminder(reminderModal.reminder.id, values);
  }

  const countLabel = !isLoading && (
    <span className="shrink-0 text-xs text-muted">{remainingCount} việc còn lại</span>
  );

  return (
    <WidgetCard
      title="Hôm nay"
      icon={
        <img
          src="/icons/star.png"
          alt=""
          width={20}
          height={20}
          className="h-5 w-5 object-contain"
        />
      }
      action={countLabel}
      className={className}
    >
      <QuickAddForm
        onAdd={handleQuickAdd}
        onOpenDetails={() => setTaskModal({ isOpen: true, task: null, initialDate: getTodayIso() })}
      />

      <div className="mt-1">
        {isLoading ? (
          <SkeletonRows count={6} />
        ) : groups.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted">
            Hôm nay chưa có việc nào. Gõ vào ô trên để thêm.
          </p>
        ) : (
          groups.map((group) => (
            <div key={group.key}>
              <TodayGroupHeading group={group} />
              <ul className="flex flex-col gap-1">
                {group.items.map((item) => (
                  <TodayItem
                    key={item.key}
                    item={item}
                    className={TODAY_GROUP_STYLES[group.key].rowClass}
                    onToggle={() => handleToggle(item)}
                    onEdit={() => handleEdit(item)}
                  />
                ))}
              </ul>
            </div>
          ))
        )}
      </div>

      <TaskFormModal
        open={taskModal.isOpen}
        onOpenChange={(isOpen) => setTaskModal((previous) => ({ ...previous, isOpen }))}
        onSubmit={handleTaskSubmit}
        initialDate={taskModal.initialDate}
        task={taskModal.task}
      />

      <ReminderFormModal
        open={reminderModal.isOpen}
        onOpenChange={(isOpen) => setReminderModal((previous) => ({ ...previous, isOpen }))}
        onSubmit={handleReminderSubmit}
        reminder={reminderModal.reminder}
      />
    </WidgetCard>
  );
}
