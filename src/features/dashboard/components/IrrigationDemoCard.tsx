import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useEventListener } from "expo";
import { Image, type ImageSource } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEffect } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ImageStyle,
  type ViewStyle,
} from "react-native";

import type { PumpState, SensorData } from "@/src/features/device/types";
import { formatNumber } from "@/src/shared/utils/number";
import { colors, radius, spacing, typography } from "@/src/theme";

const ON_IMAGE = require("../../../../assets/images/irrigation-on.png");
const OFF_IMAGE = require("../../../../assets/images/irrigation-off.png");
const ON_VIDEO = require("../../../../assets/media/irrigation-on-loop.mp4");
const EARLY_LOOP_SECONDS = 0.18;

type Props = {
  sensors: SensorData;
  online: boolean;
  visualPump: PumpState;
  expanded: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export function IrrigationDemoCard({
  sensors,
  online,
  visualPump,
  expanded,
  onOpen,
  onClose,
}: Props) {
  const pumpOn = visualPump === "ON";
  const imageSource = pumpOn ? ON_IMAGE : OFF_IMAGE;
  const player = useVideoPlayer(ON_VIDEO, (nextPlayer) => {
    nextPlayer.loop = true;
    nextPlayer.volume = 0.18;
    nextPlayer.timeUpdateEventInterval = 0.1;
  });

  useEventListener(player, "timeUpdate", ({ currentTime }) => {
    if (!pumpOn) return;
    const duration = player.duration;
    if (!Number.isFinite(duration) || duration <= 0) return;
    if (currentTime >= duration - EARLY_LOOP_SECONDS) {
      player.currentTime = 0.04;
      player.play();
    }
  });

  useEffect(() => {
    if (pumpOn) {
      player.play();
      return;
    }
    player.pause();
    player.currentTime = 0;
  }, [player, pumpOn]);

  return (
    <>
      <Pressable
        accessibilityLabel="Mở mô phỏng hệ thống tưới cây"
        accessibilityRole="button"
        onPress={onOpen}
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      >
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.eyebrow}>SMART IRRIGATION</Text>
            <Text style={styles.cardTitle}>
              {pumpOn ? "Hệ thống đang tưới" : "Hệ thống đang nghỉ"}
            </Text>
          </View>
          <ConnectionBadge online={online} />
        </View>

        <View style={styles.scene}>
          <IrrigationMedia
            imageSource={imageSource}
            player={player}
            pumpOn={pumpOn && !expanded}
            style={styles.sceneMedia}
          />
          <View style={styles.sceneVignette} />
          <SceneMetric
            label="Nhiệt"
            tone="warning"
            unit="°C"
            value={formatNumber(sensors.temperature)}
          />
          <SceneMetric
            label="KK"
            position="right"
            tone="info"
            unit="%"
            value={formatNumber(sensors.airHumidity)}
          />
          <SceneMetric
            label="Đất"
            position="bottom"
            tone={pumpOn ? "success" : "muted"}
            unit="%"
            value={formatNumber(sensors.soilMoisture)}
          />
        </View>

        <View style={styles.cardFooter}>
          <StateBadge pumpOn={pumpOn} />
          <View style={styles.openHint}>
            <Text style={styles.openHintText}>Chi tiết</Text>
            <MaterialIcons
              color={colors.textMuted}
              name="open-in-full"
              size={16}
            />
          </View>
        </View>
      </Pressable>

      <FullscreenDemo
        imageSource={imageSource}
        online={online}
        onClose={onClose}
        player={player}
        pumpOn={pumpOn}
        sensors={sensors}
        visible={expanded}
      />
    </>
  );
}

