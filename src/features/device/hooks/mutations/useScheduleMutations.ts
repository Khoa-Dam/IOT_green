import { useState } from "react";

import {
  createSchedule,
  deleteSchedule,
  setScheduleEnabled,
  updateSchedule,
  writeActivityLog,
} from "@/src/features/device/api/deviceApi";
import type { SchedulePayload } from "@/src/features/device/utils/scheduleValidation";
import { friendlyFirebaseError } from "@/src/shared/utils/firebaseError";

function useMutationState() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return { isPending, setIsPending, error, setError };
}

async function runWithState(
  state: ReturnType<typeof useMutationState>,
  action: () => Promise<void>,
) {
  state.setError(null);
  state.setIsPending(true);
  try {
    await action();
  } catch (nextError) {
    const message = friendlyFirebaseError(nextError);
    state.setError(message);
    throw new Error(message);
  } finally {
    state.setIsPending(false);
  }
}

export function useCreateScheduleMutation(userEmail?: string | null) {
  const state = useMutationState();
  return {
    mutate: (payload: SchedulePayload) =>
      runWithState(state, async () => {
        await createSchedule(payload);
        await writeActivityLog({
          type: "SCHEDULE_CREATED",
          message: `Tạo lịch tưới ${payload.name}`,
          userEmail: userEmail ?? undefined,
        });
      }),
    isPending: state.isPending,
    error: state.error,
  };
}

export function useUpdateScheduleMutation(userEmail?: string | null) {
  const state = useMutationState();
  return {
    mutate: (input: { id: string; payload: SchedulePayload }) =>
      runWithState(state, async () => {
        await updateSchedule(input.id, input.payload);
        await writeActivityLog({
          type: "SCHEDULE_UPDATED",
          message: `Cập nhật lịch tưới ${input.payload.name}`,
          userEmail: userEmail ?? undefined,
        });
      }),
    isPending: state.isPending,
    error: state.error,
  };
}

export function useToggleScheduleMutation(userEmail?: string | null) {
  const state = useMutationState();
  return {
    mutate: (input: { id: string; enabled: boolean; name?: string }) =>
      runWithState(state, async () => {
        await setScheduleEnabled(input.id, input.enabled);
        await writeActivityLog({
          type: "SCHEDULE_UPDATED",
          message:
            `${input.enabled ? "Bật" : "Tắt"} lịch tưới ${input.name ?? ""}`.trim(),
          userEmail: userEmail ?? undefined,
        });
      }),
    isPending: state.isPending,
    error: state.error,
  };
}

export function useDeleteScheduleMutation(userEmail?: string | null) {
  const state = useMutationState();
  return {
    mutate: (input: { id: string; name?: string }) =>
      runWithState(state, async () => {
        await deleteSchedule(input.id);
        await writeActivityLog({
          type: "SCHEDULE_DELETED",
          message: `Xóa lịch tưới ${input.name ?? ""}`.trim(),
          userEmail: userEmail ?? undefined,
        });
      }),
    isPending: state.isPending,
    error: state.error,
  };
}
