import { useEffect, useState } from "react";
import { subscribeSchedules } from "@/src/features/device/api/deviceApi";
import type { Schedule } from "@/src/features/device/types";
import { friendlyFirebaseError } from "@/src/shared/utils/firebaseError";
export function useSchedulesQuery() {
  const [data, setData] = useState<Schedule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(
    () =>
      subscribeSchedules(
        (schedules) => {
          setData(schedules);
          setError(null);
          setIsLoading(false);
        },
        (err) => {
          setError(friendlyFirebaseError(err, "Không thể tải lịch tưới."));
          setIsLoading(false);
        },
      ),
    [],
  );
  return { data, isLoading, error };
}
