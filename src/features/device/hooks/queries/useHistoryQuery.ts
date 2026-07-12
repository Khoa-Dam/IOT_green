import { useEffect, useState } from "react";

import { subscribeHistory } from "@/src/features/device/api/deviceApi";
import type { HistoryRecord } from "@/src/features/device/types";
import { friendlyFirebaseError } from "@/src/shared/utils/firebaseError";

export function useHistoryQuery() {
  const [data, setData] = useState<HistoryRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(
    () =>
      subscribeHistory(
        (records) => {
          setData(records);
          setError(null);
          setIsLoading(false);
        },
        (err) => {
          setError(
            friendlyFirebaseError(err, "Không thể tải lịch sử cảm biến."),
          );
          setIsLoading(false);
        },
      ),
    [],
  );

  return { data, isLoading, error };
}
