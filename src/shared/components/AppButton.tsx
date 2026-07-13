import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { colors, radius, spacing } from "@/src/theme";
type AppButtonProps = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  disabled?: boolean;
  isLoading?: boolean;
};
export function AppButton({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  isLoading = false,
}: AppButtonProps) {
  const isDisabled = disabled || isLoading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        (pressed || isDisabled) && styles.disabled,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator
          color={
            variant === "secondary" || variant === "ghost"
              ? colors.primary
              : "#ffffff"
          }
        />
      ) : (
        <Text
          style={[
            styles.text,
            (variant === "secondary" || variant === "ghost") && styles.darkText,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    borderRadius: radius.xl,
  },
  primary: { backgroundColor: colors.primary },
  secondary: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceMuted,
  },
  danger: { backgroundColor: colors.danger },
  ghost: { backgroundColor: "transparent" },
  disabled: { opacity: 0.55 },
  text: { color: colors.onColor, fontSize: 15, fontWeight: "900" },
  darkText: { color: colors.text },
});
