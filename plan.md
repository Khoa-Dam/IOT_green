# Plan Implement Mobile App IOT Green

## 1. Muc tieu

Build mobile app React Native/Expo cho he thong IOT tuoi cay dang co web source trong `D:\project\IOT\mobile\IOT`.

App mobile can:

- Dang nhap bang Firebase Authentication Email/Password.
- Doc realtime Firebase Realtime Database cua thiet bi `esp32_01`.
- Hien thi dashboard cam bien: nhiet do, do am khong khi, do am dat, trang thai bom, trang thai ESP32.
- Gui lenh dieu khien bom: bat thu cong, tat thu cong, chuyen AUTO.
- Xem lich su cam bien.
- Quan ly lich tuoi.
- Hien thi activity logs.
- Co structure ro rang, de mo rong, de test, khong de logic Firebase nam truc tiep trong UI screen.

## 2. Stack va quy uoc lenh

Project hien tai:

- Expo SDK 54.
- Expo Router.
- TypeScript strict.
- React Native 0.81.x.
- Package manager chuan: `pnpm` qua `rtk pnpm.cmd`.

Lenh su dung:

```powershell
rtk pnpm.cmd install
rtk pnpm.cmd add firebase @react-native-async-storage/async-storage
rtk pnpm.cmd lint
rtk pnpm.cmd start
rtk pnpm.cmd android
```

Ghi chu:

- Project hien co ca `package-lock.json` va `pnpm-lock.yaml`. Neu thong nhat dung pnpm, nen xoa `package-lock.json` trong buoc cleanup duoc duyet rieng.
- Truoc khi code Expo-specific API, doc docs dung version SDK 54: `https://docs.expo.dev/versions/v54.0.0/`.

## 3. Data contract Firebase tu web hien co

Mobile app dung cung data path voi web app.

```text
devices/${DEVICE_ID}/control
devices/${DEVICE_ID}/sensors
devices/${DEVICE_ID}/status
devices/${DEVICE_ID}/schedules
devices/${DEVICE_ID}/history
devices/${DEVICE_ID}/activityLogs
```

Default:

```text
DEVICE_ID = esp32_01
```

Schema chinh:

```ts
type SensorData = {
  airHumidity?: number;
  soilMoisture?: number;
  soilRaw?: number;
  temperature?: number;
  updatedAt?: number;
  isDemo?: boolean;
};

type DeviceStatus = {
  lastSeen?: number;
  online?: boolean;
  pump?: 'ON' | 'OFF';
  mode?: 'AUTO' | 'MANUAL';
  pumpReason?: string;
  firmwareVersion?: string;
};

type DeviceControl = {
  maxRunSeconds?: number;
  mode?: 'AUTO' | 'MANUAL';
  pumpCommand?: 'ON' | 'OFF';
};

type HistoryRecord = {
  id: string;
  temperature?: number;
  airHumidity?: number;
  soilMoisture?: number;
  soilRaw?: number;
  pump?: 'ON' | 'OFF';
  mode?: 'AUTO' | 'MANUAL';
  timestamp?: number;
  isDemo?: boolean;
};

type Schedule = {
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

type ActivityLog = {
  id: string;
  type?: string;
  message?: string;
  createdAt?: number;
  userEmail?: string;
  isDemo?: boolean;
};
```

## 4. Cau truc thu muc de xuat

`app/` chi giu routing. Logic that nam trong `src/`.

