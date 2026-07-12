import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useEventListener } from "expo";
import { Image, type ImageSource } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEffect } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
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
        <IrrigationMedia
          imageSource={OFF_IMAGE}
          player={player}
          pumpOn={pumpOn}
          style={styles.image}
        />

        <View style={styles.topOverlay}>
          <StateBadge
            pumpOn={pumpOn}
            text={pumpOn ? "Đang tưới" : "Đang nghỉ"}
          />
          <Text
            style={[styles.connection, online ? styles.online : styles.offline]}
          >
            {online ? "Online" : "Offline"}
          </Text>
        </View>

        <View style={styles.dataPanel}>
          <DataChip
            label="Nhiệt độ"
            unit="°C"
            value={formatNumber(sensors.temperature)}
          />
          <DataChip
            label="Độ ẩm đất"
            unit="%"
            value={formatNumber(sensors.soilMoisture)}
          />
          <DataChip
            label="Độ ẩm KK"
            unit="%"
            value={formatNumber(sensors.airHumidity)}
          />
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
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
      transparent
      visible={visible}
    >
      <View style={styles.modalBackdrop}>
        <View style={styles.modalHeader}>
          <View style={styles.modalTitleGroup}>
            <Text style={styles.modalKicker}>SMART IRRIGATION</Text>
            <Text style={styles.modalTitle}>
              {pumpOn ? "Đang tưới cây" : "Hệ thống đang nghỉ"}
            </Text>
          </View>
          <Pressable
            accessibilityLabel="Đóng mô phỏng"
            accessibilityRole="button"
            onPress={onClose}
            style={styles.closeButton}
          >
            <MaterialIcons color={colors.text} name="close" size={22} />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.modalContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroScene}>
            <View style={styles.backGlow} />
            <View style={styles.sceneImageWrap}>
              <IrrigationMedia
                imageSource={imageSource}
                player={player}
                pumpOn={pumpOn}
                style={styles.sceneImage}
              />
            </View>
            <View style={styles.pedestal} />
            {pumpOn ? <View style={styles.waterBeam} /> : null}

            <FloatingChip
              label="Nhiệt độ"
              style={styles.floatTemperature}
              tone="warning"
              unit="°C"
              value={formatNumber(sensors.temperature)}
            />
            <FloatingChip
              label="Độ ẩm đất"
              style={styles.floatSoil}
              tone={pumpOn ? "success" : "muted"}
              unit="%"
              value={formatNumber(sensors.soilMoisture)}
            />
            <FloatingChip
              label="Độ ẩm KK"
              style={styles.floatAir}
              tone="info"
              unit="%"
              value={formatNumber(sensors.airHumidity)}
            />
            <FloatingChip
              label="Máy bơm"
              style={styles.floatPump}
              tone={pumpOn ? "success" : "muted"}
              value={pumpOn ? "ON" : "OFF"}
            />
          </View>

          <View style={styles.sceneFooter}>
            <StateBadge
              pumpOn={pumpOn}
              text={pumpOn ? "Đang tưới" : "Đang nghỉ"}
            />
            <Text
              style={[
                styles.darkConnection,
                online ? styles.darkOnline : styles.darkOffline,
              ]}
            >
              {online ? "ESP32 online" : "ESP32 offline"}
            </Text>
          </View>

          <Pressable
            accessibilityLabel="Đóng mô phỏng"
            accessibilityRole="button"
            onPress={onClose}
            style={styles.bottomCloseButton}
          >
            <Text style={styles.bottomCloseText}>Đóng</Text>
          </Pressable>
        </ScrollView>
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
  style: object;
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
      style={style}
      transition={250}
    />
  );
}

function StateBadge({ pumpOn, text }: { pumpOn: boolean; text: string }) {
  return (
    <View style={[styles.statusBadge, pumpOn && styles.statusBadgeOn]}>
      <View style={[styles.pulseDot, pumpOn && styles.pulseDotOn]} />
      <Text style={[styles.statusText, pumpOn && styles.statusTextOn]}>
        {text}
      </Text>
    </View>
  );
}

function DataChip({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipLabel}>{label}</Text>
      <Text style={styles.chipValue}>
        {value}
        <Text style={styles.chipUnit}> {unit}</Text>
      </Text>
    </View>
  );
}