function FullscreenDemo({
  visible,
  imageSource,
  player,
  sensors,
  pumpOn,
  online,
  onClose,
}: {
  visible: boolean;
  imageSource: ImageSource;
  player: ReturnType<typeof useVideoPlayer>;
  sensors: SensorData;
  pumpOn: boolean;
  online: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
      transparent={false}
      visible={visible}
    >
      <View style={styles.detailScreen}>
        <View style={styles.detailHeader}>
          <View style={styles.detailTitleGroup}>
            <Text style={styles.eyebrow}>SMART IRRIGATION</Text>
            <Text style={styles.detailTitle}>
              {pumpOn ? "Đang tưới cây" : "Đang nghỉ"}
            </Text>
          </View>
          <Pressable
            accessibilityLabel="Đóng mô phỏng"
            accessibilityRole="button"
            onPress={onClose}
            style={styles.closeButton}
          >
            <MaterialIcons color={colors.text} name="close" size={24} />
          </Pressable>
        </View>

        <View style={styles.detailScene}>
          <IrrigationMedia
            imageSource={imageSource}
            player={player}
            pumpOn={pumpOn}
            style={styles.detailMedia}
          />
          <View style={styles.detailVignette} />

          <FloatingMetric
            icon="device-thermostat"
            label="Nhiệt độ"
            style={styles.floatTemperature}
            tone="warning"
            unit="°C"
            value={formatNumber(sensors.temperature)}
          />
          <FloatingMetric
            icon="water-drop"
            label="Độ ẩm KK"
            style={styles.floatAir}
            tone="info"
            unit="%"
            value={formatNumber(sensors.airHumidity)}
          />
          <FloatingMetric
            icon="grass"
            label="Độ ẩm đất"
            style={styles.floatSoil}
            tone={pumpOn ? "success" : "muted"}
            unit="%"
            value={formatNumber(sensors.soilMoisture)}
          />
          <FloatingMetric
            icon="power-settings-new"
            label="Máy bơm"
            style={styles.floatPump}
            tone={pumpOn ? "success" : "danger"}
            value={pumpOn ? "ON" : "OFF"}
          />
        </View>

        <View style={styles.detailFooter}>
          <StateBadge pumpOn={pumpOn} />
          <ConnectionBadge online={online} />
        </View>
      </View>
    </Modal>
  );
}

function IrrigationMedia({
  imageSource,
  player,
  pumpOn,
  style,
}: {
  imageSource: ImageSource;
  player: ReturnType<typeof useVideoPlayer>;
  pumpOn: boolean;
  style: StyleProp<ViewStyle>;
}) {
  if (pumpOn) {
    return (
      <VideoView
        contentFit="contain"
        nativeControls={false}
        player={player}
        style={style}
      />
    );
  }

  return (
    <Image
      accessibilityIgnoresInvertColors
      accessibilityLabel="Mô hình 3D hệ thống tưới cây thông minh"
      contentFit="contain"
      source={imageSource}
      style={style as StyleProp<ImageStyle>}
      transition={250}
    />
  );
}

function ConnectionBadge({ online }: { online: boolean }) {
  return (
    <View
      style={[
        styles.connectionBadge,
        online ? styles.connectionOnline : styles.connectionOffline,
      ]}
    >
      <View
        style={[styles.connectionDot, online && styles.connectionDotOnline]}
      />
      <Text
        style={[
          styles.connectionText,
          online ? styles.connectionTextOnline : styles.connectionTextOffline,
        ]}
      >
        {online ? "ESP32 online" : "ESP32 offline"}
      </Text>
    </View>
  );
}

function StateBadge({ pumpOn }: { pumpOn: boolean }) {
  return (
    <View
      style={[styles.stateBadge, pumpOn ? styles.stateOn : styles.stateOff]}
    >
      <MaterialIcons
        color={pumpOn ? colors.primary : colors.textMuted}
        name={pumpOn ? "water-drop" : "pause-circle"}
        size={18}
      />
      <Text style={[styles.stateText, pumpOn && styles.stateTextOn]}>
        {pumpOn ? "Đang tưới" : "Đang nghỉ"}
      </Text>
    </View>
  );
}

function SceneMetric({
  label,
  value,
  unit,
  tone,
  position = "left",
}: {
  label: string;
  value: string;
  unit: string;
  tone: "success" | "warning" | "info" | "muted";
  position?: "left" | "right" | "bottom";
}) {
  return (
    <View
      style={[
        styles.sceneMetric,
        position === "right" && styles.sceneMetricRight,
        position === "bottom" && styles.sceneMetricBottom,
      ]}
    >
      <Text style={styles.sceneMetricLabel}>{label}</Text>
      <Text style={[styles.sceneMetricValue, { color: toneColor(tone) }]}>
        {value}
        <Text style={styles.sceneMetricUnit}> {unit}</Text>
      </Text>
    </View>
  );
}

