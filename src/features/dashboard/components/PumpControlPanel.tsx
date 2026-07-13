import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { usePumpCommandMutation } from "@/src/features/device/hooks/mutations/usePumpCommandMutation";
import type { DeviceMode, PumpState } from "@/src/features/device/types";
import { colors, radius, spacing, typography } from "@/src/theme";

type Props = {
  online: boolean;
  userEmail?: string | null;
  onVisualPumpChange?: (pump: PumpState) => void;
};

type Action = {
  title: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  mode: DeviceMode;
  pumpCommand: PumpState;
  type: "PUMP_ON" | "PUMP_OFF" | "MODE_AUTO";
  message: string;
};

const ACTIONS: Action[] = [
  {
    title: "Bật",
    icon: "power-settings-new",
    mode: "MANUAL",
    pumpCommand: "ON",
    type: "PUMP_ON",
    message: "Máy bơm được bật thủ công từ mobile",
  },
  {
    title: "Tắt",
    icon: "power-off",
    mode: "MANUAL",
    pumpCommand: "OFF",
    type: "PUMP_OFF",
    message: "Máy bơm được tắt thủ công từ mobile",
  },
  {
    title: "AUTO",
    icon: "autorenew",
    mode: "AUTO",
    pumpCommand: "OFF",
    type: "MODE_AUTO",
    message: "Chuyển hệ thống sang chế độ tự động từ mobile",
  },
];

export function PumpControlPanel({
  online,
  userEmail,
  onVisualPumpChange,
}: Props) {
  const mutation = usePumpCommandMutation(userEmail);
  const [notice, setNotice] = useState<string | null>(null);
  const [activeAction, setActiveAction] = useState<string | null>(null);

  async function runCommand(action: Action) {
    setActiveAction(action.title);
    setNotice(null);
    onVisualPumpChange?.(action.pumpCommand);

    if (!online) {
      setNotice("Đang chạy mô phỏng. ESP32 offline nên chưa gửi lệnh thật.");
      setActiveAction(null);
      return;
    }

    try {
      await mutation.mutate({
        mode: action.mode,
        pumpCommand: action.pumpCommand,
        type: action.type,
        message: action.message,
      });
      setNotice(`Đã gửi lệnh ${action.title}.`);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Không thể gửi lệnh.");
    } finally {
      setActiveAction(null);
    }
  }

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.title}>Điều khiển nhanh</Text>
        <Text style={styles.status}>
          {online ? "Gửi tới ESP32" : "Mô phỏng"}
        </Text>
      </View>
      <View style={styles.row}>
        {ACTIONS.map((action) => {
          const selected = activeAction === action.title;
          const isOn = action.pumpCommand === "ON";
          const isOff = action.title === "Tắt";
          return (
            <Pressable
              accessibilityRole="button"
              disabled={mutation.isPending}
              key={action.title}
              onPress={() => void runCommand(action)}
              style={({ pressed }) => [
                styles.action,
                isOn && styles.actionOn,
                isOff && styles.actionOff,
                selected && styles.actionSelected,
                pressed && styles.actionPressed,
                mutation.isPending && styles.actionDisabled,
              ]}
            >
              <MaterialIcons
                color={isOn || isOff ? colors.onColor : colors.text}
                name={action.icon}
                size={18}
              />
              <Text
                style={[
                  styles.actionText,
                  (isOn || isOff) && styles.actionTextOn,
                ]}
              >
                {action.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {notice ? <Text style={styles.notice}>{notice}</Text> : null}
      {mutation.error ? (
        <Text style={styles.error}>{mutation.error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.md,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: "900",
  },
  status: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  row: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  action: {
    flex: 1,
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  actionOn: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  actionOff: {
    borderColor: colors.danger,
    backgroundColor: colors.danger,
  },
  actionSelected: {
    borderColor: colors.water,
  },
  actionPressed: {
    transform: [{ scale: 0.98 }],
  },
  actionDisabled: {
    opacity: 0.6,
  },
  actionText: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: "900",
  },
  actionTextOn: {
    color: colors.onColor,
  },
  notice: {
    borderWidth: 1,
    borderColor: colors.infoBorder,
    borderRadius: radius.md,
    padding: spacing.sm,
    color: colors.info,
    backgroundColor: colors.infoSoft,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  error: {
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    borderRadius: radius.md,
    padding: spacing.sm,
    color: colors.danger,
    backgroundColor: colors.dangerSoft,
    fontSize: typography.caption,
    fontWeight: "800",
  },
});
