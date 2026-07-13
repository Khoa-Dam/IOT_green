import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useLogoutMutation } from "@/src/features/auth/hooks/mutations/useLogoutMutation";
import { useAuthUserQuery } from "@/src/features/auth/hooks/queries/useAuthUserQuery";
import { AccountCard } from "@/src/features/settings/components/AccountCard";
import { ErrorState } from "@/src/shared/components/ErrorState";
import { Screen } from "@/src/shared/components/Screen";
import { Section } from "@/src/shared/components/Section";
import { colors, spacing, typography } from "@/src/theme";

export function SettingsScreen() {
  const { user } = useAuthUserQuery();
  const logoutMutation = useLogoutMutation();
  const [error, setError] = useState<string | null>(null);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.kicker}>ACCOUNT</Text>
        <Text style={styles.title}>Cài đặt</Text>
        <Text style={styles.subtitle}>Quản lý phiên đăng nhập Firebase.</Text>
      </View>

      <Section title="Cài đặt">
        {logoutMutation.error ? (
          <ErrorState message={logoutMutation.error} />
        ) : null}
        {error ? <ErrorState message={error} /> : null}
        <AccountCard
          email={user?.email}
          isLoggingOut={logoutMutation.isPending}
          onLogout={() =>
            logoutMutation
              .mutate()
              .catch((nextError) =>
                setError(
                  nextError instanceof Error
                    ? nextError.message
                    : "Không thể đăng xuất.",
                ),
              )
          }
        />
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.xs },
  kicker: {
    color: colors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  title: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: "900",
    letterSpacing: 0,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: typography.body,
  },
});
