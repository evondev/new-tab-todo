import { Settings } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { Button } from "../../../components/button";
import { SegmentedControl } from "../../../components/segmented-control";
import { useLocalState } from "../../../hooks/use-local-state";
import { cn } from "../../../utils/cn";
import { HabitsWidget, StreakBrokenBanner } from "../../habits/components";
import { useHabits } from "../../habits/hooks/use-habits";
import { RemindersWidget } from "../../reminders/components";
import { useSettings } from "../../settings/hooks/use-settings";
import { TodoWidget } from "../../todo/components";
import GreetingHeader from "../components/greeting-header";
import TodayWidget from "../components/today-widget";
import { DASHBOARD_TAB_OPTIONS } from "../constants/dashboard-tabs";
import type { DashboardTab } from "../types/dashboard";
import { dashboardTabStorage } from "../utils/dashboard-tab-storage";

const SettingsModal = lazy(() =>
  import("../../settings/components/settings-modal").then((module) => ({
    default: module.default,
  })),
);

export default function DashboardPage() {
  const { settings, updateSettings } = useSettings();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [tab, setTab, isTabLoading] = useLocalState<DashboardTab>(
    dashboardTabStorage,
    "today",
  );

  const { streak } = useHabits();

  const isPlainBackground = settings.background === "none";

  return (
    <div className="flex min-h-screen w-full flex-col p-3">
      {/* Đứt chuỗi streak: ảnh nền và cả trang chuyển xám, chỉ banner còn màu. */}
      {streak.isBroken && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 backdrop-brightness-90 backdrop-grayscale"
          />
          <StreakBrokenBanner streak={streak} />
        </>
      )}

      <div
        className={cn(
          "flex flex-1 flex-col rounded-3xl p-3 ring-1 ring-border-card backdrop-blur-xl transition-[filter] duration-500 sm:p-4",
          isPlainBackground ? "bg-surface/90" : "bg-surface/55",
          streak.isBroken && "grayscale",
        )}
      >
        <header className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-3xl bg-surface p-2 pl-4 ring-1 ring-border-card sm:rounded-full">
          <GreetingHeader name={settings.boardName} />
          <div className="flex items-center gap-2">
            <SegmentedControl
              options={DASHBOARD_TAB_OPTIONS}
              value={tab}
              onChange={setTab}
            />
            <Button
              variant="ghost"
              aria-label="Cài đặt"
              className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 sm:px-3"
              onClick={() => setIsSettingsOpen(true)}
            >
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Cài đặt</span>
            </Button>
          </div>
        </header>

        {/* Chờ đọc tab đã lưu xong mới vẽ, để không chớp tab Hôm nay rồi mới sang Kế hoạch. */}
        {!isTabLoading && tab === "plan" && (
          <div className="grid flex-1 grid-cols-1 gap-3">
            <TodoWidget />
          </div>
        )}

        {/* Lưới giãn hết chiều cao khung: hai cột chạm đáy, không hở nền phía dưới. */}
        {!isTabLoading && tab === "today" && (
          <div className="grid flex-1 grid-cols-1 gap-3 lg:grid-cols-3">
            <TodayWidget className="lg:col-span-2" />
            <div className="flex min-w-0 flex-col gap-3">
              <HabitsWidget />
              <RemindersWidget className="flex-1" />
            </div>
          </div>
        )}
      </div>

      <Suspense>
        <SettingsModal
          open={isSettingsOpen}
          onOpenChange={setIsSettingsOpen}
          settings={settings}
          onChange={updateSettings}
        />
      </Suspense>
    </div>
  );
}
