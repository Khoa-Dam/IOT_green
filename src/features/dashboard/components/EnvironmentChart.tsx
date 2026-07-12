import { StyleSheet, Text, View } from "react-native";

import type { HistoryRecord } from "@/src/features/device/types";
import { normalizeTimestamp } from "@/src/shared/utils/date";
import { numericOrNull } from "@/src/shared/utils/number";
import { colors, radius, spacing, typography } from "@/src/theme";

type Props = {
  records: HistoryRecord[];
  isLoading?: boolean;
};

type ChartPoint = {
  id: string;
  label: string;
  temperature: number | null;
  airHumidity: number | null;
};

const MAX_POINTS = 8;

export function EnvironmentChart({ records, isLoading = false }: Props) {
  const points = buildPoints(records);
  const latest = points.at(-1);

  if (isLoading) {
    return (
      <View style={styles.card}>
        <ChartHeader />
        <Text style={styles.emptyText}>Đang tải dữ liệu biểu đồ...</Text>
      </View>
    );
  }

  if (points.length < 2) {
    return (
      <View style={styles.card}>
        <ChartHeader />
        <Text style={styles.emptyText}>
          Chưa có đủ lịch sử để vẽ nhiệt độ và độ ẩm không khí.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <ChartHeader
        humidity={latest?.airHumidity}
        temperature={latest?.temperature}
      />

      <View style={styles.legendRow}>
        <Legend color={colors.warning} label="Nhiệt độ" />
        <Legend color={colors.water} label="Độ ẩm KK" />
      </View>

      <View style={styles.plot}>
        {points.map((point) => (
          <View key={point.id} style={styles.column}>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.bar,
                  styles.temperatureBar,
                  { height: `${scaleTemperature(point.temperature)}%` },
                ]}
              />
              <View
                style={[
                  styles.bar,
                  styles.humidityBar,
                  { height: `${scaleHumidity(point.airHumidity)}%` },
                ]}
              />
            </View>
            <Text numberOfLines={1} style={styles.axisLabel}>
              {point.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function ChartHeader({
  temperature,
  humidity,
}: {
  temperature?: number | null;
  humidity?: number | null;
}) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.kicker}>HISTORY</Text>
        <Text style={styles.title}>Môi trường</Text>
      </View>
      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          {temperature == null ? "--" : `${temperature.toFixed(1)}°C`}
        </Text>
        <Text style={styles.summaryMuted}>
          {humidity == null ? "--" : `${humidity.toFixed(0)}%`}
        </Text>
      </View>
    </View>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legend}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

function buildPoints(records: HistoryRecord[]): ChartPoint[] {
  return records
    .filter((record) => record.isDemo !== true)
    .slice(0, MAX_POINTS)
    .reverse()
    .map((record, index) => ({
      id: record.id || String(index),
      label: formatShortTime(record.timestamp),
      temperature: numericOrNull(record.temperature),
      airHumidity: numericOrNull(record.airHumidity),
    }));
}

function scaleTemperature(value: number | null) {
  if (value == null) return 4;
  return clamp(((value - 10) / 35) * 100, 8, 100);
}

function scaleHumidity(value: number | null) {
  if (value == null) return 4;
  return clamp(value, 8, 100);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function formatShortTime(value: unknown) {
  const timestamp = normalizeTimestamp(value);
  if (!timestamp) return "--";
  return new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.lg,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  kicker: {
    color: colors.water,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  title: {
    marginTop: 2,
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: "900",
  },
  summary: {
    alignItems: "flex-end",
  },
  summaryText: {
    color: colors.warning,
    fontSize: typography.subheading,
    fontWeight: "900",
  },
  summaryMuted: {
    color: colors.water,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  legendRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  legend: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  plot: {
    height: 156,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  column: {
    flex: 1,
    alignItems: "center",
    gap: spacing.xs,
  },
  barTrack: {
    height: 118,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 3,
  },
  bar: {
    width: 8,
    minHeight: 4,
    borderRadius: 8,
  },
  temperatureBar: {
    backgroundColor: colors.warning,
  },
  humidityBar: {
    backgroundColor: colors.water,
  },
  axisLabel: {
    maxWidth: 42,
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: "700",
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: typography.body,
    lineHeight: 20,
  },
});
