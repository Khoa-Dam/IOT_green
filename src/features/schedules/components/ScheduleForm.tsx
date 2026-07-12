import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { validateSchedule } from "@/src/features/device/utils/scheduleValidation";
import { AppButton } from "@/src/shared/components/AppButton";
import { AppTextInput } from "@/src/shared/components/AppTextInput";
import { ErrorState } from "@/src/shared/components/ErrorState";
import { colors, radius, spacing, typography } from "@/src/theme";

const dayOptions = [
  { label: "T2", value: 1 },
  { label: "T3", value: 2 },
  { label: "T4", value: 3 },
  { label: "T5", value: 4 },
  { label: "T6", value: 5 },
  { label: "T7", value: 6 },
  { label: "CN", value: 7 },
];

type SchedulePayload = NonNullable<
  ReturnType<typeof validateSchedule>["value"]
>;

type Props = {
  onSubmit: (payload: SchedulePayload) => Promise<void>;
  isPending?: boolean;
};

export function ScheduleForm({ onSubmit, isPending }: Props) {
  const [name, setName] = useState("Tưới sáng");
  const [time, setTime] = useState("06:30");
  const [duration, setDuration] = useState("30");
  const [days, setDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [error, setError] = useState<string | null>(null);

  function toggleDay(day: number) {
    setDays((current) =>
      current.includes(day)
        ? current.filter((item) => item !== day)
        : [...current, day].sort((a, b) => a - b),
    );
  }

  async function handleSubmit() {
    const result = validateSchedule({
      name,
      time,
      duration,
      days,
      enabled: true,
    });
    if (!result.value) {
      setError(result.error ?? "Dữ liệu lịch tưới không hợp lệ.");
      return;
    }
    setError(null);
    await onSubmit(result.value);
    setName("");
  }

  return (
    <View style={styles.form}>
      {error ? <ErrorState message={error} /> : null}
      <AppTextInput
        label="Tên lịch"
        onChangeText={setName}
        placeholder="Tưới sáng"
        value={name}
      />
      <View style={styles.twoColumns}>
        <AppTextInput
          label="Giờ"
          onChangeText={setTime}
          placeholder="06:30"
          style={styles.inlineInput}
          value={time}
        />
        <AppTextInput
          keyboardType="number-pad"
          label="Giây"
          onChangeText={setDuration}
          placeholder="30"
          style={styles.inlineInput}
          value={duration}
        />
      </View>
      <View style={styles.days}>
        {dayOptions.map((day) => {
          const active = days.includes(day.value);
          return (
            <Pressable
              key={day.value}
              onPress={() => toggleDay(day.value)}
              style={[styles.day, active && styles.dayActive]}
            >
              <Text style={[styles.dayText, active && styles.dayTextActive]}>
                {day.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <AppButton
        isLoading={isPending}
        onPress={() =>
          handleSubmit().catch((nextError) => setError(nextError.message))
        }
        title="Thêm lịch tưới"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
  },
  twoColumns: { flexDirection: "row", gap: spacing.md },
  inlineInput: { flex: 1 },
  days: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  day: {
    minWidth: 42,
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
  },
  dayActive: { borderColor: colors.primary, backgroundColor: colors.primary },
  dayText: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  dayTextActive: { color: colors.onColor },
});
