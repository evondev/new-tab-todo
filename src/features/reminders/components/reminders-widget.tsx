import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "../../../components/icon-button";
import { SkeletonRows } from "../../../components/skeleton-rows";
import { WidgetCard } from "../../../components/widget-card";
import { useReminders } from "../hooks/use-reminders";
import type { Reminder, ReminderPersonFilter } from "../types/reminder";
import PersonFilter from "./person-filter";
import ReminderFormModal from "./reminder-form-modal";
import ReminderItem from "./reminder-item";

interface RemindersWidgetProps {
  className?: string;
}

export default function RemindersWidget({ className }: RemindersWidgetProps) {
  const {
    reminders,
    isLoading,
    addReminder,
    editReminder,
    toggleToday,
    deleteReminder,
  } = useReminders();
  const [activePerson, setActivePerson] = useState<ReminderPersonFilter>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);

  const visibleReminders = reminders.filter(
    (reminder) => activePerson === "all" || reminder.person === activePerson,
  );

  function openCreateModal(): void {
    setEditingReminder(null);
    setIsModalOpen(true);
  }

  function openEditModal(reminder: Reminder): void {
    setEditingReminder(reminder);
    setIsModalOpen(true);
  }

  function handleSubmit(values: Parameters<typeof addReminder>[0]): void {
    if (editingReminder) {
      editReminder(editingReminder.id, values);
    } else {
      addReminder(values);
    }
  }

  const addAction = (
    <IconButton icon={Plus} label="Thêm nhắc" onClick={openCreateModal} />
  );

  return (
    <WidgetCard
      title="Nhắc lặp lại"
      icon={
        <img
          src="/icons/bell.png"
          alt=""
          width={20}
          height={20}
          className="h-5 w-5 object-contain"
        />
      }
      action={addAction}
      className={className}
    >
      <div className="mb-3">
        <PersonFilter active={activePerson} onChange={setActivePerson} />
      </div>

      {isLoading ? (
        <SkeletonRows count={3} />
      ) : visibleReminders.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">
          Chưa có nhắc nào ở mục này
        </p>
      ) : (
        <ul className="flex flex-col gap-1">
          {visibleReminders.map((reminder) => (
            <ReminderItem
              key={reminder.id}
              reminder={reminder}
              onToggle={toggleToday}
              onEdit={openEditModal}
              onDelete={deleteReminder}
            />
          ))}
        </ul>
      )}

      <ReminderFormModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSubmit={handleSubmit}
        reminder={editingReminder}
      />
    </WidgetCard>
  );
}