```text
IOT_green/
├─ app/
│  ├─ _layout.tsx
│  ├─ (auth)/
│  │  └─ login.tsx
│  └─ (app)/
│     ├─ _layout.tsx
│     └─ (tabs)/
│        ├─ _layout.tsx
│        ├─ index.tsx          # Dashboard route
│        ├─ history.tsx
│        ├─ schedules.tsx
│        └─ settings.tsx
│
├─ src/
│  ├─ config/
│  │  ├─ env.ts
│  │  └─ firebase.ts
│  │
│  ├─ providers/
│  │  ├─ AppProviders.tsx
│  │  └─ AuthProvider.tsx
│  │
│  ├─ features/
│  │  ├─ auth/
│  │  │  ├─ api/
│  │  │  │  └─ authApi.ts
│  │  │  ├─ hooks/
│  │  │  │  ├─ queries/
│  │  │  │  │  └─ useAuthUserQuery.ts
│  │  │  │  └─ mutations/
│  │  │  │     ├─ useLoginMutation.ts
│  │  │  │     └─ useLogoutMutation.ts
│  │  │  ├─ screens/
│  │  │  │  └─ LoginScreen.tsx
│  │  │  └─ types.ts
│  │  │
│  │  ├─ device/
│  │  │  ├─ api/
│  │  │  │  ├─ deviceApi.ts
│  │  │  │  └─ firebasePaths.ts
│  │  │  ├─ hooks/
│  │  │  │  ├─ queries/
│  │  │  │  │  ├─ useDeviceQuery.ts
│  │  │  │  │  ├─ useHistoryQuery.ts
│  │  │  │  │  ├─ useActivityLogsQuery.ts
│  │  │  │  │  └─ useSchedulesQuery.ts
│  │  │  │  └─ mutations/
│  │  │  │     ├─ usePumpCommandMutation.ts
│  │  │  │     ├─ useSaveMaxRunSecondsMutation.ts
│  │  │  │     ├─ useCreateScheduleMutation.ts
│  │  │  │     ├─ useUpdateScheduleMutation.ts
│  │  │  │     ├─ useToggleScheduleMutation.ts
│  │  │  │     └─ useDeleteScheduleMutation.ts
│  │  │  ├─ utils/
│  │  │  │  ├─ formatDevice.ts
│  │  │  │  ├─ metrics.ts
│  │  │  │  └─ thresholds.ts
│  │  │  └─ types.ts
│  │  │
│  │  ├─ dashboard/
│  │  │  ├─ components/
│  │  │  │  ├─ AlertList.tsx
│  │  │  │  ├─ DeviceStatusCard.tsx
│  │  │  │  ├─ MetricCard.tsx
│  │  │  │  ├─ PumpControlPanel.tsx
│  │  │  │  └─ RecentActivityList.tsx
│  │  │  └─ screens/
│  │  │     └─ DashboardScreen.tsx
│  │  │
│  │  ├─ history/
│  │  │  ├─ components/
│  │  │  │  ├─ HistoryFilterBar.tsx
│  │  │  │  └─ HistoryRecordItem.tsx
│  │  │  └─ screens/
│  │  │     └─ HistoryScreen.tsx
│  │  │
│  │  ├─ schedules/
│  │  │  ├─ components/
│  │  │  │  ├─ ScheduleCard.tsx
│  │  │  │  └─ ScheduleForm.tsx
│  │  │  └─ screens/
│  │  │     └─ SchedulesScreen.tsx
│  │  │
│  │  └─ settings/
│  │     ├─ components/
│  │     │  └─ AccountCard.tsx
│  │     └─ screens/
│  │        └─ SettingsScreen.tsx
│  │
│  ├─ shared/
│  │  ├─ components/
│  │  │  ├─ AppButton.tsx
│  │  │  ├─ AppTextInput.tsx
│  │  │  ├─ EmptyState.tsx
│  │  │  ├─ ErrorState.tsx
│  │  │  ├─ LoadingState.tsx
│  │  │  ├─ Screen.tsx
│  │  │  └─ Section.tsx
│  │  ├─ hooks/
│  │  │  └─ useAppTheme.ts
│  │  ├─ utils/
│  │  │  ├─ date.ts
│  │  │  └─ number.ts
│  │  └─ types/
│  │     └─ common.ts
│  │
│  └─ theme/
│     ├─ colors.ts
│     ├─ spacing.ts
│     ├─ typography.ts
│     └─ index.ts
│
├─ .env.example
├─ package.json
├─ pnpm-lock.yaml
└─ tsconfig.json
```

## 5. Routing conventions

Route files should be thin wrappers only.

Example:

```tsx
export { DashboardScreen as default } from '@/src/features/dashboard/screens/DashboardScreen';
```

Expected routes:

```text
/(auth)/login
/(app)/(tabs)              -> dashboard
/(app)/(tabs)/history
/(app)/(tabs)/schedules
/(app)/(tabs)/settings
```

