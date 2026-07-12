import { StyleSheet, Text, View } from "react-native";

import type {
  DeviceControl,
  DeviceStatus,
  SensorData,
} from "@/src/features/device/types";
import {
  getActualMode,
  getActualPump,
} from "@/src/features/device/utils/formatDevice";
import { formatTimestamp } from "@/src/shared/utils/date";
import { colors, radius, spacing, typography } from "@/src/theme";

type Props = {
  sensors: SensorData;
  status: DeviceStatus;
  control: DeviceControl;
  online: boolean;
};

export function DeviceStatusCard({ sensors, status, control, online }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>ESP32</Text>
          <Text style={styles.title}>
            {online ? "Đang kết nối" : "Mất kết nối"}
          </Text>
        </View>
        <View
          style={[
            styles.badge,
            online ? styles.badgeOnline : styles.badgeOffline,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              online ? styles.onlineText : styles.offlineText,
            ]}
          >
            {getActualPump(status)}
          </Text>
        </View>
      </View>

      <View style={styles.grid}>
        <InfoRow label="Chế độ" value={getActualMode(status, control)} />
        <InfoRow
          label="Cập nhật"
          value={formatTimestamp(status.lastSeen || sensors.updatedAt)}
        />
        <InfoRow label="Firmware" value={status.firmwareVersion ?? "--"} />
        <InfoRow
          label="Chạy tối đa"
          value={control.maxRunSeconds ? `${control.maxRunSeconds}s` : "--"}
        />
      </View>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  eyebrow: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  title: {
    marginTop: 2,
    color: colors.text,
    fontSize: typography.subheading,
    fontWeight: "900",
  },
  badge: {
    minWidth: 72,
    alignItems: "center",
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  badgeOnline: {
    borderColor: colors.successBorder,
    backgroundColor: colors.successSoft,
  },
  badgeOffline: {
    borderColor: colors.dangerBorder,
    backgroundColor: colors.dangerSoft,
  },
  badgeText: {
    fontSize: typography.caption,
    fontWeight: "900",
  },
  onlineText: { color: colors.success },
  offlineText: { color: colors.danger },
  grid: { gap: spacing.sm },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  infoLabel: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  infoValue: {
    flex: 1,
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: "900",
    textAlign: "right",
  },
});
