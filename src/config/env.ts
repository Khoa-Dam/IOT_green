export const env = {
  firebaseApiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  firebaseAuthDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  firebaseDatabaseUrl: process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL,
  firebaseProjectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  firebaseStorageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  firebaseMessagingSenderId:
    process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  firebaseAppId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  firebaseMeasurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
  deviceId: process.env.EXPO_PUBLIC_DEVICE_ID || "esp32_01",
};

export const missingRequiredEnv = [
  ["EXPO_PUBLIC_FIREBASE_API_KEY", env.firebaseApiKey],
  ["EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN", env.firebaseAuthDomain],
  ["EXPO_PUBLIC_FIREBASE_DATABASE_URL", env.firebaseDatabaseUrl],
  ["EXPO_PUBLIC_FIREBASE_PROJECT_ID", env.firebaseProjectId],
  ["EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET", env.firebaseStorageBucket],
  ["EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID", env.firebaseMessagingSenderId],
  ["EXPO_PUBLIC_FIREBASE_APP_ID", env.firebaseAppId],
].flatMap(([key, value]) => (value ? [] : [key]));

export const isFirebaseConfigured = missingRequiredEnv.length === 0;
