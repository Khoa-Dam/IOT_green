import { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useHistoryQuery } from "@/src/features/device/hooks/queries/useHistoryQuery";
import {
  filterHistoryByRange,
  type HistoryRange,
} from "@/src/features/device/utils/metrics";
import { HistoryFilterBar } from "@/src/features/history/components/HistoryFilterBar";
import { HistoryRecordItem } from "@/src/features/history/components/HistoryRecordItem";
import { EmptyState } from "@/src/shared/components/EmptyState";
import { ErrorState } from "@/src/shared/components/ErrorState";
import { LoadingState } from "@/src/shared/components/LoadingState";
import { Screen } from "@/src/shared/components/Screen";
import { Section } from "@/src/shared/components/Section";
import { colors, spacing, typography } from "@/src/theme";

export function HistoryScreen() {
  const [range, setRange] = useState<HistoryRange>("24h");
  const query = useHistoryQuery();
  const records = useMemo(
    () => filterHistoryByRange(query.data, range),
    [query.data, range],
  );
  if (query.isLoading) return <LoadingState />;
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.kicker}>SENSOR HISTORY</Text>
        <Text style={styles.title}>Lịch sử cảm biến</Text>
        <Text style={styles.subtitle}>
          Theo dõi nhiệt độ, độ ẩm không khí, độ ẩm đất và trạng thái bơm.
        </Text>
      </View>
      <Section title="Lịch sử cảm biến">
        <HistoryFilterBar onChange={setRange} value={range} />
        {query.error ? <ErrorState message={query.error} /> : null}
        {records.length ? (
          records.map((record) => (
            <HistoryRecordItem key={record.id} record={record} />
          ))
        ) : (
          <EmptyState
            title="Chưa có dữ liệu"
            message="Không có bản ghi phù hợp với bộ lọc hiện tại."
          />
        )}
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.xs },
  kicker: {
    color: colors.water,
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