function FloatingChip({
  label,
  value,
  unit,
  tone,
  style,
}: {
  label: string;
  value: string;
  unit?: string;
  tone: "success" | "warning" | "info" | "muted";
  style: object;
}) {
  const foreground = {
    success: colors.primary,
    warning: colors.warning,
    info: colors.water,
    muted: "#AAB8AF",
  }[tone];

  return (
    <View style={[styles.floatingChip, style]}>
      <Text style={styles.floatingLabel}>{label}</Text>
      <Text style={[styles.floatingValue, { color: foreground }]}>
        {value}
        {unit ? <Text style={styles.floatingUnit}> {unit}</Text> : null}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "relative",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
  },
  cardPressed: { transform: [{ scale: 0.99 }] },
  image: {
    width: "100%",
    aspectRatio: 4 / 3,
    backgroundColor: colors.canvas,
  },
  topOverlay: {
    position: "absolute",
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.glass,
  },
  statusBadgeOn: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.textMuted,
  },
  pulseDotOn: { backgroundColor: colors.primary },
  statusText: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  statusTextOn: { color: colors.primary },
  connection: {
    overflow: "hidden",
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.glass,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  online: { color: colors.success },
  offline: { color: colors.danger },
  dataPanel: {
    position: "absolute",
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.md,
    flexDirection: "row",
    gap: spacing.sm,
  },
  chip: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.sm,
    backgroundColor: colors.glassStrong,
  },
  chipLabel: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: "800",
  },
  chipValue: {
    marginTop: 2,
    color: colors.text,
    fontSize: 15,
    fontWeight: "900",
  },
  chipUnit: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "800",
  },
  modalBackdrop: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: 54,
    paddingBottom: spacing.lg,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  modalTitleGroup: { flex: 1 },
  modalKicker: {
    color: colors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  modalTitle: {
    marginTop: 3,
    color: colors.text,
    fontSize: 28,
    fontWeight: "900",
  },
  closeButton: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
  },
  modalContent: {
    gap: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
  heroScene: {
    position: "relative",
    height: 500,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
  },
  backGlow: {
    position: "absolute",
    top: 48,
    left: "12%",
    right: "12%",
    height: 240,
    borderRadius: 180,
    backgroundColor: "rgba(40, 175, 199, 0.18)",
  },
  sceneImageWrap: {
    position: "absolute",
    top: 84,
    left: spacing.md,
    right: spacing.md,
    height: 265,
    borderRadius: radius.xl,
    backgroundColor: "rgba(255,255,255,0.95)",
    elevation: 10,
    shadowColor: "#000000",
    shadowOpacity: 0.28,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 16 },
  },
  sceneImage: {
    width: "100%",
    height: "100%",
  },
  pedestal: {
    position: "absolute",
    left: "20%",
    right: "20%",
    bottom: 112,
    height: 22,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.28)",
    transform: [{ scaleX: 1.16 }],
  },
  waterBeam: {
    position: "absolute",
    top: 124,
    right: "24%",
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "rgba(40, 175, 199, 0.2)",
    borderWidth: 1,
    borderColor: "rgba(40, 175, 199, 0.38)",
  },
  floatingChip: {
    position: "absolute",
    minWidth: 116,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    backgroundColor: colors.glassStrong,
    elevation: 12,
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    transform: [{ perspective: 600 }, { rotateX: "4deg" }],
  },
  floatingLabel: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  floatingValue: {
    marginTop: 4,
    fontSize: 26,
    fontWeight: "900",
  },
  floatingUnit: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  floatTemperature: { top: 28, left: spacing.md },
  floatAir: { top: 32, right: spacing.md },
  floatSoil: { bottom: 34, left: spacing.md },
  floatPump: { bottom: 36, right: spacing.md },
  sceneFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  darkConnection: {
    overflow: "hidden",
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    fontSize: typography.caption,
    fontWeight: "900",
  },
  darkOnline: { color: colors.primary },
  darkOffline: { color: colors.danger },
  bottomCloseButton: {
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
  },
  bottomCloseText: {
    color: colors.onColor,
    fontSize: typography.body,
    fontWeight: "900",
  },
});
