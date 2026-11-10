import { useState } from "react";

interface AddHabitFormProps {
  onAdd: (name: string) => void;
}

export default function AddHabitForm({ onAdd }: AddHabitFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!name.trim()) return;

    onAdd(name);
    setName("");
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setName(event.target.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={handleChange}
        aria-label="Thêm thói quen"
        placeholder="Thêm thói quen…"
        className="h-10 w-full rounded-lg border border-input bg-surface px-3 text-sm text-foreground transition-colors placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
      />
    </form>
  );
}