Auth flow:

- `AuthProvider` observes Firebase auth state.
- If no user: redirect to `/(auth)/login`.
- If user exists: redirect to `/(app)/(tabs)`.
- Screens must not call `onAuthStateChanged` directly.

## 6. Hook conventions

### Queries

Realtime Firebase listeners go in `hooks/queries`.

Examples:

```text
useDeviceQuery.ts
useHistoryQuery.ts
useActivityLogsQuery.ts
useSchedulesQuery.ts
```

Return shape:

```ts
type QueryResult<T> = {
  data: T;
  isLoading: boolean;
  error: string | null;
  refetch?: () => void;
};
```

For realtime Firebase, `refetch` can be optional because `onValue` keeps data updated.

### Mutations

Firebase writes go in `hooks/mutations`.

Examples:

```text
usePumpCommandMutation.ts
useSaveMaxRunSecondsMutation.ts
useCreateScheduleMutation.ts
useUpdateScheduleMutation.ts
useToggleScheduleMutation.ts
useDeleteScheduleMutation.ts
```

Return shape:

```ts
type MutationResult<TInput> = {
  mutate: (input: TInput) => Promise<void>;
  isPending: boolean;
  error: string | null;
};
```

Rules:

- Mutations handle Firebase write only.
- UI confirmation stays in screen/component.
- Activity log can be written inside mutation if it is part of the action contract.
- Mutation must expose loading state so buttons can be disabled.

## 7. UI and style conventions

Design direction: operational mobile dashboard, not marketing/landing page.

Style rules:

- Use restrained green/teal primary, but avoid one-color-only UI.
- Use cards only for real data groups: metric card, status card, schedule card.
- No nested cards.
- Border radius max 8 unless native control requires otherwise.
- Text must fit on small screens.
- Buttons need disabled/loading state.
- Error, loading, empty states required for each screen.

Theme files:

```text
src/theme/colors.ts
src/theme/spacing.ts
src/theme/typography.ts
src/theme/index.ts
```

Color tokens:

```ts
background
surface
surfaceMuted
text
textMuted
primary
primaryPressed
success
warning
danger
info
border
```

Shared components:

```text
Screen        # safe area + padding + background
Section       # title + optional action
AppButton     # primary/secondary/danger/ghost
AppTextInput  # label + error
LoadingState
ErrorState
EmptyState
```

## 8. Feature implementation order

### Phase 1: Foundation

Acceptance:

- Remove template example routes/components that are not needed, or isolate them before replacing.
- Add Firebase and AsyncStorage dependencies.
- Add `.env.example` for Expo public Firebase config.
- Add `src/config/env.ts` and `src/config/firebase.ts`.
- Add theme and shared components.

Verify:

```powershell
rtk pnpm.cmd lint
rtk pnpm.cmd start
```

### Phase 2: Auth

Acceptance:

- Login screen with email/password.
- Firebase auth persistence works on mobile.
- App redirects by auth state.
- Logout from settings/account area.
- Friendly Vietnamese errors.

Files:

```text
app/(auth)/login.tsx
app/(app)/_layout.tsx
src/providers/AuthProvider.tsx
src/features/auth/**
```

Verify:

- Login with valid Firebase user.
- Invalid password shows readable error.
- Reload app keeps session.

### Phase 3: Device realtime dashboard

Acceptance:

- Subscribe `devices/${DEVICE_ID}`.
- Show sensors, status, control.
- Detect stale/offline ESP32 using `status.online` and `status.lastSeen`.
- Hide demo sensor data when `sensors.isDemo === true`.
- Dashboard has loading, empty, error states.

Files:

```text
app/(app)/(tabs)/index.tsx
src/features/device/hooks/queries/useDeviceQuery.ts
src/features/dashboard/**
```

Verify:

- Updating Firebase changes UI without refresh.
- Offline/stale device disables control buttons.

### Phase 4: Pump control mutations

Acceptance:

- Manual ON writes `{ mode: 'MANUAL', pumpCommand: 'ON' }`.
- Manual OFF writes `{ mode: 'MANUAL', pumpCommand: 'OFF' }`.
- AUTO writes `{ mode: 'AUTO', pumpCommand: 'OFF' }`.
- Buttons disabled while pending and when device offline.
- Activity log written after successful command.

