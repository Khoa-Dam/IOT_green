import { env } from "@/src/config/env";

export const DEVICE_ID = env.deviceId;
export const DEVICE_PATH = `devices/${DEVICE_ID}`;
export const CONTROL_PATH = `${DEVICE_PATH}/control`;
export const SENSORS_PATH = `${DEVICE_PATH}/sensors`;
export const STATUS_PATH = `${DEVICE_PATH}/status`;
export const SCHEDULES_PATH = `${DEVICE_PATH}/schedules`;
export const HISTORY_PATH = `${DEVICE_PATH}/history`;
export const ACTIVITY_LOGS_PATH = `${DEVICE_PATH}/activityLogs`;
export const HISTORY_LIMIT = 240;
export const ACTIVITY_LIMIT = 8;
export const MIN_DURATION_SECONDS = 5;
export const MAX_DURATION_SECONDS = 300;
