// Chuẩn hoá link họp người dùng dán vào: bỏ khoảng trắng, thiếu "https://" thì thêm.
// Trả null khi để trống; trả "" khi không phải link hợp lệ (để form báo lỗi).
export function normalizeMeetingUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withScheme);

    return parsed.hostname.includes(".") ? parsed.toString() : "";
  } catch {
    return "";
  }
}

export function isValidMeetingInput(raw: string): boolean {
  return normalizeMeetingUrl(raw) !== "";
}

// "meet.google.com/abc-defg-hij" để hiện gọn trong thẻ rê chuột.
export function formatMeetingLabel(url: string): string {
  return url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
}
