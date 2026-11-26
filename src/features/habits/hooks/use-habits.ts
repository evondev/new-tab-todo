import { useMemo } from "react";
import { useLocalState } from "../../../hooks/use-local-state";
import { createStorage } from "../../../utils/create-storage";
import { getTodayIso } from "../../../utils/date";
import { EMPTY_HABIT_LOG } from "../constants/streak-tiers";
import { HABITS_STORAGE_KEY } from "../constants/storage-keys";
import type { Habit, HabitLog, StreakInfo } from "../types/habit";
import { habitLogStorage } from "../utils/habit-log-storage";
import { computeStreak, countMissedDays, syncTodayCompletion } from "../utils/streak";

interface UseHabitsResult {
  habits: Habit[];
  checkedToday: string[];
  missedDaysById: Record<string, number>;
  streak: StreakInfo;
  isLoading: boolean;
  addHabit: (name: string) => void;
  renameHabit: (id: string, name: string) => void;
  deleteHabit: (id: string) => void;
  toggleToday: (id: string) => void;
  toggleRequired: (id: string) => void;
}

const habitStorage = createStorage<Habit[]>(HABITS_STORAGE_KEY, []);

// Thói quen lưu trước khi có "bắt buộc" thì coi là tuỳ chọn.
function migrateHabits(loaded: Habit[]): Habit[] {
  return loaded.map((habit) => ({
    ...habit,
    isRequired: habit.isRequired ?? false,
    createdAt: habit.createdAt ?? null,
  }));
}

export function useHabits(): UseHabitsResult {
  const [habits, persist, isHabitsLoading] = useLocalState<Habit[]>(
    habitStorage,
    [],
    migrateHabits,
  );
  const [log, persistLog, isLogLoading] = useLocalState<HabitLog>(
    habitLogStorage,
    EMPTY_HABIT_LOG,
  );

  const todayIso = getTodayIso();
  const checkedToday = log.checks[todayIso] ?? [];
  const streak = useMemo(() => computeStreak(log, habits), [log, habits]);
  const missedDaysById = useMemo(
    () => Object.fromEntries(habits.map((habit) => [habit.id, countMissedDays(log, habit)])),
    [log, habits],
  );

  // Danh sách thói quen đổi thì hôm nay có thể từ đủ thành thiếu (hoặc ngược lại).
  function persistHabits(nextHabits: Habit[]): void {
    persist(nextHabits);
    persistLog(syncTodayCompletion(log, nextHabits));
  }

  function addHabit(name: string): void {
    persistHabits([
      ...habits,
      { id: crypto.randomUUID(), name: name.trim(), isRequired: false, createdAt: todayIso },
    ]);
  }

  function renameHabit(id: string, name: string): void {
    const trimmed = name.trim();
    if (!trimmed) return;

    persist(habits.map((habit) => (habit.id === id ? { ...habit, name: trimmed } : habit)));
  }

  function deleteHabit(id: string): void {
    persistHabits(habits.filter((habit) => habit.id !== id));
  }

  // Đổi bắt buộc / tuỳ chọn có thể làm hôm nay từ đủ thành thiếu (hoặc ngược lại).
  function toggleRequired(id: string): void {
    persistHabits(
      habits.map((habit) => (habit.id === id ? { ...habit, isRequired: !habit.isRequired } : habit)),
    );
  }

  function toggleToday(id: string): void {
    const nextChecked = checkedToday.includes(id)
      ? checkedToday.filter((checkedId) => checkedId !== id)
      : [...checkedToday, id];
    const nextLog: HabitLog = {
      ...log,
      checks: { ...log.checks, [todayIso]: nextChecked },
    };

    persistLog(syncTodayCompletion(nextLog, habits));
  }

  return {
    habits,
    checkedToday,
    missedDaysById,
    streak,
    isLoading: isHabitsLoading || isLogLoading,
    addHabit,
    renameHabit,
    deleteHabit,
    toggleToday,
    toggleRequired,
  };
}
