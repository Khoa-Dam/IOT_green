import {
  MAX_DURATION_SECONDS,
  MIN_DURATION_SECONDS,
} from "@/src/features/device/api/firebasePaths";

export type ScheduleFormValues = {
  name: string;
  time: string;
  duration: string;
  days: number[];
  enabled: boolean;
};
export type SchedulePayload = {
  name: string;
  time: string;
  duration: number;
  days: number[];
  enabled: boolean;
};
export function normalizeDays(days: unknown) {
  return (Array.isArray(days) ? days : [])
    .map(Number)
    .filter((day) => Number.isInteger(day) && day >= 1 && day <= 7)
    .sort((a, b) => a - b);
}
export function validateSchedule(values: ScheduleFormValues): {
  value?: SchedulePayload;
  error?: string;
} {
  const name = values.name.trim();
  const time = values.time.trim();
  const duration = Number(values.duration);
  const days = normalizeDays(values.days);
  if (!name) return { error: "Vui lòng nhập tên lịch." };
  if (!/^([01]?\d|2[0-3]):[0-5]\d$/.test(time))
    return { error: "Thời gian phải có dạng HH:mm." };
  if (
    !Number.isInteger(duration) ||
    duration < MIN_DURATION_SECONDS ||
    duration > MAX_DURATION_SECONDS
  )
    return {
      error: `Thời lượng phải từ ${MIN_DURATION_SECONDS} đến ${MAX_DURATION_SECONDS} giây.`,
    };
  if (!days.length)
    return { error: "Vui lòng chọn ít nhất một ngày trong tuần." };
  return {
    value: { name, time, duration, days, enabled: Boolean(values.enabled) },
  };
}
