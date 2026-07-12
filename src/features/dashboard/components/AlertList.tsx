import { StyleSheet, Text, View } from "react-native";

import type { DeviceAlert } from "@/src/features/device/utils/metrics";
import { EmptyState } from "@/src/shared/components/EmptyState";
import { colors, radius, spacing, toneColors } from "@/src/theme";

export function AlertList({ alerts }: { alerts: DeviceAlert[] }) {
  if (!alerts.length)
    return (
      <EmptyState
        title="Hệ thống ổn định"
        message="Chưa có cảnh báo mới từ dữ liệu hiện tại."
      />
    );

  return (
    <View style={styles.list}>
      {alerts.map((alert) => {
        const tone = toneColors[alert.tone];
        return (
          <View
            key={alert.message}
            style={[styles.row, { borderColor: tone.border }]}
          >
            <View style={[styles.dot, { backgroundColor: tone.foreground }]} />
            <Text style={styles.text}>{alert.message}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    borderWidth: 1,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  dot: { width: 10, height: 10, borderRadius: 5 },
  text: { flex: 1, color: colors.text, fontSize: 14, lineHeight: 20 },
});
