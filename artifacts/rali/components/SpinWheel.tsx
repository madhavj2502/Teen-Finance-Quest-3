import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import colors from "@/constants/colors";

const PRIZES = [
  { label: "50 Coins", color: colors.light.gold, amount: 50, xp: 0 },
  { label: "25 XP", color: colors.light.neonGreen, amount: 0, xp: 25 },
  { label: "100 Coins", color: colors.light.coral, amount: 100, xp: 0 },
  { label: "10 XP", color: colors.light.cyan, amount: 0, xp: 10 },
  { label: "75 Coins", color: colors.light.pink, amount: 75, xp: 0 },
  { label: "50 XP", color: colors.light.orange, amount: 0, xp: 50 },
];

interface Props {
  onReward: (coins: number, xp: number) => void;
  canSpin: boolean;
}

export function SpinWheel({ onReward, canSpin }: Props) {
  const rotation = useSharedValue(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<(typeof PRIZES)[0] | null>(null);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const spin = () => {
    if (!canSpin || spinning) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSpinning(true);
    setResult(null);

    const prizeIndex = Math.floor(Math.random() * PRIZES.length);
    const baseRotation = 1800 + prizeIndex * (360 / PRIZES.length);

    rotation.value = withSequence(
      withTiming(rotation.value + baseRotation, {
        duration: 3000,
      })
    );

    setTimeout(() => {
      const prize = PRIZES[prizeIndex];
      setResult(prize);
      setSpinning(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onReward(prize.amount, prize.xp);
    }, 3200);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Spin</Text>

      <View style={styles.wheelContainer}>
        <Animated.View style={[styles.wheel, animStyle]}>
          {PRIZES.map((prize, idx) => {
            const angle = (idx / PRIZES.length) * 360;
            const radius = 55;
            const rad = ((angle - 90) * Math.PI) / 180;
            const x = radius * Math.cos(rad);
            const y = radius * Math.sin(rad);

            return (
              <View
                key={idx}
                style={[
                  styles.segment,
                  {
                    transform: [
                      { translateX: x },
                      { translateY: y },
                    ],
                  },
                ]}
              >
                <View
                  style={[styles.dot, { backgroundColor: prize.color }]}
                />
              </View>
            );
          })}
          {PRIZES.map((prize, idx) => {
            const sliceAngle = 360 / PRIZES.length;
            const midAngle = idx * sliceAngle + sliceAngle / 2;
            const rad = ((midAngle - 90) * Math.PI) / 180;
            const r = 38;
            const x = r * Math.cos(rad);
            const y = r * Math.sin(rad);
            return (
              <View
                key={`label-${idx}`}
                style={[
                  styles.labelContainer,
                  {
                    transform: [
                      { translateX: x },
                      { translateY: y },
                    ],
                  },
                ]}
              >
                <Text style={[styles.segmentLabel, { color: prize.color }]}>
                  {prize.label}
                </Text>
              </View>
            );
          })}
        </Animated.View>

        <View style={styles.pointer}>
          <Feather name="chevron-down" size={20} color={colors.light.foreground} />
        </View>
      </View>

      <Pressable
        style={[styles.spinBtn, (!canSpin || spinning) && styles.spinBtnDisabled]}
        onPress={spin}
      >
        <Text style={styles.spinBtnText}>
          {spinning ? "Spinning..." : canSpin ? "Spin!" : "Spun Today"}
        </Text>
      </Pressable>

      {result && (
        <View style={[styles.resultChip, { backgroundColor: result.color + "22" }]}>
          <Text style={[styles.resultText, { color: result.color }]}>
            You won: {result.label}!
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 16,
  },
  title: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  wheelContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 160,
    height: 160,
  },
  wheel: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.light.surface2,
    borderWidth: 3,
    borderColor: colors.light.border,
    alignItems: "center",
    justifyContent: "center",
  },
  segment: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  labelContainer: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    width: 60,
  },
  segmentLabel: {
    fontSize: 8,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  pointer: {
    position: "absolute",
    top: -4,
    zIndex: 10,
  },
  spinBtn: {
    backgroundColor: colors.light.primary,
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 30,
  },
  spinBtnDisabled: {
    opacity: 0.5,
  },
  spinBtnText: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 16,
  },
  resultChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  resultText: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
  },
});
