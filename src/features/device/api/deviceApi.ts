import {
  get,
  limitToLast,
  onValue,
  orderByChild,
  push,
  query,
  ref,
  remove,
  serverTimestamp,
  set,
  update,
} from "firebase/database";

import { database } from "@/src/config/firebase";
import {
  ACTIVITY_LIMIT,
  ACTIVITY_LOGS_PATH,
  CONTROL_PATH,
  DEVICE_PATH,
  HISTORY_LIMIT,
  HISTORY_PATH,
  SCHEDULES_PATH,
  STATUS_PATH,
} from "@/src/features/device/api/firebasePaths";
import type {
  ActivityLog,
  ActivityType,
  DeviceData,
  DeviceMode,
  DeviceStatus,
  HistoryRecord,
  PumpState,
  Schedule,
} from "@/src/features/device/types";
import type { SchedulePayload } from "@/src/features/device/utils/scheduleValidation";
import { normalizeTimestamp } from "@/src/shared/utils/date";

function mapList<T>(raw: unknown): T[] {
  if (!raw || typeof raw !== "object") return [];
  return Object.entries(raw as Record<string, Omit<T, "id">>).map(
    ([id, value]) => ({ id, ...(value || {}) }) as T,
  );
}

export function subscribeDevice(
  onData: (data: DeviceData) => void,
  onError: (error: Error) => void,
) {
  return onValue(
    ref(database, DEVICE_PATH),
    (snapshot) => onData((snapshot.val() ?? {}) as DeviceData),
    onError,
  );
}

export function subscribeHistory(
  onData: (records: HistoryRecord[]) => void,
  onError: (error: Error) => void,
  limit = HISTORY_LIMIT,
) {
  const historyQuery = query(
    ref(database, HISTORY_PATH),
    orderByChild("timestamp"),
    limitToLast(limit),
  );
  return onValue(
    historyQuery,
    (snapshot) => {
      const records = mapList<HistoryRecord>(snapshot.val())
        .filter((record) => record.isDemo !== true)
        .sort((a, b) => Number(b.timestamp || 0) - Number(a.timestamp || 0));
      onData(records);
    },
    onError,
  );
}

export function subscribeSchedules(
  onData: (schedules: Schedule[]) => void,
  onError: (error: Error) => void,
) {
  return onValue(
    ref(database, SCHEDULES_PATH),
    (snapshot) => {
      const schedules = mapList<Schedule>(snapshot.val()).sort(
        (a, b) => getScheduleMinutes(a) - getScheduleMinutes(b),
      );
      onData(schedules);
    },
    onError,
  );
}

export function subscribeActivityLogs(
  onData: (logs: ActivityLog[]) => void,
  onError: (error: Error) => void,
  limit = ACTIVITY_LIMIT,
) {
  const activityQuery = query(
    ref(database, ACTIVITY_LOGS_PATH),
    orderByChild("createdAt"),
    limitToLast(limit),
  );
  return onValue(
    activityQuery,
    (snapshot) => {
      const logs = mapList<ActivityLog>(snapshot.val()).sort(
        (a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0),
      );
      onData(logs);
    },
    onError,
  );
}

export async function sendPumpCommand(
  mode: DeviceMode,
  pumpCommand: PumpState,
) {
  await update(ref(database, CONTROL_PATH), { mode, pumpCommand });
}

export function waitForPumpStatus(
  expectedPump: PumpState,
  issuedAt = Date.now(),
  timeoutMs = 5000,
) {
  return new Promise<boolean>((resolve, reject) => {
    let settled = false;
    let unsubscribe: () => void = () => undefined;
    const finish = (confirmed: boolean) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      unsubscribe();
      resolve(confirmed);
    };
    const timer = setTimeout(() => finish(false), timeoutMs);
    unsubscribe = onValue(
      ref(database, STATUS_PATH),
      (snapshot) => {
        const status = (snapshot.val() ?? {}) as DeviceStatus;
        const actualPump = String(status.pump ?? "").toUpperCase();
        const lastSeen = normalizeTimestamp(status.lastSeen);
        const hasFreshStatus = lastSeen != null && lastSeen >= issuedAt - 1000;
        if (actualPump === expectedPump && hasFreshStatus) finish(true);
      },
      (error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        unsubscribe();
        reject(error);
      },
    );
  });
}

export async function writeActivityLog(input: {
  type: ActivityType;
  message: string;
  userEmail?: string;
}) {
  await push(ref(database, ACTIVITY_LOGS_PATH), {
    type: input.type,
    message: input.message,
    userEmail: input.userEmail ?? "Không xác định",
    isDemo: false,
    createdAt: serverTimestamp(),
  });
}
export async function saveMaxRunSeconds(seconds: number) {
  await set(ref(database, `${CONTROL_PATH}/maxRunSeconds`), seconds);
}
export async function getLatestHistoryRecords(limit = 80) {
  const historyQuery = query(
    ref(database, HISTORY_PATH),
    orderByChild("timestamp"),
    limitToLast(limit),
  );
  const snapshot = await get(historyQuery);
  return mapList<HistoryRecord>(snapshot.val())
    .filter((record) => record.isDemo !== true)
    .sort((a, b) => Number(b.timestamp || 0) - Number(a.timestamp || 0));
}
export async function createSchedule(payload: SchedulePayload) {
  const scheduleRef = push(ref(database, SCHEDULES_PATH));
  await set(scheduleRef, payload);
  return { id: scheduleRef.key ?? "", ...payload };
}
export async function updateSchedule(id: string, payload: SchedulePayload) {
  await update(ref(database, `${SCHEDULES_PATH}/${id}`), {
    ...payload,
    hour: null,
    minute: null,
    durationSeconds: null,
    updatedAt: null,
    isDemo: null,
  });
}
export async function setScheduleEnabled(id: string, enabled: boolean) {
  await update(ref(database, `${SCHEDULES_PATH}/${id}`), { enabled });
}
export async function deleteSchedule(id: string) {
  await remove(ref(database, `${SCHEDULES_PATH}/${id}`));
}

function getScheduleMinutes(schedule: Schedule) {
  const time = String(schedule.time ?? "");
  const match = time.match(/^(\d{1,2}):(\d{2})$/);
  if (match) return Number(match[1]) * 60 + Number(match[2]);
  return (Number(schedule.hour) || 0) * 60 + (Number(schedule.minute) || 0);
}
