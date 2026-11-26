import { useEffect } from "react";

// Alt + H (Option + H trên Mac) bật/tắt chế độ riêng tư.
// Dùng event.code vì trên Mac Option + H gõ ra ký tự "˙", event.key không còn là "h".
export function usePrivacyShortcut(onToggle: () => void): void {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent): void {
      if (!event.altKey || event.code !== "KeyH") return;

      event.preventDefault();
      onToggle();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onToggle]);
}
