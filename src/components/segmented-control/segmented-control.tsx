import type { LucideIcon } from "lucide-react";
import { cn } from "../../utils/cn";
import { Button } from "../button";

export interface SegmentedOption<TKey extends string> {
  key: TKey;
  label: string;
  icon: LucideIcon;
}

interface SegmentedControlProps<TKey extends string> {
  options: SegmentedOption<TKey>[];
  value: TKey;
  onChange: (value: TKey) => void;
}

export default function SegmentedControl<TKey extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<TKey>) {
  return (
    <div className="flex shrink-0 items-center gap-1 rounded-lg bg-foreground/[0.09] p-0.5">
      {options.map((option) => {
        const isActive = option.key === value;
        const Icon = option.icon;

        return (
          <Button
            key={option.key}
            variant="ghost"
            aria-current={isActive ? "page" : undefined}
            onClick={() => onChange(option.key)}
            className={cn(
              "gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-xs hover:bg-transparent",
              isActive && "bg-surface text-foreground shadow-sm hover:bg-surface",
              !isActive && "text-muted hover:text-foreground",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {option.label}
          </Button>
        );
      })}
    </div>
  );
}
