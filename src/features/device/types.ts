export type PumpState = "ON" | "OFF";
export type DeviceMode = "AUTO" | "MANUAL";

export type SensorData = {
  airHumidity?: number;
  soilMoisture?: number;
  soilRaw?: number;
  temperature?: number;
  updatedAt?: number;
  isDemo?: boolean;
};
export type DeviceStatus = {
  lastSeen?: number;
  online?: boolean;
  pump?: PumpState;
  mode?: DeviceMode;
  pumpReason?: string;
  firmwareVersion?: string;
};
export type DeviceControl = {
  maxRunSeconds?: number;
  mode?: DeviceMode;
  pumpCommand?: PumpState;
};
export type DeviceData = {
  sensors?: SensorData;
  status?: DeviceStatus;
  control?: DeviceControl;
};
export type HistoryRecord = {
  id: string;
  temperature?: number;
  airHumidity?: number;
  soilMoisture?: number;
  soilRaw?: number;
  pump?: PumpState;
  mode?: DeviceMode;
  timestamp?: number;
  isDemo?: boolean;
};
export type Schedule = {
  id: string;
  name?: string;
  time?: string;
  hour?: number;
  minute?: number;
  duration?: number;
  durationSeconds?: number;
  days?: number[];
  enabled?: boolean;
  createdAt?: number;
  updatedAt?: number;
  isDemo?: boolean;
};
export type ActivityLog = {
  id: string;
  type?: string;
  message?: string;
  createdAt?: number;
  userEmail?: string;
  isDemo?: boolean;
};
export type ActivityType =
  | "PUMP_ON"
  | "PUMP_OFF"
  | "MODE_AUTO"
  | "MODE_MANUAL"
  | "SCHEDULE_CREATED"
  | "SCHEDULE_UPDATED"
  | "SCHEDULE_DELETED";
