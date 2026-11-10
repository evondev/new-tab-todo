import { IconButton } from "@/components/icon-button";
import { Check, Copy, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { cn } from "../../../utils/cn";
import type { Bookmark } from "../types/bookmark";
import { getFaviconUrl, getHostLabel } from "../utils/favicon-url";

interface BookmarkItemProps {
  bookmark: Bookmark;
  onEdit: (bookmark: Bookmark) => void;
  onDelete: (id: string) => void;
}

const TILE_CLASS =
  "flex w-full min-w-0 flex-col items-center gap-1.5 rounded-lg p-2 hover:bg-background";

// Nút phụ trong ô: ẩn tới khi rê hoặc Tab vào ô.
const TILE_ACTION_CLASS = "h-6 w-6 rounded";

function openBookmark(url: string): void {
  if (
    url.startsWith("file://") &&
    typeof chrome !== "undefined" &&
    chrome.tabs
  ) {
    chrome.tabs.update({ url });
    return;
  }

  window.location.href = url;
}

export default function BookmarkItem({
  bookmark,
  onEdit,
  onDelete,
}: BookmarkItemProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const faviconUrl = getFaviconUrl(bookmark.url);
  const showFallback = !faviconUrl || hasImageError;
  const isFileUrl = bookmark.url.startsWith("file://");
  const hostLabel = getHostLabel(bookmark.url);

  function handleCopy(): void {
    navigator.clipboard.writeText(bookmark.url).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    });
  }

  const favicon = showFallback ? (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background text-sm font-semibold text-muted group-hover:bg-surface">
      {bookmark.name.charAt(0).toUpperCase()}
    </span>
  ) : (
    <img
      src={faviconUrl}
      alt=""
      width={36}
      height={36}
      onError={() => setHasImageError(true)}
      className="h-9 w-9 shrink-0 rounded-full"
    />
  );

  const label = (
    <>
      {favicon}
      <span className="w-full truncate text-center text-xs text-foreground">
        {bookmark.name}
      </span>
    </>
  );

  return (
    <li className="group relative min-w-0">
      {isFileUrl ? (
        <button
          type="button"
          title={hostLabel}
          onClick={() => openBookmark(bookmark.url)}
          className={cn(TILE_CLASS, "cursor-pointer")}
        >
          {label}
        </button>
      ) : (
        <a href={bookmark.url} title={hostLabel} className={TILE_CLASS}>
          {label}
        </a>
      )}

      <div className="pointer-events-none absolute top-0.5 right-0.5 flex gap-0.5 rounded-md bg-surface opacity-0 ring-1 ring-border transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
        <IconButton
          icon={isCopied ? Check : Copy}
          label="Copy URL"
          onClick={handleCopy}
          className={cn(TILE_ACTION_CLASS, isCopied && "text-brand")}
        />
        <IconButton
          icon={Pencil}
          label="Sửa bookmark"
          onClick={() => onEdit(bookmark)}
          className={TILE_ACTION_CLASS}
        />
        <IconButton
          icon={Trash2}
          label="Xoá bookmark"
          onClick={() => onDelete(bookmark.id)}
          className={cn(TILE_ACTION_CLASS, "hover:text-rose-500")}
        />
      </div>
    </li>
  );
}
