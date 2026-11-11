import { createStorage } from "../../../utils/create-storage";
import { EMPTY_HABIT_LOG } from "../constants/streak-tiers";
import { HABIT_LOG_STORAGE_KEY } from "../constants/storage-keys";
import type { HabitLog } from "../types/habit";

export const habitLogStorage = createStorage<HabitLog>(
  HABIT_LOG_STORAGE_KEY,
  EMPTY_HABIT_LOG,
);
