import { Pressable, StyleSheet, Text, View } from "react-native";

import type { HistoryRange } from "@/src/features/device/utils/metrics";
import { colors, radius, spacing, typography } from "@/src/theme";

const options: { label: string; value: HistoryRange }[] = [
  { label: "24h", value: "24h" },
  { label: "7 ngày", value: "7d" },
  { label: "30 ngày", value: "30d" },
  { label: "Tất cả", value: "all" },
];

export function HistoryFilterBar({
  value,
  onChange,
}: {
  value: HistoryRange;
  onChange: (range: HistoryRange) => void;
}) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[styles.item, active && styles.active]}
          >
            <Text style={[styles.text, active && styles.activeText]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.xs,
    backgroundColor: colors.surface,
  },
  item: {
    flex: 1,
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
  },
  active: { backgroundColor: colors.primary },
  text: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  activeText: { color: colors.onColor },
});
