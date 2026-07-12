import { StyleSheet, Text, View } from "react-native";

import type { ActivityLog } from "@/src/features/device/types";
import { EmptyState } from "@/src/shared/components/EmptyState";
import { formatTimestamp } from "@/src/shared/utils/date";
import { colors, radius, spacing, typography } from "@/src/theme";

export function RecentActivityList({ logs }: { logs: ActivityLog[] }) {
  if (!logs.length)
    return (
      <EmptyState
        title="Chưa có hoạt động"
        message="Hoạt động điều khiển và lịch tưới sẽ hiển thị ở đây."
      />
    );

  return (
    <View style={styles.list}>
      {logs.map((log) => (
        <View key={log.id} style={styles.row}>
          <Text style={styles.title}>
            {log.message ?? "Hoạt động hệ thống"}
          </Text>
          <Text style={styles.meta}>
            {formatTimestamp(log.createdAt)} · {log.userEmail ?? "Hệ thống"}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  row: {
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  title: { color: colors.text, fontSize: typography.body, fontWeight: "800" },
  meta: { marginTop: 4, color: colors.textMuted, fontSize: typography.caption },
});
