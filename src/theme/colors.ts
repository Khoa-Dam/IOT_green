export const palette = {
  forest: {
    50: "#F4F8F3",
    100: "#E7F0E8",
    200: "#C7DCCD",
    500: "#2E9F64",
    600: "#197A53",
    900: "#10231B",
  },
  cyan: {
    50: "#EDF9FB",
    100: "#D5F1F6",
    200: "#A9DFEA",
    500: "#14A9BD",
    700: "#08798A",
  },
  sun: {
    50: "#FFF7E8",
    100: "#F5E1B8",
    500: "#D98A24",
    700: "#9A5A10",
  },
  coral: {
    50: "#FFF0F2",
    100: "#F9D4D9",
    500: "#D94E5D",
    700: "#AA2536",
  },
  neutral: {
    0: "#FFFFFF",
    50: "#F7FAF6",
    100: "#EEF4EF",
    200: "#DDE7E0",
    300: "#C6D2CB",
    500: "#687A70",
    700: "#3C4E44",
    900: "#10231B",
  },
};

export const colors = {
  canvas: "#F7FAF6",
  background: "#F7FAF6",
  surface: "#FFFFFF",
  surfaceMuted: "#EEF4EF",
  surfaceRaised: "#FFFFFF",
  heroBackground: "#F7FAF6",
  heroSurface: "#FFFFFF",
  scene: "#F1F6F1",
  glass: "rgba(255, 255, 255, 0.82)",
  glassStrong: "rgba(255, 255, 255, 0.94)",
  border: "#DDE7E0",
  borderStrong: "#C6D2CB",

  text: "#10231B",
  textMuted: "#687A70",
  textSubtle: "#3C4E44",
  onColor: "#FFFFFF",

  primary: "#197A53",
  primaryPressed: "#126440",
  primarySoft: "#E7F0E8",

  water: "#14A9BD",
  waterSoft: "#EDF9FB",
  waterBorder: "#A9DFEA",

  success: "#197A53",
  successSoft: "#E7F0E8",
  successBorder: "#C7DCCD",

  info: "#14A9BD",
  infoSoft: "#EDF9FB",
  infoBorder: "#A9DFEA",

  warning: "#D98A24",
  warningSoft: "#FFF7E8",
  warningBorder: "#F5E1B8",

  danger: "#D94E5D",
  dangerSoft: "#FFF0F2",
  dangerBorder: "#F9D4D9",

  disabled: "#C6D2CB",
  tabActive: "#197A53",
  tabInactive: "#687A70",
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
