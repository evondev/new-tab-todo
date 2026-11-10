export function formatOverdueLabel(diff: number): string {
  return `Quá hạn ${-diff} ngày`;
}
