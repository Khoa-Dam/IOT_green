export const palette = {
  sage: {
    50: "#F2FAF4",
    100: "#E1F3E7",
    200: "#BFE8CE",
    500: "#2FBF78",
    600: "#1E985D",
    900: "#10221A",
  },
  aqua: {
    50: "#ECFBFC",
    100: "#D2F5F8",
    200: "#A7E6EE",
    500: "#14B8C8",
    700: "#087E92",
  },
  sun: {
    50: "#FFF7EA",
    100: "#F7E4BE",
    500: "#E19A32",
    700: "#A86614",
  },
  coral: {
    50: "#FFF1F2",
    100: "#F9DADC",
    500: "#E05260",
    700: "#B52A3A",
  },
  neutral: {
    0: "#FFFFFF",
    50: "#F6FAF5",
    100: "#EEF4EF",
    200: "#DDE8E0",
    300: "#C9D4CE",
    500: "#6B7E73",
    700: "#3B5045",
    900: "#10221A",
  },
};

export const colors = {
  canvas: "#F6FAF5",
  background: "#F6FAF5",
  surface: "#FFFFFF",
  surfaceMuted: "#EEF7F0",
  surfaceRaised: "#FFFFFF",
  heroBackground: "#F6FAF5",
  heroSurface: "#FFFFFF",
  glass: "rgba(255, 255, 255, 0.82)",
  glassStrong: "rgba(255, 255, 255, 0.94)",
  border: "#DDE8E0",
  borderStrong: "#C4D3C9",

  text: "#10221A",
  textMuted: "#6B7E73",
  textSubtle: "#3B5045",
  onColor: "#FFFFFF",

  primary: "#2FBF78",
  primaryPressed: "#1E985D",
  primarySoft: "#E1F3E7",

  water: "#14B8C8",
  waterSoft: "#ECFBFC",
  waterBorder: "#A7E6EE",

  success: "#2FBF78",
  successSoft: "#E1F3E7",
  successBorder: "#BFE8CE",

  info: "#14B8C8",
  infoSoft: "#ECFBFC",
  infoBorder: "#A7E6EE",

  warning: "#E19A32",
  warningSoft: "#FFF7EA",
  warningBorder: "#F7E4BE",

  danger: "#E05260",
  dangerSoft: "#FFF1F2",
  dangerBorder: "#F9DADC",

  disabled: "#C9D4CE",
  tabActive: "#2FBF78",
  tabInactive: "#6B7E73",
};

export const toneColors = {
  muted: {
    background: palette.neutral[100],
    foreground: colors.textMuted,
    border: colors.border,
  },
  success: {
    background: colors.successSoft,
    foreground: colors.success,
    border: colors.successBorder,
  },
  warning: {
    background: colors.warningSoft,
    foreground: colors.warning,
    border: colors.warningBorder,
  },
  danger: {
    background: colors.dangerSoft,
    foreground: colors.danger,
    border: colors.dangerBorder,
  },
  info: {
    background: colors.infoSoft,
    foreground: colors.info,
    border: colors.infoBorder,
  },
};

export type Tone = keyof typeof toneColors;
