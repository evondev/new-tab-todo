import { CalendarPlus } from "lucide-react";
import { useState } from "react";
import { Button } from "../../../components/button";

interface QuickAddFormProps {
  onAdd: (title: string) => void;
  onOpenDetails: () => void;
}

// Gõ tên rồi Enter là thêm task cho hôm nay; nút lịch mở form đủ ngày giờ.
export default function QuickAddForm({ onAdd, onOpenDetails }: QuickAddFormProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!title.trim()) return;

    onAdd(title);
    setTitle("");
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setTitle(event.target.value);
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <div className="relative min-w-0 flex-1">
        <input
          value={title}
          onChange={handleChange}
          aria-label="Ghi nhanh một việc"
          placeholder="Ghi nhanh một việc…"
          className="h-10 w-full rounded-lg border border-input bg-surface pr-3 pl-3 text-sm text-foreground transition-colors placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none sm:pr-16"
        />
        <kbd className="pointer-events-none absolute top-1/2 right-2 hidden -translate-y-1/2 rounded-md bg-background px-1.5 py-0.5 font-sans text-xs text-muted sm:block">
          Enter
        </kbd>
      </div>

      <Button
        variant="ghost"
        aria-label="Thêm task có ngày giờ"
        title="Thêm task có ngày giờ"
        onClick={onOpenDetails}
        className="h-10 w-10 shrink-0 border border-input p-0"
      >
        <CalendarPlus className="h-4 w-4" />
      </Button>
    </form>
  );
}
