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

// Ngày giữ được streak:
// - có thói quen bắt buộc: tick đủ mọi thói quen bắt buộc (thói quen tuỳ chọn không tính);
// - không có thói quen bắt buộc: tick ít nhất 1 thói quen bất kỳ.
export function isDayComplete(log: HabitLog, habits: Habit[], iso: string): boolean {
  const checked = log.checks[iso] ?? [];
  const requiredHabits = habits.filter((habit) => habit.isRequired);

  if (requiredHabits.length > 0) {
    return requiredHabits.every((habit) => checked.includes(habit.id));
  }

  return habits.some((habit) => checked.includes(habit.id));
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

// Ngày bắt đầu theo dõi một thói quen: ngày tạo, hoặc (thói quen cũ) ngày đầu tiên có trong nhật ký.
function getTrackingStart(log: HabitLog, habit: Habit): string | null {
  if (habit.createdAt) return habit.createdAt;

  const loggedDays = Object.keys(log.checks).sort();

  return loggedDays[0] ?? null;
}

// Số ngày bỏ lỡ liên tiếp tính lùi từ hôm qua; đã tick hôm nay thì coi như làm lại, trả 0.
export function countMissedDays(log: HabitLog, habit: Habit): number {
  const todayIso = getTodayIso();
  const startIso = getTrackingStart(log, habit);

  if (!startIso || (log.checks[todayIso] ?? []).includes(habit.id)) return 0;

  let missed = 0;
  let cursor = shiftIso(todayIso, -1);

  while (cursor >= startIso && !(log.checks[cursor] ?? []).includes(habit.id)) {
    missed += 1;
    cursor = shiftIso(cursor, -1);
  }

  return missed;
}

export function computeStreak(log: HabitLog, habits: Habit[]): StreakInfo {
  const todayIso = getTodayIso();
  const yesterdayIso = shiftIso(todayIso, -1);
  const completed = new Set(log.completedDays);
  const checkedToday = log.checks[todayIso] ?? [];
  const requiredHabits = habits.filter((habit) => habit.isRequired);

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
    totalHabits: habits.length,
    requiredTotal: requiredHabits.length,
    requiredRemaining: requiredHabits.filter((habit) => !checkedToday.includes(habit.id)).length,
    tier: getTierForDays(current),
    nextTier: getNextTier(current),
  };
}
