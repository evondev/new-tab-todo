# New Tab Todo — Chrome Extension

> File này là context bàn giao cho session Claude Code sau. Đọc kỹ trước khi làm tiếp.

## Mục tiêu sản phẩm

Người dùng hay quên việc cần làm và có thói quen mở tab mới trên Chrome liên tục.
Extension này **ghi đè trang New Tab** thành một dashboard todo: mỗi lần `Ctrl/Cmd+T`
là thấy ngay "hôm nay làm gì, sắp tới làm gì". Cơ chế: `chrome_url_overrides.newtab`
trong manifest (Manifest V3).

## Tech stack

- **React 18 + Vite 5 + TypeScript + Tailwind CSS v4** (`@tailwindcss/vite`).
- Vite "thuần" — KHÔNG dùng `@crxjs/vite-plugin` (new tab chỉ là 1 trang HTML, không cần
  service worker / content script).
- Lưu data: **`chrome.storage.local`** (local trong máy, không server, không login).
  Có fallback `localStorage` khi chạy `npm run dev` ngoài Chrome.

## Cách build & load vào Chrome

```bash
npm install
npm run build          # tsc --noEmit && vite build → ra dist/
```

Load lần đầu: `chrome://extensions` → bật **Developer mode** → **Load unpacked** → chọn
folder `dist/`. Mở tab mới để thấy UI.

> Mỗi lần sửa code: `npm run build` lại → vào `chrome://extensions` bấm **Reload** ở extension.

Dev nhanh UI (không cần load vào Chrome): `npm run dev` → mở localhost (dùng fallback localStorage).

`public/manifest.json` được Vite copy nguyên xi vào `dist/`. Sửa manifest thì sửa file trong `public/`.

## Cấu trúc thư mục (feature-based)

App đã phát triển thành **dashboard nhiều widget**, không còn là app todo đơn lẻ.

```
src/
├── main.tsx                          # mount React vào #root
├── app.tsx                           # render <DashboardPage />
├── index.css                         # tokens (--brand, --brand-soft…), theme light/dark, calendar override
├── components/                       # shared UI
│   ├── button/                       # Button (variant: primary|ghost|danger)
│   ├── chip/                         # Chip filter (dùng ở reminders filter)
│   ├── icon-button/                  # nút icon vuông (edit/delete/nav)
│   ├── widget-card/                  # khung card chung của mọi widget (title + icon + action)
│   └── ui/                           # shadcn-style: dialog, popover, calendar, input, select…
├── hooks/use-local-state.ts          # hook chung: load/persist 1 key + subscribe đồng bộ đa instance
├── utils/                            # cn, date (ISO helpers), create-storage, calendar-month
└── features/
    ├── dashboard/                    # layout + tổng hợp
    │   ├── pages/dashboard-page.tsx  # header (tab Hôm nay / Kế hoạch) + nội dung theo tab; lazy-load settings
    │   ├── components/               # greeting-header, today-widget, today-item, quick-add-form
    │   ├── hooks/use-now.ts          # đồng hồ cập nhật mỗi phút (canh đầu phút)
    │   ├── constants/ types/         # dashboard-tabs, today-styles, storage-keys; today, dashboard
    │   └── utils/                    # greeting, build-today-groups, format-today-when, dashboard-tab-storage
    ├── todo/                         # widget Todo (kanban)
    │   ├── components/               # todo-widget, todo-toolbar, kanban-board/-column, task-card,
    │   │                             #   task-form-modal, calendar-view, calendar-day-cell
    │   ├── hooks/use-tasks.ts        # CRUD + group theo status + moveTask
    │   ├── constants/kanban-columns.ts  # 4 cột + màu + STATUS_CHIP_CLASS
    │   ├── utils/                    # task-storage, task-date, migrate-tasks
    │   └── types/task.ts
    ├── reminders/                    # widget "Nhắc lặp lại" (recurrence)
    ├── habits/                       # widget "Thói quen" (danh sách tên, rename/delete)
    └── settings/                     # modal cài đặt (tên, theme, accent, ảnh nền)
```

Mọi storage đi qua `utils/create-storage.ts` (`createStorage<T>(key, fallback)`), wrap
`chrome.storage.local` + fallback `localStorage`, và `subscribe()` để các widget dùng chung
key tự đồng bộ khi 1 nơi save. Keys: `tasks`, `todoView` (view Board/Lịch đang chọn),
`dashboardTab` (tab Hôm nay/Kế hoạch đang chọn), `reminders`, `habits`, `habitLog` (tick theo ngày +
ngày đủ của streak), `settings`. **Ngoại lệ:** trạng thái ẩn/hiện cột kanban lưu bằng `localStorage` trực tiếp
trong `todo-widget.tsx` (key `hiddenKanbanColumns`) — không theo `create-storage`.

