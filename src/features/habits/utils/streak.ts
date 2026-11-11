import { addDays, formatIsoDate, getTodayIso, parseIsoDate } from "../../../utils/date";
import { STREAK_TIERS } from "../constants/streak-tiers";
import type { Habit, HabitLog, StreakInfo, StreakTier } from "../types/habit";

function shiftIso(iso: string, amount: number): string {
  return formatIsoDate(addDays(parseIsoDate(iso), amount));
}

// Đếm số ngày đủ liên tiếp, lùi dần từ ngày `fromIso`.
function countRunBackFrom(completed: Set<string>, fromIso: string): number {
  let count = 0;
  let cursor = fromIso;

  while (completed.has(cursor)) {
    count += 1;
    cursor = shiftIso(cursor, -1);
  }

  return count;
}

function findLongestRun(sortedDays: string[]): number {
  let best = 0;
  let run = 0;
  let previous: string | null = null;

  for (const day of sortedDays) {
    run = previous && shiftIso(previous, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }

  return best;
}

export function getTierForDays(days: number): StreakTier | null {
  return [...STREAK_TIERS].reverse().find((tier) => days >= tier.minDays) ?? null;
}

export function getNextTier(days: number): StreakTier | null {
  return STREAK_TIERS.find((tier) => days < tier.minDays) ?? null;
}

// Ngày đủ = tick hết mọi thói quen đang có. Dùng khi tick / thêm / xoá thói quen hôm nay.
export function isDayComplete(log: HabitLog, habits: Habit[], iso: string): boolean {
  const checked = log.checks[iso] ?? [];

  return habits.length > 0 && habits.every((habit) => checked.includes(habit.id));
}

// Chốt lại trạng thái đủ của hôm nay vào completedDays sau mỗi thay đổi.
export function syncTodayCompletion(log: HabitLog, habits: Habit[]): HabitLog {
  const todayIso = getTodayIso();
  const otherDays = log.completedDays.filter((day) => day !== todayIso);
  const completedDays = isDayComplete(log, habits, todayIso)
    ? [...otherDays, todayIso].sort()
    : otherDays;

  return { ...log, completedDays };
}

export function computeStreak(log: HabitLog, habits: Habit[]): StreakInfo {
  const todayIso = getTodayIso();
  const yesterdayIso = shiftIso(todayIso, -1);
  const completed = new Set(log.completedDays);
  const checkedToday = log.checks[todayIso] ?? [];

  const isTodayComplete = completed.has(todayIso);
  const runUntilYesterday = countRunBackFrom(completed, yesterdayIso);
  const current = isTodayComplete ? runUntilYesterday + 1 : runUntilYesterday;

  // Đứt chuỗi: hôm qua thiếu, hôm nay chưa đủ, và trước đó từng có ngày đủ.
  const pastCompletedDays = log.completedDays.filter((day) => day < todayIso);
  const lastCompletedDay = pastCompletedDays[pastCompletedDays.length - 1];
  const isBroken = !isTodayComplete && runUntilYesterday === 0 && Boolean(lastCompletedDay);
  const lost = isBroken && lastCompletedDay ? countRunBackFrom(completed, lastCompletedDay) : 0;

  return {
    current,
    best: findLongestRun(log.completedDays),
    lost,
    isBroken,
    isTodayComplete,
    doneToday: habits.filter((habit) => checkedToday.includes(habit.id)).length,
    totalToday: habits.length,
    tier: getTierForDays(current),
    nextTier: getNextTier(current),
  };
}
