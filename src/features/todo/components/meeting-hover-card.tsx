import { ExternalLink, Video } from "lucide-react";
import { cn } from "../../../utils/cn";
import { formatMeetingLabel } from "../utils/meeting-url";

interface MeetingHoverCardProps {
  url: string;
  title: string;
  align: "start" | "end";
}

// Hiện khi rê / Tab vào chip có link họp (cha mang class `group/chip`).
// Lớp bọc có pt-1 để chuột đi từ chip xuống thẻ không bị hở, thẻ không biến mất giữa chừng.
export default function MeetingHoverCard({ url, title, align }: MeetingHoverCardProps) {
  return (
    <div
      onClick={(event) => event.stopPropagation()}
      className={cn(
        "pointer-events-none invisible absolute top-full z-30 pt-1 opacity-0 transition-opacity duration-150",
        "group-hover/chip:pointer-events-auto group-hover/chip:visible group-hover/chip:opacity-100",
        "group-focus-within/chip:pointer-events-auto group-focus-within/chip:visible group-focus-within/chip:opacity-100",
        align === "start" && "left-0",
        align === "end" && "right-0",
      )}
    >
      <div className="w-64 rounded-xl bg-surface p-3 shadow-lg ring-1 ring-border">
        <p className="truncate text-sm font-medium text-foreground">{title}</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
          <Video className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{formatMeetingLabel(url)}</span>
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex h-8 w-full items-center justify-center gap-2 rounded-lg bg-brand px-3 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
        >
          Mở Google Meet
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
