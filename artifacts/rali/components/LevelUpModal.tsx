import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import colors from "@/constants/colors";
import { UserLevel } from "@/context/AppContext";

interface Props {
  visible: boolean;
  newLevel: UserLevel;
  onClose: () => void;
}

const LEVEL_CONFIG = {
  intermediate: {
    icon: "◆",
    color: colors.light.cyan,
    title: "Smart Spender!",
    subtitle: "You've unlocked Intermediate level",
    description: "You're ready for trickier money decisions — shopping temptations, cafe habits, and subscription traps.",
    bg: "#00d4aa",
  },
  advanced: {
    icon: "★",
    color: colors.light.gold,
    title: "Finance Pro!",
    subtitle: "You've unlocked Advanced level",
    description: "Time for the big leagues — F&O scams, stock market traps, side hustles, and complex investment decisions.",
    bg: "#FFD700",
  },
  beginner: {
    icon: "●",
    color: colors.light.primary,
    title: "Welcome!",
    subtitle: "Level 1 unlocked",
    description: "Begin your financial journey!",
    bg: "#7C3AED",
  },
};

export function LevelUpModal({ visible, newLevel, onClose }: Props) {
  const config = LEVEL_CONFIG[newLevel];
  const scale = useSharedValue(0);
  const glow = useSharedValue(1);

  useEffect(() => {
    if (visible) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      scale.value = withDelay(200, withSequence(
        withTiming(1.2, { duration: 400 }),
        withTiming(1.0, { duration: 200 }),
      ));
      glow.value = withRepeat(
        withSequence(
          withTiming(1.15, { duration: 800 }),
          withTiming(1.0, { duration: 800 })
        ),
        -1,
        true
      );
    } else {
      scale.value = 0;
    }
  }, [visible]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glow.value }],
    opacity: glow.value * 0.4 - 0.1,
  }));

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="fade">
      <Animated.View entering={FadeIn} style={styles.overlay}>
        <Animated.View entering={ZoomIn.springify()} style={styles.card}>
          {/* Glow ring */}
          <Animated.View
            style={[
              styles.glowRing,
              { borderColor: config.color },
              glowStyle,
            ]}
          />

          {/* Icon */}
          <Animated.View style={[styles.iconCircle, { backgroundColor: config.color + "22", borderColor: config.color }, iconStyle]}>
            <Text style={[styles.iconText, { color: config.color }]}>{config.icon}</Text>
          </Animated.View>

          {/* Confetti dots */}
          {[...Array(8)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.confettiDot,
                {
                  backgroundColor: [colors.light.neonGreen, colors.light.gold, colors.light.coral, colors.light.cyan, colors.light.pink][i % 5],
                  top: Math.sin((i / 8) * Math.PI * 2) * 70 + 80,
                  left: Math.cos((i / 8) * Math.PI * 2) * 70 + 130,
                  width: 8 + (i % 3) * 4,
                  height: 8 + (i % 3) * 4,
                  borderRadius: i % 2 === 0 ? 4 : 2,
                },
              ]}
            />
          ))}

          <Text style={styles.levelUpLabel}>LEVEL UP</Text>
          <Text style={[styles.title, { color: config.color }]}>{config.title}</Text>
          <Text style={styles.subtitle}>{config.subtitle}</Text>
          <Text style={styles.description}>{config.description}</Text>

          <View style={styles.unlockedBox}>
            <Feather name="unlock" size={14} color={config.color} />
            <Text style={[styles.unlockedText, { color: config.color }]}>
              New scenarios unlocked!
            </Text>
          </View>

          <Pressable
            style={[styles.btn, { backgroundColor: config.color }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              onClose();
            }}
          >
            <Text style={styles.btnText}>Let's Go!</Text>
            <Feather name="arrow-right" size={18} color="#fff" />
          </Pressable>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.75)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: colors.light.card,
    borderRadius: 28,
    padding: 28,
    alignItems: "center",
    gap: 10,
    width: "100%",
    borderWidth: 1,
    borderColor: colors.light.border,
    position: "relative",
    overflow: "visible",
  },
  glowRing: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 2,
    top: -10,
    alignSelf: "center",
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  iconText: {
    fontSize: 48,
  },
  confettiDot: {
    position: "absolute",
  },
  levelUpLabel: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    letterSpacing: 3,
    color: colors.light.mutedForeground,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  unlockedBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.light.surface2,
    marginVertical: 4,
  },
  unlockedText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  btn: {
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
    width: "100%",
    justifyContent: "center",
  },
  btnText: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 18,
  },
});
