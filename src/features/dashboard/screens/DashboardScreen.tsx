import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useAuthUserQuery } from "@/src/features/auth/hooks/queries/useAuthUserQuery";
import { AlertList } from "@/src/features/dashboard/components/AlertList";
import { DeviceStatusCard } from "@/src/features/dashboard/components/DeviceStatusCard";
import { EnvironmentChart } from "@/src/features/dashboard/components/EnvironmentChart";
import { IrrigationDemoCard } from "@/src/features/dashboard/components/IrrigationDemoCard";
import { PumpControlPanel } from "@/src/features/dashboard/components/PumpControlPanel";
import { RecentActivityList } from "@/src/features/dashboard/components/RecentActivityList";
import { DEVICE_ID } from "@/src/features/device/api/firebasePaths";
import { useActivityLogsQuery } from "@/src/features/device/hooks/queries/useActivityLogsQuery";
import { useDeviceQuery } from "@/src/features/device/hooks/queries/useDeviceQuery";
import { useHistoryQuery } from "@/src/features/device/hooks/queries/useHistoryQuery";
import type { PumpState } from "@/src/features/device/types";
import {
  buildAlerts,
  isDeviceOnline,
} from "@/src/features/device/utils/metrics";
import { ErrorState } from "@/src/shared/components/ErrorState";
import { LoadingState } from "@/src/shared/components/LoadingState";
import { Screen } from "@/src/shared/components/Screen";
import { Section } from "@/src/shared/components/Section";
import { colors, spacing, typography } from "@/src/theme";

export function DashboardScreen() {
  const { user } = useAuthUserQuery();
  const deviceQuery = useDeviceQuery();
  const historyQuery = useHistoryQuery();
  const activityQuery = useActivityLogsQuery();
  const [visualPump, setVisualPump] = useState<PumpState>("OFF");
  const [isDemoExpanded, setIsDemoExpanded] = useState(false);

  const actualPump = deviceQuery.data.status?.pump;

  useEffect(() => {
    if (actualPump === "ON" || actualPump === "OFF") setVisualPump(actualPump);
  }, [actualPump]);

  if (deviceQuery.isLoading) return <LoadingState />;

  const sensors =
    deviceQuery.data.sensors?.isDemo === true
      ? {}
      : (deviceQuery.data.sensors ?? {});
  const status = deviceQuery.data.status ?? {};
  const control = deviceQuery.data.control ?? {};
  const online = isDeviceOnline(status);
  const alerts = buildAlerts({ sensors, status, online });

  function handleVisualPumpChange(nextPump: PumpState) {
    setVisualPump(nextPump);
    if (nextPump === "OFF") setIsDemoExpanded(false);
  }

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.kicker}>Thiết bị {DEVICE_ID}</Text>
          <View
            style={[
              styles.liveBadge,
              online ? styles.liveBadgeOnline : styles.liveBadgeOffline,
            ]}
          >
            <Text
              style={[
                styles.liveBadgeText,
                online ? styles.liveTextOnline : styles.liveTextOffline,
              ]}
            >
              {online ? "Online" : "Offline"}
            </Text>
          </View>
        </View>
        <Text style={styles.title}>Vườn thông minh</Text>
        <Text style={styles.subtitle}>
          {user?.email ?? "Tài khoản Firebase"}
        </Text>
      </View>

      {deviceQuery.error ? <ErrorState message={deviceQuery.error} /> : null}
      {historyQuery.error ? <ErrorState message={historyQuery.error} /> : null}
      {activityQuery.error ? (
        <ErrorState message={activityQuery.error} />
      ) : null}

      <IrrigationDemoCard
        expanded={isDemoExpanded}
        onClose={() => setIsDemoExpanded(false)}
        onOpen={() => setIsDemoExpanded(true)}
        online={online}
        sensors={sensors}
        visualPump={visualPump}
      />

      <PumpControlPanel
        onVisualPumpChange={handleVisualPumpChange}
        online={online}
        userEmail={user?.email}
      />

      <EnvironmentChart
        isLoading={historyQuery.isLoading}
        records={historyQuery.data}
      />

      <DeviceStatusCard
        control={control}
        online={online}
        sensors={sensors}
        status={{ ...status, pump: visualPump }}
      />

      <Section title="Cảnh báo">
        <AlertList alerts={alerts} />
      </Section>

      <Section title="Hoạt động gần đây">
        {activityQuery.isLoading ? (
          <LoadingState message="Đang tải hoạt động..." />
        ) : (
          <RecentActivityList logs={activityQuery.data} />
        )}
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.xs, paddingTop: spacing.xs },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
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
  subtitle: { color: colors.textMuted, fontSize: typography.body },
  liveBadge: {
    overflow: "hidden",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  liveBadgeOnline: {
    borderColor: colors.successBorder,
    backgroundColor: colors.successSoft,
  },
  liveBadgeOffline: {
    borderColor: colors.dangerBorder,
    backgroundColor: colors.dangerSoft,
  },
  liveBadgeText: {
    fontSize: typography.caption,
    fontWeight: "900",
  },
  liveTextOnline: { color: colors.primary },
  liveTextOffline: { color: colors.danger },
});
