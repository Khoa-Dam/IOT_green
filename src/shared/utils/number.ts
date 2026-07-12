export function numericOrNull(value: unknown) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
}
export function formatNumber(value: unknown, suffix = "") {
  const numeric = numericOrNull(value);
  if (numeric == null) return "--";
  return `${numeric.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}${suffix}`;
}
