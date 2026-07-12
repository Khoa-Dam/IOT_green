import { useState } from "react";
import {
  MAX_DURATION_SECONDS,
  MIN_DURATION_SECONDS,
} from "@/src/features/device/api/firebasePaths";
import { saveMaxRunSeconds } from "@/src/features/device/api/deviceApi";
import { friendlyFirebaseError } from "@/src/shared/utils/firebaseError";
export function useSaveMaxRunSecondsMutation() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function mutate(seconds: number) {
    setError(null);
    if (
      !Number.isInteger(seconds) ||
      seconds < MIN_DURATION_SECONDS ||
      seconds > MAX_DURATION_SECONDS
    ) {
      const message = `Thời gian chạy tối đa phải từ ${MIN_DURATION_SECONDS} đến ${MAX_DURATION_SECONDS} giây.`;
      setError(message);
      throw new Error(message);
    }
    setIsPending(true);
    try {
      await saveMaxRunSeconds(seconds);
    } catch (nextError) {
      const message = friendlyFirebaseError(nextError);
      setError(message);
      throw new Error(message);
    } finally {
      setIsPending(false);
    }
  }
  return { mutate, isPending, error };
}
