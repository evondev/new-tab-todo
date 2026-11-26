import { SkeletonRows } from "../../../components/skeleton-rows";
import { WidgetCard } from "../../../components/widget-card";
import { useHabits } from "../hooks/use-habits";
import AddHabitForm from "./add-habit-form";
import HabitItem from "./habit-item";
import StreakHero from "./streak-hero";

export default function HabitsWidget() {
  const {
    habits,
    checkedToday,
    missedDaysById,
    streak,
    isLoading,
    addHabit,
    renameHabit,
    deleteHabit,
    toggleToday,
    toggleRequired,
  } = useHabits();

  return (
    <WidgetCard
      title="Thói quen"
      icon={
        <img
          src="/icons/habit.png"
          alt=""
          width={20}
          height={20}
          className="h-5 w-5 object-contain"
        />
      }
      bodyClassName="flex flex-col"
    >
      {isLoading ? (
        <SkeletonRows count={3} />
      ) : (
        <>
          <StreakHero streak={streak} />

          {habits.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">
              Chưa có thói quen nào. Thói quen xấu thì ghi dạng "Không …", tick là hôm nay giữ được.
              Rê vào thói quen, bấm dấu * để đặt bắt buộc.
            </p>
          ) : (
            <ul className="flex flex-1 flex-col gap-1">
              {habits.map((habit) => (
                <HabitItem
                  key={habit.id}
                  habit={habit}
                  isChecked={checkedToday.includes(habit.id)}
                  missedDays={missedDaysById[habit.id] ?? 0}
                  onToggle={toggleToday}
                  onToggleRequired={toggleRequired}
                  onRename={renameHabit}
                  onDelete={deleteHabit}
                />
              ))}
            </ul>
          )}
        </>
      )}

      <div className="mt-3">
        <AddHabitForm onAdd={addHabit} />
      </div>
    </WidgetCard>
  );
}
