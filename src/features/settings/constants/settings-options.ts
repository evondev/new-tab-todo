import type {
  AccentColorKey,
  ResolvedTheme,
  Settings,
  ThemeMode,
} from "../types/settings";

export const SETTINGS_STORAGE_KEY = "settings";

export const DEFAULT_SETTINGS: Settings = {
  boardName: "Personal Tracker",
  theme: "light",
  accentColor: "slate",
  background: "none",
  isPrivate: false,
};

export interface AccentOption {
  key: AccentColorKey;
  label: string;
  base: string;
  hover: string;
}

export const ACCENT_OPTIONS: AccentOption[] = [
  // Bậc 600–700 để chữ trắng trên nền nhấn (và chữ nhấn trên nền trắng) đạt 4.5:1.
  { key: "emerald", label: "Xanh lá", base: "#047857", hover: "#065f46" },
  { key: "blue", label: "Xanh dương", base: "#2563eb", hover: "#1d4ed8" },
  { key: "violet", label: "Tím", base: "#7c3aed", hover: "#6d28d9" },
  { key: "rose", label: "Đỏ", base: "#e11d48", hover: "#be123c" },
  { key: "amber", label: "Vàng", base: "#b45309", hover: "#92400e" },
  { key: "slate", label: "Xám", base: "#0f172a", hover: "#1e293b" },
];

export interface BackgroundOption {
  id: string;
  label: string;
  url: string | null;
  thumbUrl: string | null;
}

export const BACKGROUND_OPTIONS: BackgroundOption[] = [
  { id: "photo-1", label: "Ảnh 1", url: "/background/photo-1.avif", thumbUrl: "/background/thumbs/photo-1.jpg" },
  { id: "photo-2", label: "Ảnh 2", url: "/background/photo-2.avif", thumbUrl: "/background/thumbs/photo-2.jpg" },
  { id: "photo-3", label: "Ảnh 3", url: "/background/photo-3.avif", thumbUrl: "/background/thumbs/photo-3.jpg" },
  { id: "photo-4", label: "Ảnh 4", url: "/background/photo-4.avif", thumbUrl: "/background/thumbs/photo-4.jpg" },
  { id: "photo-5", label: "Ảnh 5", url: "/background/photo-5.avif", thumbUrl: "/background/thumbs/photo-5.jpg" },
  { id: "photo-6", label: "Ảnh 6", url: "/background/photo-6.avif", thumbUrl: "/background/thumbs/photo-6.jpg" },
  { id: "photo-7", label: "Ảnh 7", url: "/background/photo-7.avif", thumbUrl: "/background/thumbs/photo-7.jpg" },
  { id: "photo-8", label: "Ảnh 8", url: "/background/photo-8.avif", thumbUrl: "/background/thumbs/photo-8.jpg" },
  { id: "none", label: "Trơn", url: null, thumbUrl: null },
];

export function getAccentOption(key: AccentColorKey): AccentOption {
  return ACCENT_OPTIONS.find((option) => option.key === key) ?? ACCENT_OPTIONS[5];
}

export function getBackgroundUrl(id: string): string | null {
  return BACKGROUND_OPTIONS.find((option) => option.id === id)?.url ?? null;
}

// Auto: ban ngày (6–17h) sáng, còn lại tối. light/dark thì giữ nguyên.
export function resolveTheme(theme: ThemeMode, hour: number): ResolvedTheme {
  if (theme === "light" || theme === "dark") return theme;

  return hour >= 6 && hour < 18 ? "light" : "dark";
}
