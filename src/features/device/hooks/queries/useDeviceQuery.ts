import { useEffect, useState } from "react";

import { subscribeDevice } from "@/src/features/device/api/deviceApi";
import type { DeviceData } from "@/src/features/device/types";
import { friendlyFirebaseError } from "@/src/shared/utils/firebaseError";

export function useDeviceQuery() {
  const [data, setData] = useState<DeviceData>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(
    () =>
      subscribeDevice(
        (next) => {
          setData(next);
          setError(null);
          setIsLoading(false);
        },
        (err) => {
          setError(
            friendlyFirebaseError(err, "Không thể tải dữ liệu thiết bị."),
          );
          setIsLoading(false);
        },
      ),
    [],
  );

  return { data, isLoading, error };
}