## Widget trên dashboard

**Bố cục (phương án A, dựng 10/11/2026):** header có tab **Hôm nay / Kế hoạch** (nhớ tab cuối).
Tab **Hôm nay**: widget **Hôm nay** chiếm 2/3 trái; cột phải là **Thói quen** (streak) và
**Nhắc lặp lại**. *(Widget Link nhanh / Bookmark đã gỡ theo yêu cầu user, 11/11/2026; dữ liệu key
`bookmarks` vẫn còn trong storage.)* Tab **Kế hoạch**: widget **Todo** (Board/Lịch) cả bề ngang.
Wireframe gốc: `$TMPDIR/evon-design/new-tab/wireframe.html?v=a`. Brief và quyết định thiết kế: `DESIGN.md`.

- **Hôm nay** (`today-widget`, thay widget "Quan trọng" cũ): ô ghi nhanh (Enter = thêm task
  hạn hôm nay, cột Todo; nút lịch mở form đủ ngày giờ) + 4 nhóm Quá hạn / Hôm nay / Quan trọng
  chưa có ngày / Sắp tới, gộp task và nhắc lặp lại (`utils/build-today-groups.ts`). Tick tròn đầu
  dòng = hoàn thành task / đánh dấu nhắc đã làm (bỏ tick được trong ngày).

- **Todo** (kanban): 4 cột Backlog / Todo / Doing / Done. **KHÔNG kéo-thả (drag & drop)** —
  di chuyển task giữa các cột **thủ công** bằng nút `‹ ›` trên từng card (`moveTask` theo
  `TASK_STATUS_ORDER`).
  Toolbar có 2 view **Board / Lịch**, nút **Cột** (ẩn/hiện cột), nút **Thêm task**. Modal
  task: mô tả, đánh dấu **Quan trọng**, **Phạm vi** (Tuần này / Tháng này) hoặc **ngày+giờ**
  hết hạn. Task mới mặc định cột **Todo**. View Board/Lịch được nhớ qua các tab. Trên
  lịch: bấm ô trống = thêm task ngày đó, bấm chip task = sửa task; task quan trọng (chưa
  done) hiện chip đỏ (`utils/calendar-chip-class.ts`).
- **Nhắc lặp lại** (reminders): lặp mỗi N ngày/tuần/tháng; tick "đã làm" đẩy sang lần kế,
  **toggle được** (bỏ tick khôi phục `previousDueDate`). Filter **Cả nhà / Tôi / Vợ / Con**, mặc định **Cả nhà**.
- **Thói quen** (habits, đầu cột phải): tick từng thói quen mỗi ngày + **một streak chung**.
  Ngày giữ được streak: có thói quen **Bắt buộc** (bật bằng nút * khi rê vào dòng) thì phải tick đủ
  các thói quen bắt buộc; không có thói quen bắt buộc thì chỉ cần tick 1 thói quen bất kỳ.
  Mỗi thói quen bỏ lỡ từ hôm qua trở về trước hiện badge đỏ **Miss X ngày** (số ngày bỏ lỡ liên
  tiếp, `countMissedDays`); tick hôm nay là badge mất. Đếm từ `createdAt` của thói quen, thói quen
  cũ (null) đếm từ ngày đầu tiên có trong `habitLog`. Khối streak trên đầu widget: số ngày liên tiếp,
  badge 10 cấp (`public/tiers/tier-1..10.png`, mốc 1/3/7/14/21/30/60/90/180/365 ngày,
  `constants/streak-tiers.ts`), kỷ lục, thanh tiến độ lên cấp kế. Thói quen xấu ghi dạng
  "Không …", tick = hôm nay giữ được. **Đứt chuỗi** (hôm qua thiếu, hôm nay chưa đủ, trước đó
  từng có ngày đủ) → cả trang xám (ảnh nền + nội dung) và banner đỏ trên cùng, tới khi tick đủ
  hôm nay. Logic thuần ở `habits/utils/streak.ts`; `completedDays` chốt ngày đủ lúc tick nên
  thêm thói quen mới không làm ngày cũ bị tính lại. Rename double-click / delete giữ nguyên.
