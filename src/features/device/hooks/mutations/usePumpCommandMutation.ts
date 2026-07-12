import { useState } from "react";
import {
  sendPumpCommand,
  waitForPumpStatus,
  writeActivityLog,
} from "@/src/features/device/api/deviceApi";
import type {
  ActivityType,
  DeviceMode,
  PumpState,
} from "@/src/features/device/types";
import { friendlyFirebaseError } from "@/src/shared/utils/firebaseError";
export function usePumpCommandMutation(userEmail?: string | null) {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastConfirmed, setLastConfirmed] = useState<boolean | null>(null);
  async function mutate(input: {
    mode: DeviceMode;
    pumpCommand: PumpState;
    type: ActivityType;
    message: string;
  }) {
    setError(null);
    setLastConfirmed(null);
    setIsPending(true);
    try {
      const issuedAt = Date.now();
      await sendPumpCommand(input.mode, input.pumpCommand);
      const confirmed = await waitForPumpStatus(input.pumpCommand, issuedAt);
      await writeActivityLog({
        type: input.type,
        message: input.message,
        userEmail: userEmail ?? undefined,
      });
      setLastConfirmed(confirmed);
    } catch (nextError) {
      const message = friendlyFirebaseError(nextError);
      setError(message);
      throw new Error(message);
    } finally {
      setIsPending(false);
    }
  }
  return { mutate, isPending, error, lastConfirmed };
}
