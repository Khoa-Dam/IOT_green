import { Redirect, type Href } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { isFirebaseConfigured, missingRequiredEnv } from "@/src/config/env";
import { useLoginMutation } from "@/src/features/auth/hooks/mutations/useLoginMutation";
import { useAuthUserQuery } from "@/src/features/auth/hooks/queries/useAuthUserQuery";
import { AppButton } from "@/src/shared/components/AppButton";
import { AppTextInput } from "@/src/shared/components/AppTextInput";
import { ErrorState } from "@/src/shared/components/ErrorState";
import { LoadingState } from "@/src/shared/components/LoadingState";
import { Screen } from "@/src/shared/components/Screen";
import { colors, radius, spacing, typography } from "@/src/theme";
const APP_HOME_ROUTE = "/(app)/(tabs)" as Href;

export function LoginScreen() {
  const { user, isCheckingAuth } = useAuthUserQuery();
  const loginMutation = useLoginMutation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  if (isCheckingAuth)
    return <LoadingState message="Đang kiểm tra phiên đăng nhập..." />;
  if (user) return <Redirect href={APP_HOME_ROUTE} />;
  const canSubmit =
    isFirebaseConfigured &&
    email.trim().length > 0 &&
    password.length > 0 &&
    !loginMutation.isPending;
  return (
    <Screen scroll={false} contentStyle={styles.screen}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboard}
      >
        <View style={styles.brandBlock}>
          <Text style={styles.eyebrow}>Automated Tree System</Text>
          <Text style={styles.title}>Theo dõi tưới cây từ Firebase</Text>
          <Text style={styles.subtitle}>
            Đăng nhập bằng tài khoản có quyền đọc/ghi Realtime Database.
          </Text>
        </View>
        {!isFirebaseConfigured ? (
          <ErrorState
            message={`Thiếu cấu hình Firebase: ${missingRequiredEnv.join(", ")}`}
          />
        ) : null}
        {loginMutation.error ? (
          <ErrorState message={loginMutation.error} />
        ) : null}
        <View style={styles.form}>
          <AppTextInput
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            label="Email"
            onChangeText={setEmail}
            placeholder="user@example.com"
            value={email}
          />
          <AppTextInput
            label="Mật khẩu"
            onChangeText={setPassword}
            placeholder="Mật khẩu Firebase"
            secureTextEntry
            value={password}
          />
          <AppButton
            disabled={!canSubmit}
            isLoading={loginMutation.isPending}
            onPress={() =>
              loginMutation.mutate({ email, password }).catch(() => undefined)
            }
            title="Đăng nhập"
          />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: "center" },
  keyboard: { gap: spacing.xl },
  brandBlock: { gap: spacing.sm },
  eyebrow: {
    color: colors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "900",
    lineHeight: 40,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: typography.subheading,
    lineHeight: 23,
  },
  form: {
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.lg,
    backgroundColor: colors.surface,
  },
});