- **Chế độ riêng tư** (nút **Ẩn** trên header hoặc **Alt+H**): mọi tab chỉ còn ảnh nền + giờ +
  nút "Hiện nội dung", không tên, không task/thói quen/nhắc, không banner streak. Lưu ở
  `settings.isPrivate` nên tab mới mở cũng ẩn và các tab đang mở tự đồng bộ. Trang không vẽ gì
  tới khi đọc xong settings để dữ liệu không lộ dù một khung hình (`dashboard-page.tsx`).
- **Cài đặt** (modal): tên hiển thị (`boardName`), theme **Sáng / Tối / Tự động** (auto =
  6h–17h sáng, còn lại tối, tự đổi mỗi phút), màu chủ đạo (accent), ảnh nền.

## Data model (các interface chính)

```ts
// features/todo/types/task.ts
type TaskStatus = "backlog" | "todo" | "doing" | "done";
type TaskScope = "week" | "month" | null;
type TaskView = "board" | "calendar";
interface Task {
  id: string; title: string; description: string;
  dueDate: string | null;   // "YYYY-MM-DD"
  dueTime: string | null;   // "HH:mm"
  status: TaskStatus; important: boolean; scope: TaskScope;
  createdAt: string; completedAt: string | null;
}

// features/reminders/types/reminder.ts
interface Reminder {
  id: string; title: string;
  person: "me" | "wife" | "child";
  interval: number; unit: "day" | "week" | "month";
  nextDueDate: string; lastCompletedDate: string | null;
  previousDueDate: string | null;   // để bỏ tick khôi phục đúng ngày
  createdAt: string;
}

// features/habits/types/habit.ts
interface Habit { id: string; name: string; }

// features/settings/types/settings.ts
type ThemeMode = "light" | "dark" | "auto";
interface Settings { boardName: string; theme: ThemeMode; accentColor: AccentColorKey; background: string; }
```

## Quy ước code (BẮT BUỘC — theo global CLAUDE.md của user)

- File component **kebab-case**, 1 file = 1 component. Rename trên macOS dùng `git mv`.
- Ưu tiên `interface` hơn `type`; props đặt tên `<Component>Props`; không inline type trong signature.
- className luôn dùng `cn()`, mỗi điều kiện 1 dòng. KHÔNG `.join(" ")` / ternary lồng.
- KHÔNG `<button>` thuần → dùng `Button` từ `src/components/button`.
- KHÔNG SVG inline → ưu tiên `lucide-react`; nếu thiếu thì tạo `src/components/icons/icon-xxx.tsx`.
- KHÔNG `React.FormEvent` (deprecated) → `onSubmit` dùng `React.SyntheticEvent<HTMLFormElement>`,
  `onChange` input dùng `React.ChangeEvent<HTMLInputElement>`.
- Barrel `index.ts` khai báo tên tường minh, không `export *`.
- **Không tự ý commit/push** — đợi user xác nhận.

## Trạng thái hiện tại (cập nhật 2026-08-19)

✅ Build pass, `tsc --noEmit` sạch. Đã là git repo (remote `origin`, nhánh `master`,
commit thẳng master theo thói quen repo). Đã có `README.md` cho người ngoài build & load.

Dashboard 4 widget: **Hôm nay**, **Todo** (Board/Lịch, tab Kế hoạch), **Nhắc lặp
lại**, **Thói quen** (streak), cùng **header lời chào + đồng hồ** và **Cài đặt**
(theme sáng/tối/tự động, accent, ảnh nền). Persist qua `chrome.storage.local`.

## Nợ kỹ thuật / điểm cần biết

- **Ẩn/hiện cột kanban** dùng `localStorage` trực tiếp + có **SVG inline** trong
  `todo-toolbar.tsx` (vi phạm quy ước "không SVG inline"). Do user tự viết ở commit
  trước, chưa refactor.
- **Ẩn/hiện cột lưu localStorage** nên KHÔNG đồng bộ theo cơ chế `create-storage` như
  các state khác; sẽ mất nếu Chrome dọn site data.

## TODO tiếp theo (tùy chọn)

- [ ] **Icon extension** — đã có `public/icons/*.png` cho UI, nhưng manifest chưa khai
      `"icons"` 16/48/128 cho khay extension.
- [ ] Dọn nợ kỹ thuật ở trên (localStorage → create-storage, bỏ SVG inline).
- [ ] (Xa hơn) kéo-thả sắp xếp task, sync đa máy (`chrome.storage.sync`), publish Web Store.
