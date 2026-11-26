import { Eye } from "lucide-react";
import { Button } from "../../../components/button";
import { cn } from "../../../utils/cn";
import { useNow } from "../hooks/use-now";
import { formatClock, formatHeaderDate } from "../utils/greeting";

interface PrivacyScreenProps {
  hasPhotoBackground: boolean;
  onReveal: () => void;
}

// Màn chế độ riêng tư: chỉ ảnh nền + giờ, không tên, không task, không thói quen.
export default function PrivacyScreen({ hasPhotoBackground, onReveal }: PrivacyScreenProps) {
  const now = useNow();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <div
        className={cn(
          "text-center",
          hasPhotoBackground && "text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.35)]",
          !hasPhotoBackground && "text-foreground",
        )}
      >
        <p className="text-7xl font-semibold tabular-nums tracking-tight">{formatClock(now)}</p>
        <p className="mt-2 text-lg font-medium opacity-90">{formatHeaderDate(now)}</p>
      </div>

      <Button
        variant="ghost"
        onClick={onReveal}
        className="rounded-full bg-surface/70 px-4 text-foreground backdrop-blur-md hover:bg-surface"
      >
        <Eye className="h-4 w-4" />
        Hiện nội dung
        <kbd className="rounded-md bg-background px-1.5 py-0.5 font-sans text-xs text-muted">
          Alt H
        </kbd>
      </Button>
    </main>
  );
}
