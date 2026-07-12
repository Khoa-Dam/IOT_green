import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/src/theme";
export function LoadingState({
  message = "Đang tải dữ liệu...",
}: {
  message?: string;
}) {
  return (
    <View style={styles.box}>
      <ActivityIndicator color={colors.primary} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  box: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    paddingVertical: spacing.xxl,
    backgroundColor: colors.background,
  },
  text: { color: colors.textMuted, fontSize: 14, fontWeight: "700" },
});
