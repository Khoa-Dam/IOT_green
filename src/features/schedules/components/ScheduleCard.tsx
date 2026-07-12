import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";

import type { Schedule } from "@/src/features/device/types";
import {
  formatScheduleDays,
  getScheduleDuration,
  getScheduleTime,
} from "@/src/features/device/utils/formatDevice";
import { AppButton } from "@/src/shared/components/AppButton";
import { colors, radius, spacing, typography } from "@/src/theme";

type Props = {
  schedule: Schedule;
  onToggle: (schedule: Schedule) => void;
  onDelete: (schedule: Schedule) => void;
};

export function ScheduleCard({ schedule, onToggle, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false);
  const enabled = Boolean(schedule.enabled);

  return (
    <View style={[styles.card, enabled && styles.cardEnabled]}>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <MaterialIcons
            color={enabled ? colors.primary : colors.textMuted}
            name="water-drop"
            size={20}
          />
        </View>
        <View style={styles.main}>
          <Text style={styles.title}>{schedule.name ?? "Lịch tưới"}</Text>
          <Text style={styles.meta}>
            {getScheduleTime(schedule)} · {getScheduleDuration(schedule)} giây
          </Text>
        </View>
        <Switch onValueChange={() => onToggle(schedule)} value={enabled} />
      </View>

      <Text style={styles.days}>{formatScheduleDays(schedule.days)}</Text>

      {confirming ? (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmText}>Xóa lịch tưới này?</Text>
          <View style={styles.confirmActions}>
            <Pressable
              onPress={() => setConfirming(false)}
              style={styles.smallAction}
            >
              <Text style={styles.smallActionText}>Hủy</Text>
            </Pressable>
            <Pressable
              onPress={() => onDelete(schedule)}
              style={[styles.smallAction, styles.deleteAction]}
            >
              <Text style={[styles.smallActionText, styles.deleteActionText]}>
                Xóa
              </Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <AppButton
          onPress={() => setConfirming(true)}
          title="Xóa lịch"
          variant="secondary"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
  },
  cardEnabled: {
    borderColor: colors.successBorder,
  },
  header: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  iconBox: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  main: { flex: 1, gap: 3 },
  title: {
    color: colors.text,
    fontSize: typography.subheading,
    fontWeight: "900",
  },
  meta: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  days: {
    color: colors.textSubtle,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  confirmBox: {
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    borderRadius: radius.lg,
    padding: spacing.md,
    backgroundColor: colors.dangerSoft,
  },
  confirmText: {
    color: colors.danger,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  confirmActions: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  smallAction: {
    flex: 1,
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  deleteAction: {
    borderColor: colors.danger,
    backgroundColor: colors.danger,
  },
  smallActionText: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  deleteActionText: {
    color: colors.onColor,
  },
});
