import { createStorage } from "../../../utils/create-storage";
import { STORAGE_KEY, TASK_VIEW_STORAGE_KEY } from "../constants/storage-keys";
import type { Task, TaskView } from "../types/task";

export const taskStorage = createStorage<Task[]>(STORAGE_KEY, []);

// Nhớ view Board/Lịch đang chọn để mở tab mới vẫn giữ nguyên.
export const taskViewStorage = createStorage<TaskView>(
  TASK_VIEW_STORAGE_KEY,
  "board",
);
