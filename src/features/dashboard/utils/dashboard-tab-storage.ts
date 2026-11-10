import { createStorage } from "../../../utils/create-storage";
import { DASHBOARD_TAB_STORAGE_KEY } from "../constants/storage-keys";
import type { DashboardTab } from "../types/dashboard";

// Nhớ tab Hôm nay / Kế hoạch đang chọn để mở tab mới vẫn giữ nguyên.
export const dashboardTabStorage = createStorage<DashboardTab>(
  DASHBOARD_TAB_STORAGE_KEY,
  "today",
);
