import { Chip } from "../../../components/chip";
import { PERSON_FILTER_OPTIONS } from "../constants/reminder-options";
import type { ReminderPersonFilter } from "../types/reminder";

interface PersonFilterProps {
  active: ReminderPersonFilter;
  onChange: (person: ReminderPersonFilter) => void;
}

export default function PersonFilter({ active, onChange }: PersonFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {PERSON_FILTER_OPTIONS.map((option) => (
        <Chip
          key={option.key}
          label={option.label}
          isActive={active === option.key}
          onClick={() => onChange(option.key)}
        />
      ))}
    </div>
  );
}
