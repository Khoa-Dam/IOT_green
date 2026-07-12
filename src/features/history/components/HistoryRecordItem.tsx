import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { StyleSheet, Text, View } from "react-native";

import type { HistoryRecord } from "@/src/features/device/types";
import { formatTimestamp } from "@/src/shared/utils/date";
import { formatNumber } from "@/src/shared/utils/number";
import { colors, radius, spacing, typography } from "@/src/theme";

export function HistoryRecordItem({ record }: { record: HistoryRecord }) {
  const pump = String(record.pump ?? "--").toUpperCase();
  const pumpOn = pump === "ON";

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <MaterialIcons
            color={pumpOn ? colors.primary : colors.textMuted}
            name={pumpOn ? "water-drop" : "history"}
            size={20}
          />
        </View>
        <View style={styles.main}>
          <Text style={styles.title}>{formatTimestamp(record.timestamp)}</Text>
          <Text style={styles.meta}>{record.mode ?? "AUTO"}</Text>
        </View>
        <Text style={[styles.badge, pumpOn ? styles.on : styles.off]}>
          {pump}
        </Text>
      </View>

      <View style={styles.metrics}>
        <Metric label="Nhiệt" value={formatNumber(record.temperature, "°C")} />
        <Metric label="KK" value={formatNumber(record.airHumidity, "%")} />
        <Metric label="Đất" value={formatNumber(record.soilMoisture, "%")} />
      </View>
    </View>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.md,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  iconBox: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  main: { flex: 1, gap: 3 },
  title: { color: colors.text, fontSize: typography.body, fontWeight: "900" },
  meta: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  badge: {
    overflow: "hidden",
    minWidth: 54,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    textAlign: "center",
    fontSize: typography.caption,
    fontWeight: "900",
  },
  on: { color: colors.success, backgroundColor: colors.successSoft },
  off: { color: colors.textMuted, backgroundColor: colors.surfaceMuted },
  metrics: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  metric: {
    flex: 1,
    borderRadius: radius.md,
    padding: spacing.sm,
    backgroundColor: colors.surfaceMuted,
  },
  metricLabel: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: "900",
  },
  metricValue: {
    marginTop: 2,
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: "900",
  },
});
