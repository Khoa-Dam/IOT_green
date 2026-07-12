import { StyleSheet, Text, View } from "react-native";
import {
  colors,
  radius,
  spacing,
  toneColors,
  typography,
  type Tone,
} from "@/src/theme";
type MetricCardProps = {
  label: string;
  value: string;
  unit?: string;
  footnote: string;
  tone?: Tone;
};
export function MetricCard({
  label,
  value,
  unit,
  footnote,
  tone = "muted",
}: MetricCardProps) {
  const toneStyle = toneColors[tone];
  return (
    <View style={[styles.card, { borderColor: toneStyle.border }]}>
      <View style={styles.topRow}>
        <Text style={styles.label}>{label}</Text>
        <View
          style={[
            styles.dot,
            {
              backgroundColor: toneStyle.foreground,
              shadowColor: toneStyle.foreground,
            },
          ]}
        />
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{value}</Text>
        {unit ? <Text style={styles.unit}>{unit}</Text> : null}
      </View>
      <Text
        style={[styles.footnote, { color: toneStyle.foreground }]}
        numberOfLines={2}
      >
        {footnote}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    width: "48%",
    minHeight: 126,
    padding: spacing.md,
    borderWidth: 1,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  label: {
    flex: 1,
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    elevation: 2,
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 5,
    marginTop: spacing.md,
  },
  value: { color: colors.text, fontSize: 28, fontWeight: "900" },
  unit: {
    paddingBottom: 5,
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  footnote: {
    marginTop: spacing.sm,
    fontSize: typography.caption,
    fontWeight: "700",
  },
});
