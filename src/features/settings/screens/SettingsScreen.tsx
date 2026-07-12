import { Alert } from "react-native";
import { useLogoutMutation } from "@/src/features/auth/hooks/mutations/useLogoutMutation";
import { useAuthUserQuery } from "@/src/features/auth/hooks/queries/useAuthUserQuery";
import { AccountCard } from "@/src/features/settings/components/AccountCard";
import { ErrorState } from "@/src/shared/components/ErrorState";
import { Screen } from "@/src/shared/components/Screen";
import { Section } from "@/src/shared/components/Section";
export function SettingsScreen() {
  const { user } = useAuthUserQuery();
  const logoutMutation = useLogoutMutation();
  return (
    <Screen>
      <Section title="Cài đặt">
        {logoutMutation.error ? (
          <ErrorState message={logoutMutation.error} />
        ) : null}
        <AccountCard
          email={user?.email}
          isLoggingOut={logoutMutation.isPending}
          onLogout={() =>
            logoutMutation
              .mutate()
              .catch((error) => Alert.alert("Lỗi Firebase", error.message))
          }
        />
      </Section>
    </Screen>
  );
}
