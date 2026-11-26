import { useCallback, useMemo } from "react";
import { useLocalState } from "../../../hooks/use-local-state";
import { TASK_STATUS_ORDER } from "../constants/kanban-columns";
import type { Task, TaskScope, TaskStatus } from "../types/task";
import { migrateTasks } from "../utils/migrate-tasks";
import { taskStorage } from "../utils/task-storage";

type MoveDirection = "prev" | "next";

interface AddTaskInput {
  title: string;
  description: string;
  dueDate: string | null;
  dueTime: string | null;
  status?: TaskStatus;
  important?: boolean;
  scope?: TaskScope;
  meetingUrl?: string | null;
}

interface EditTaskInput {
  title: string;
  description: string;
  dueDate: string | null;
  dueTime: string | null;
  status: TaskStatus;
  important: boolean;
  scope: TaskScope;
  meetingUrl: string | null;
}

type TasksByStatus = Record<TaskStatus, Task[]>;

interface UseTasksResult {
  tasks: Task[];
  tasksByStatus: TasksByStatus;
  isLoading: boolean;
  addTask: (input: AddTaskInput) => void;
  editTask: (id: string, input: EditTaskInput) => void;
  moveTask: (id: string, direction: MoveDirection) => void;
  completeTask: (id: string) => void;
  saveTask: (editingTask: Task | null, input: AddTaskInput) => void;
  deleteTask: (id: string) => void;
}

function groupByStatus(tasks: Task[]): TasksByStatus {
  const grouped: TasksByStatus = {
    backlog: [],
    todo: [],
    doing: [],
    done: [],
  };

  for (const task of tasks) {
    grouped[task.status].push(task);
  }

  return grouped;
}

function getAdjacentStatus(
  status: TaskStatus,
  direction: MoveDirection,
): TaskStatus | null {
  const currentIndex = TASK_STATUS_ORDER.indexOf(status);
  const nextIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1;

  if (nextIndex < 0 || nextIndex >= TASK_STATUS_ORDER.length) return null;

  return TASK_STATUS_ORDER[nextIndex];
}

export function useTasks(): UseTasksResult {
  const [tasks, persist, isLoading] = useLocalState<Task[]>(
    taskStorage,
    [],
    migrateTasks,
  );

  const tasksByStatus = useMemo(() => groupByStatus(tasks), [tasks]);

  const addTask = useCallback(function addTask({
    title,
    description,
    dueDate,
    dueTime,
    status = "backlog",
    important = false,
    scope = null,
    meetingUrl = null,
  }: AddTaskInput): void {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      dueDate,
      dueTime: dueDate ? dueTime : null,
      status,
      important,
      scope,
      meetingUrl,
      createdAt: new Date().toISOString(),
      completedAt: status === "done" ? new Date().toISOString() : null,
    };

    persist([newTask, ...tasks]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, persist]);

  const editTask = useCallback(function editTask(
    id: string,
    { title, description, dueDate, dueTime, status, important, scope, meetingUrl }: EditTaskInput,
  ): void {
    persist(
      tasks.map((task) => {
        if (task.id !== id) return task;

        return {
          ...task,
          title: title.trim(),
          description: description.trim(),
          dueDate,
          dueTime: dueDate ? dueTime : null,
          status,
          important,
          scope,
          meetingUrl,
          completedAt:
            status === "done"
              ? (task.completedAt ?? new Date().toISOString())
              : null,
        };
      }),
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, persist]);

  const moveTask = useCallback(function moveTask(id: string, direction: MoveDirection): void {
    const nextTasks = tasks.map((task) => {
      if (task.id !== id) return task;

      const nextStatus = getAdjacentStatus(task.status, direction);
      if (!nextStatus) return task;

      return {
        ...task,
        status: nextStatus,
        completedAt: nextStatus === "done" ? new Date().toISOString() : null,
      };
    });

    persist(nextTasks);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, persist]);

  const completeTask = useCallback(function completeTask(id: string): void {
    persist(
      tasks.map((task) => {
        if (task.id !== id) return task;

        return {
          ...task,
          status: "done",
          completedAt: task.completedAt ?? new Date().toISOString(),
        };
      }),
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, persist]);

  // Form task dùng chung cho tạo mới và sửa: có task đang sửa thì sửa, không thì thêm.
  const saveTask = useCallback(function saveTask(
    editingTask: Task | null,
    input: AddTaskInput,
  ): void {
    if (!editingTask) {
      addTask(input);
      return;
    }

    editTask(editingTask.id, {
      ...input,
      status: input.status ?? "backlog",
      important: input.important ?? false,
      scope: input.scope ?? null,
      meetingUrl: input.meetingUrl ?? null,
    });
  }, [addTask, editTask]);

  const deleteTask = useCallback(function deleteTask(id: string): void {
    persist(tasks.filter((task) => task.id !== id));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, persist]);

  return {
    tasks,
    tasksByStatus,
    isLoading,
    addTask,
    editTask,
    moveTask,
    completeTask,
    saveTask,
    deleteTask,
  };
}
