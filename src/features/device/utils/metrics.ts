import type {
  DeviceStatus,
  HistoryRecord,
  SensorData,
} from "@/src/features/device/types";
import { THRESHOLDS } from "@/src/features/device/utils/thresholds";
import { normalizeTimestamp } from "@/src/shared/utils/date";
import { numericOrNull } from "@/src/shared/utils/number";
import type { Tone } from "@/src/theme";

export type Classification = { label: string; tone: Tone };
export type DeviceAlert = { tone: Tone; message: string };
export type HistoryRange = "24h" | "7d" | "30d" | "all";

export function classifyTemperature(temperature: unknown): Classification {
  const value = numericOrNull(temperature);
  if (value == null) return { label: "Chưa có dữ liệu", tone: "muted" };
  if (value > THRESHOLDS.temperatureHigh)
    return { label: "Cao", tone: "warning" };
  if (value < THRESHOLDS.temperatureLow) return { label: "Thấp", tone: "info" };
  return { label: "Bình thường", tone: "success" };
}

export function classifySoilMoisture(soilMoisture: unknown): Classification {
  const value = numericOrNull(soilMoisture);
  if (value == null) return { label: "Chưa có dữ liệu", tone: "muted" };
  if (value < THRESHOLDS.soilDry) return { label: "Khô", tone: "warning" };
  if (value > THRESHOLDS.soilWet) return { label: "Ẩm", tone: "info" };
  return { label: "Bình thường", tone: "success" };
}

export function isDeviceOnline(status: DeviceStatus = {}, now = Date.now()) {
  const lastSeen = normalizeTimestamp(status.lastSeen);
  return (
    Boolean(status.online) &&
    lastSeen != null &&
    now - lastSeen <= THRESHOLDS.staleDataMs
  );
}

export function isDeviceStale(status: DeviceStatus = {}, now = Date.now()) {
  const lastSeen = normalizeTimestamp(status.lastSeen);
  return lastSeen == null || now - lastSeen > THRESHOLDS.staleDataMs;
}

export function buildAlerts({
  sensors,
  status,
  online,
}: {
  sensors: SensorData;
  status: DeviceStatus;
  online: boolean;
}) {
  const alerts: DeviceAlert[] = [];
  const soil = numericOrNull(sensors.soilMoisture);
  const temp = numericOrNull(sensors.temperature);

  if (soil != null && soil < THRESHOLDS.soilDry)
    alerts.push({
      tone: "warning",
      message: "Đất đang khô, hệ thống nên được tưới.",
    });

  if (soil != null && soil > THRESHOLDS.soilVeryWet)
    alerts.push({
      tone: "info",
      message: "Đất đang quá ẩm, nên tạm dừng tưới.",
    });

  if (temp != null && temp > THRESHOLDS.temperatureHigh)
    alerts.push({ tone: "warning", message: "Nhiệt độ môi trường đang cao." });

  if (!online)
    alerts.push({
      tone: "danger",
      message: "ESP32 đang offline hoặc dữ liệu đã cũ.",
    });

  if (isDeviceStale(status))
    alerts.push({
      tone: "warning",
      message: "Dữ liệu lastSeen không hợp lệ hoặc đã quá 30 giây.",
    });

  return alerts;
}

export function filterHistoryByRange(
  records: HistoryRecord[],
  range: HistoryRange,
  now = Date.now(),
) {
  if (range === "all") return records;
  const durations = { "24h": 86400000, "7d": 604800000, "30d": 2592000000 };
  return records.filter((record) => {
    const timestamp = normalizeTimestamp(record.timestamp);
    return timestamp != null && now - timestamp <= durations[range];
  });
}
