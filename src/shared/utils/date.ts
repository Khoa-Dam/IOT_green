export function pad2(value: number | string) {
  return String(value).padStart(2, "0");
}
export function normalizeTimestamp(value: unknown) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) return null;
  return numeric < 10000000000 ? numeric * 1000 : numeric;
}
export function formatTimestamp(value: unknown) {
  const milliseconds = normalizeTimestamp(value);
  if (!milliseconds) return "--";
  const date = new Date(milliseconds);
  if (Number.isNaN(date.getTime())) return "--";
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}
export function formatTime(hour: number, minute: number) {
  return `${pad2(hour)}:${pad2(minute)}`;
}