Files:

```text
src/features/device/hooks/mutations/usePumpCommandMutation.ts
src/features/dashboard/components/PumpControlPanel.tsx
```

Verify:

- Firebase `control` branch updates correctly.
- Activity log appears in DB.

### Phase 5: History

Acceptance:

- Read latest history records ordered by timestamp.
- Exclude demo records by default.
- Filter by 24h, 7d, 30d, all.
- Display compact mobile list.

Files:

```text
app/(app)/(tabs)/history.tsx
src/features/device/hooks/queries/useHistoryQuery.ts
src/features/history/**
```

Verify:

- Records sort newest first.
- Filters work for second and millisecond timestamps.

### Phase 6: Schedules

Acceptance:

- Read schedules realtime.
- Create schedule.
- Update schedule.
- Toggle enabled.
- Delete schedule with confirmation.
- Validate duration range 5-300 seconds.
- Validate days selected.

Files:

```text
app/(app)/(tabs)/schedules.tsx
src/features/device/hooks/queries/useSchedulesQuery.ts
src/features/device/hooks/mutations/useCreateScheduleMutation.ts
src/features/device/hooks/mutations/useUpdateScheduleMutation.ts
src/features/device/hooks/mutations/useToggleScheduleMutation.ts
src/features/device/hooks/mutations/useDeleteScheduleMutation.ts
src/features/schedules/**
```

Verify:

- Created schedule appears on web app and mobile app.
- Toggle/delete updates Firebase correctly.

### Phase 7: Settings and polish

Acceptance:

- Show account email.
- Show device id.
- Logout.
- Optional theme mode follows system.
- Empty/error/loading states consistent.
- Remove unused template files.

Verify:

```powershell
rtk pnpm.cmd lint
rtk pnpm.cmd android
```

## 9. Testing strategy

Start pragmatic:

- Pure logic tests for timestamp normalization, threshold classification, history filtering, schedule validation.
- Manual runtime verification on Expo emulator or Expo Go for Firebase realtime behavior.

Suggested testable utility files:

```text
src/shared/utils/date.ts
src/features/device/utils/metrics.ts
src/features/device/utils/formatDevice.ts
src/features/schedules/utils/validateSchedule.ts
```

Important cases:

- Timestamp seconds vs milliseconds.
- Offline if `lastSeen` older than 30 seconds.
- Soil dry/wet thresholds.
- Demo history excluded.
- Schedule duration below 5 or above 300 rejected.

## 10. Environment config

Add `.env.example`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_firebase_web_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
EXPO_PUBLIC_DEVICE_ID=esp32_01
```

Rules:

- Only use `EXPO_PUBLIC_*` for Firebase web config values.
- Do not put service account, admin SDK private key, or server secret in mobile app.
- Validate required env keys in `src/config/env.ts` and show friendly error on login screen if missing.

## 11. Security and data safety

- Firebase Realtime Database rules must require `auth != null`.
- Mobile app must not infer pump state from `control.pumpCommand`; actual state is `status.pump`.
- Manual pump ON should require confirmation.
- Disable pump commands when ESP32 is offline/stale.
- Never seed demo data from mobile app.
- Never store password manually.

## 12. Definition of done

A feature is done when:

- UI works on small Android viewport.
- Loading, empty, error states exist.
- Firebase read/write path matches web app contract.
- `rtk pnpm.cmd lint` passes.
- Manual Expo run verifies the feature against Firebase.
- No unrelated template/demo code remains in the final screen flow.

## 13. First implementation checklist after approval

1. Normalize dependency/lockfile policy for pnpm.
2. Add Firebase dependencies.
3. Create folder structure under `src/`.
4. Add env/firebase config.
5. Add auth provider and login route.
6. Replace default tabs with app tabs: Dashboard, History, Schedules, Settings.
7. Implement device queries.
8. Implement dashboard UI.
9. Implement pump mutations.
10. Implement history.
11. Implement schedules.
12. Final cleanup, lint, runtime verify.
