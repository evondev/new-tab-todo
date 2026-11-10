interface SkeletonRowsProps {
  count: number;
}

// Bề rộng dòng tiêu đề xen kẽ để khung chờ trông giống danh sách thật.
const TITLE_WIDTHS = ["72%", "54%", "64%", "46%", "58%"];

export default function SkeletonRows({ count }: SkeletonRowsProps) {
  const rows = Array.from({ length: count }, (_, index) => index);

  return (
    <ul className="flex flex-col gap-1" aria-busy="true">
      {rows.map((index) => (
        <li key={index} className="flex items-center gap-3 px-1 py-2">
          <span className="h-5 w-5 animate-pulse rounded-full bg-background" />
          <div className="flex-1">
            <div
              className="h-3.5 animate-pulse rounded-md bg-background"
              style={{ width: TITLE_WIDTHS[index % TITLE_WIDTHS.length] }}
            />
            <div className="mt-1.5 h-3 w-24 animate-pulse rounded-md bg-background" />
          </div>
          <span className="h-3 w-14 animate-pulse rounded-md bg-background" />
        </li>
      ))}
    </ul>
  );
}
