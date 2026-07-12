import { StyleSheet, Text, View } from "react-native";
import { DEVICE_ID } from "@/src/features/device/api/firebasePaths";
import { AppButton } from "@/src/shared/components/AppButton";
import { colors, radius, spacing, typography } from "@/src/theme";
export function AccountCard({
  email,
  onLogout,
  isLoggingOut,
}: {
  email?: string | null;
  onLogout: () => void;
  isLoggingOut?: boolean;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Tài khoản</Text>
      <Text style={styles.email}>{email ?? "Không xác định"}</Text>
      <Text style={styles.meta}>Thiết bị: {DEVICE_ID}</Text>
      <AppButton
        isLoading={isLoggingOut}
        onPress={onLogout}
        title="Đăng xuất"
        variant="secondary"
      />
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  label: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  email: {
    color: colors.text,
    fontSize: typography.heading,
    fontWeight: "900",
  },
  meta: { color: colors.textMuted, fontSize: typography.body },
});
