import type {
  DeviceControl,
  DeviceStatus,
  Schedule,
} from "@/src/features/device/types";
import { formatTime } from "@/src/shared/utils/date";

export const WEEKDAY_LABELS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
export function getActualMode(
  status: DeviceStatus = {},
  control: DeviceControl = {},
) {
  return String(status.mode ?? control.mode ?? "--").toUpperCase();
}
export function getActualPump(status: DeviceStatus = {}) {
  return String(status.pump ?? "--").toUpperCase();
}
export function getScheduleTime(schedule: Schedule) {
  if (schedule.time) return schedule.time;
  return formatTime(Number(schedule.hour) || 0, Number(schedule.minute) || 0);
}
export function getScheduleDuration(schedule: Schedule) {
  return Number(schedule.duration ?? schedule.durationSeconds ?? 0);
}
export function formatScheduleDays(days?: number[]) {
  const normalized = Array.isArray(days)
    ? days.map(Number).filter((day) => day >= 0 && day <= 7)
    : [];
  if (!normalized.length) return "Chưa chọn ngày";
  return normalized
    .map((day) => WEEKDAY_LABELS[day === 7 ? 0 : day] ?? `T${day}`)
    .join(", ");
}
