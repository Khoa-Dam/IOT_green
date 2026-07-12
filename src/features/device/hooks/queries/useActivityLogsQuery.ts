import { useEffect, useState } from "react";
import { subscribeActivityLogs } from "@/src/features/device/api/deviceApi";
import type { ActivityLog } from "@/src/features/device/types";
import { friendlyFirebaseError } from "@/src/shared/utils/firebaseError";
export function useActivityLogsQuery() {
  const [data, setData] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(
    () =>
      subscribeActivityLogs(
        (logs) => {
          setData(logs);
          setError(null);
          setIsLoading(false);
        },
        (err) => {
          setError(friendlyFirebaseError(err, "Không thể tải hoạt động."));
          setIsLoading(false);
        },
      ),
    [],
  );
  return { data, isLoading, error };
}