function FloatingMetric({
  label,
  value,
  unit,
  tone,
  icon,
  style,
}: {
  label: string;
  value: string;
  unit?: string;
  tone: "success" | "warning" | "info" | "muted" | "danger";
  icon: keyof typeof MaterialIcons.glyphMap;
  style: StyleProp<ViewStyle>;
}) {
  const foreground = toneColor(tone);

  return (
    <View style={[styles.floatingMetric, style]}>
      <View style={[styles.floatingIcon, { backgroundColor: toneSoft(tone) }]}>
        <MaterialIcons color={foreground} name={icon} size={18} />
      </View>
      <View>
        <Text style={styles.floatingLabel}>{label}</Text>
        <Text style={[styles.floatingValue, { color: foreground }]}>
          {value}
          {unit ? <Text style={styles.floatingUnit}> {unit}</Text> : null}
        </Text>
      </View>
    </View>
  );
}

function toneColor(tone: "success" | "warning" | "info" | "muted" | "danger") {
  return {
    success: colors.primary,
    warning: colors.warning,
    info: colors.water,
    muted: colors.textMuted,
    danger: colors.danger,
  }[tone];
}

function toneSoft(tone: "success" | "warning" | "info" | "muted" | "danger") {
  return {
    success: colors.primarySoft,
    warning: colors.warningSoft,
    info: colors.waterSoft,
    muted: colors.surfaceMuted,
    danger: colors.dangerSoft,
  }[tone];
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.md,
    backgroundColor: colors.surface,
    elevation: 2,
    shadowColor: "#233126",
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  cardPressed: { transform: [{ scale: 0.99 }] },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
    letterSpacing: 0,
  },
  cardTitle: {
    marginTop: 3,
    color: colors.text,
    fontSize: typography.subheading,
    fontWeight: "900",
    letterSpacing: 0,
  },
  scene: {
    position: "relative",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    backgroundColor: colors.scene,
  },
  sceneMedia: {
    width: "100%",
    aspectRatio: 16 / 10,
  },
  sceneVignette: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(11, 33, 24, 0.03)",
  },
  sceneMetric: {
    position: "absolute",
    left: spacing.sm,
    top: spacing.sm,
    minWidth: 86,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.glassStrong,
  },
  sceneMetricRight: {
    left: undefined,
    right: spacing.sm,
  },
  sceneMetricBottom: {
    top: undefined,
    bottom: spacing.sm,
  },
  sceneMetricLabel: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: "900",
  },
  sceneMetricValue: {
    marginTop: 1,
    fontSize: 20,
    fontWeight: "900",
  },
  sceneMetricUnit: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: "900",
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  stateBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceMuted,
  },
  stateOn: {
    borderColor: colors.successBorder,
    backgroundColor: colors.successSoft,
  },
  stateOff: {
    borderColor: colors.border,
    backgroundColor: colors.surfaceMuted,
  },
  stateText: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  stateTextOn: { color: colors.primary },
  openHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  openHintText: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  connectionBadge: {
    flexShrink: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.surface,
  },
  connectionOnline: { borderColor: colors.successBorder },
  connectionOffline: { borderColor: colors.dangerBorder },
  connectionDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
  connectionDotOnline: { backgroundColor: colors.primary },
  connectionText: {
    fontSize: 10,
    fontWeight: "900",
  },
  connectionTextOnline: { color: colors.primary },
  connectionTextOffline: { color: colors.danger },
  detailScreen: {
    flex: 1,
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: 58,
    paddingBottom: spacing.xl,
    backgroundColor: colors.background,
  },
  detailHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  detailTitleGroup: { flex: 1 },
  detailTitle: {
    marginTop: 3,
    color: colors.text,
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: 0,
  },
  closeButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
  },
  detailScene: {
    flex: 1,
    minHeight: 520,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    backgroundColor: colors.scene,
  },
  detailMedia: {
    width: "100%",
    height: "100%",
  },
  detailVignette: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(11, 33, 24, 0.04)",
  },
  floatingMetric: {
    position: "absolute",
    minWidth: 132,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: spacing.md,
    backgroundColor: colors.glassStrong,
    elevation: 8,
    shadowColor: "#233126",
    shadowOpacity: 0.14,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  floatingIcon: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.pill,
  },
  floatingLabel: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: "900",
  },
  floatingValue: {
    marginTop: 2,
    fontSize: 24,
    fontWeight: "900",
  },
  floatingUnit: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  floatTemperature: { top: spacing.md, left: spacing.md },
  floatAir: { top: spacing.md, right: spacing.md },
  floatSoil: { bottom: spacing.md, left: spacing.md },
  floatPump: { bottom: spacing.md, right: spacing.md },
  detailFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
});
