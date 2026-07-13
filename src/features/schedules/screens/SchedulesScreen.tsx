import { StyleSheet, Text, View } from "react-native";

import { useAuthUserQuery } from "@/src/features/auth/hooks/queries/useAuthUserQuery";
import {
  useCreateScheduleMutation,
  useDeleteScheduleMutation,
  useToggleScheduleMutation,
} from "@/src/features/device/hooks/mutations/useScheduleMutations";
import { useSchedulesQuery } from "@/src/features/device/hooks/queries/useSchedulesQuery";
import { ScheduleCard } from "@/src/features/schedules/components/ScheduleCard";
import { ScheduleForm } from "@/src/features/schedules/components/ScheduleForm";
import { EmptyState } from "@/src/shared/components/EmptyState";
import { ErrorState } from "@/src/shared/components/ErrorState";
import { LoadingState } from "@/src/shared/components/LoadingState";
import { Screen } from "@/src/shared/components/Screen";
import { Section } from "@/src/shared/components/Section";
import { colors, spacing, typography } from "@/src/theme";

export function SchedulesScreen() {
  const { user } = useAuthUserQuery();
  const query = useSchedulesQuery();
  const createMutation = useCreateScheduleMutation(user?.email);
  const toggleMutation = useToggleScheduleMutation(user?.email);
  const deleteMutation = useDeleteScheduleMutation(user?.email);

  if (query.isLoading) return <LoadingState />;

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.kicker}>WATERING PLAN</Text>
        <Text style={styles.title}>Lịch tưới tự động</Text>
        <Text style={styles.subtitle}>
          Tạo lịch chạy bơm theo ngày, giờ và thời lượng tưới.
        </Text>
      </View>

      <Section title="Tạo lịch tưới">
        <ScheduleForm
          isPending={createMutation.isPending}
          onSubmit={(payload) => createMutation.mutate(payload)}
        />
        {createMutation.error ? (
          <ErrorState message={createMutation.error} />
        ) : null}
      </Section>

      <Section title="Lịch tưới">
        {query.error ? <ErrorState message={query.error} /> : null}
        {toggleMutation.error ? (
          <ErrorState message={toggleMutation.error} />
        ) : null}
        {deleteMutation.error ? (
          <ErrorState message={deleteMutation.error} />
        ) : null}
        <View style={{ gap: spacing.md }}>
          {query.data.length ? (
            query.data.map((schedule) => (
              <ScheduleCard
                key={schedule.id}
                onDelete={(item) =>
                  void deleteMutation
                    .mutate({ id: item.id, name: item.name })
                    .catch(() => undefined)
                }
                onToggle={(item) =>
                  void toggleMutation
                    .mutate({
                      id: item.id,
                      enabled: !item.enabled,
                      name: item.name,
                    })
                    .catch(() => undefined)
                }
                schedule={schedule}
              />
            ))
          ) : (
            <EmptyState
              title="Chưa có lịch tưới"
              message="Tạo lịch đầu tiên để ESP32 có thể tưới tự động."
            />
          )}
        </View>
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
    lineHeight: 21,
  },
});
