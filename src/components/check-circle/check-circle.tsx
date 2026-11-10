import { Check } from "lucide-react";
import { cn } from "../../utils/cn";
import { Button } from "../button";

interface CheckCircleProps {
  isChecked: boolean;
  label: string;
  disabled?: boolean;
  onToggle: () => void;
}

// Ô tick tròn 20px đầu dòng; vùng bấm nới ra 32px (-m-1.5) để dễ bấm trúng.
export default function CheckCircle({
  isChecked,
  label,
  disabled = false,
  onToggle,
}: CheckCircleProps) {
  return (
    <Button
      variant="ghost"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onToggle}
      className="group/check -m-1.5 h-8 w-8 shrink-0 p-0 hover:bg-transparent disabled:opacity-100"
    >
      <span
        className={cn(
          "inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
          isChecked && "border-brand bg-brand text-white",
          !isChecked && "border-muted/60 text-transparent",
          !isChecked &&
            !disabled &&
            "group-hover/check:border-brand group-hover/check:text-brand",
        )}
      >
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
    </Button>
  );
}
