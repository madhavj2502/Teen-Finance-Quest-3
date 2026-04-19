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
  withTiming,
} from "react-native-reanimated";
import colors from "@/constants/colors";

// Prizes ordered lowest → highest value. Weight determines probability.
// Total weight = 100 → each unit = 1%.
const PRIZES = [
  { label: "15 XP",   color: colors.light.cyan,       amount: 0,  xp: 15, weight: 30, emoji: "⚡" },
  { label: "20 XP",   color: colors.light.neonGreen,  amount: 0,  xp: 20, weight: 24, emoji: "⚡" },
  { label: "25 XP",   color: "#9B6DFF",               amount: 0,  xp: 25, weight: 16, emoji: "⚡" },
  { label: "15 🪙",   color: colors.light.gold,       amount: 15, xp: 0,  weight: 13, emoji: "🪙" },
  { label: "30 XP",   color: colors.light.orange,     amount: 0,  xp: 30, weight: 8,  emoji: "⚡" },
  { label: "25 🪙",   color: "#FFB347",               amount: 25, xp: 0,  weight: 5,  emoji: "🪙" },
  { label: "35 🪙",   color: colors.light.pink,       amount: 35, xp: 0,  weight: 3,  emoji: "🪙" },
  { label: "50 🪙",   color: colors.light.gold,       amount: 50, xp: 0,  weight: 1,  emoji: "🏆" },
] as const;

const SEGMENT_COUNT = PRIZES.length;
const SEGMENT_DEG = 360 / SEGMENT_COUNT; // 45°

function weightedRandom(): number {
  const totalWeight = PRIZES.reduce((s, p) => s + p.weight, 0);
  let rand = Math.random() * totalWeight;
  for (let i = 0; i < PRIZES.length; i++) {
    rand -= PRIZES[i].weight;
    if (rand <= 0) return i;
  }
  return PRIZES.length - 1;
}

function daysUntilNextSpin(lastSpinDate: string | null): number {
  if (!lastSpinDate) return 0;
  const last = new Date(lastSpinDate).getTime();
  const now = Date.now();
  const diff = 14 * 24 * 60 * 60 * 1000 - (now - last);
  return Math.max(0, Math.ceil(diff / (24 * 60 * 60 * 1000)));
}

interface Props {
  onReward: (coins: number, xp: number) => void;
  canSpin: boolean;
  lastSpinDate: string | null;
}

export function SpinWheel({ onReward, canSpin, lastSpinDate }: Props) {
  const rotation = useSharedValue(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<typeof PRIZES[number] | null>(null);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const spin = () => {
    if (!canSpin || spinning) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setSpinning(true);
    setResult(null);

    const prizeIndex = weightedRandom();
    // Land the pointer (top) on the chosen segment.
    // Prize 0 sits at angle 0°, prize 1 at 45°, etc.
    // We add 5+ full rotations for drama.
    const fullSpins = 5 * 360;
    const segmentOffset = prizeIndex * SEGMENT_DEG + SEGMENT_DEG / 2;
    const targetAngle = fullSpins + (360 - segmentOffset);

    rotation.value = withTiming(rotation.value + targetAngle, { duration: 3500 });

    setTimeout(() => {
      const prize = PRIZES[prizeIndex];
      setResult(prize);
      setSpinning(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onReward(prize.amount, prize.xp);
    }, 3700);
  };

  const daysLeft = daysUntilNextSpin(lastSpinDate);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bi-Weekly Spin 🎡</Text>
      <Text style={styles.subtitle}>1 free spin every 14 days</Text>

      {/* Wheel */}
      <View style={styles.wheelOuter}>
        {/* Pointer arrow at top */}
        <View style={styles.pointer}>
          <View style={styles.pointerArrow} />
        </View>

        <Animated.View style={[styles.wheel, animStyle]}>
          {PRIZES.map((prize, idx) => {
            const angle = idx * SEGMENT_DEG;
            const rad = ((angle - 90) * Math.PI) / 180;
            const r = 58;
            const x = r * Math.cos(rad);
            const y = r * Math.sin(rad);
            const labelRad = ((angle + SEGMENT_DEG / 2 - 90) * Math.PI) / 180;
            const lr = 42;
            const lx = lr * Math.cos(labelRad);
            const ly = lr * Math.sin(labelRad);

            return (
              <View key={idx}>
                {/* Segment divider dot on rim */}
                <View
                  style={[
                    styles.rimDot,
                    { transform: [{ translateX: x }, { translateY: y }] },
                  ]}
                />
                {/* Prize label in segment center */}
                <View
                  style={[
                    styles.labelWrap,
                    { transform: [{ translateX: lx }, { translateY: ly }] },
                  ]}
                >
                  <Text style={styles.labelEmoji}>{prize.emoji}</Text>
                  <Text style={[styles.labelText, { color: prize.color }]}>
                    {prize.label}
                  </Text>
                </View>
              </View>
            );
          })}
          {/* Center hub */}
          <View style={styles.hub}>
            <Text style={styles.hubText}>SPIN</Text>
          </View>
        </Animated.View>
      </View>

      {/* Spin button */}
      <Pressable
        style={[styles.spinBtn, (!canSpin || spinning) && styles.spinBtnDisabled]}
        onPress={spin}
      >
        <Text style={styles.spinBtnText}>
          {spinning ? "Spinning..." : canSpin ? "Spin Now!" : `Next spin in ${daysLeft}d`}
        </Text>
        {!spinning && canSpin && (
          <Feather name="rotate-cw" size={16} color="#fff" />
        )}
      </Pressable>

      {/* Countdown info */}
      {!canSpin && !spinning && (
        <View style={styles.countdownBox}>
          <Feather name="clock" size={14} color={colors.light.cyan} />
          <Text style={styles.countdownText}>
            {daysLeft === 1 ? "Come back tomorrow!" : `${daysLeft} days until your next spin`}
          </Text>
        </View>
      )}

      {/* Result */}
      {result && (
        <Animated.View style={[styles.resultChip, { borderColor: result.color }]}>
          <Text style={styles.resultEmoji}>{result.emoji}</Text>
          <Text style={[styles.resultText, { color: result.color }]}>
            You won {result.label}!
          </Text>
        </Animated.View>
      )}

      {/* Prize table */}
      <View style={styles.prizeTable}>
        <Text style={styles.prizeTableTitle}>Prize Odds</Text>
        {[...PRIZES].reverse().map((p, i) => (
          <View key={i} style={styles.prizeRow}>
            <Text style={styles.prizeEmoji}>{p.emoji}</Text>
            <Text style={[styles.prizeName, { color: p.color }]}>{p.label}</Text>
            <View style={styles.prizeBarTrack}>
              <View
                style={[
                  styles.prizeBarFill,
                  {
                    width: `${p.weight}%`,
                    backgroundColor: p.color,
                  },
                ]}
              />
            </View>
            <Text style={styles.prizeChance}>{p.weight}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 14,
    paddingBottom: 8,
  },
  title: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  subtitle: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: -8,
  },

  // Wheel
  wheelOuter: {
    width: 200,
    height: 200,
    alignItems: "center",
    justifyContent: "center",
  },
  pointer: {
    position: "absolute",
    top: 0,
    zIndex: 20,
    alignItems: "center",
  },
  pointerArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 18,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: colors.light.foreground,
  },
  wheel: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.light.surface2,
    borderWidth: 4,
    borderColor: colors.light.border,
    alignItems: "center",
    justifyContent: "center",
  },
  rimDot: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.light.border,
  },
  labelWrap: {
    position: "absolute",
    alignItems: "center",
    width: 52,
  },
  labelEmoji: {
    fontSize: 9,
  },
  labelText: {
    fontSize: 8,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  hub: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.light.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#1A8A4A",
  },
  hubText: {
    fontSize: 8,
    fontFamily: "Inter_700Bold",
    color: "#fff",
    letterSpacing: 0.5,
  },

  // Spin button
  spinBtn: {
    backgroundColor: colors.light.primary,
    paddingHorizontal: 36,
    paddingVertical: 15,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderBottomWidth: 4,
    borderBottomColor: "#1A8A4A",
  },
  spinBtnDisabled: { opacity: 0.5 },
  spinBtnText: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 16,
  },

  // Countdown
  countdownBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.cyan + "18",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  countdownText: {
    fontSize: 13,
    color: colors.light.cyan,
    fontFamily: "Inter_600SemiBold",
  },

  // Result
  resultChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 2,
    backgroundColor: colors.light.surface2,
  },
  resultEmoji: { fontSize: 20 },
  resultText: {
    fontFamily: "Inter_700Bold",
    fontSize: 16,
  },

  // Prize table
  prizeTable: {
    width: "100%",
    gap: 6,
    marginTop: 4,
    backgroundColor: colors.light.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  prizeTableTitle: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    marginBottom: 4,
  },
  prizeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  prizeEmoji: { fontSize: 12, width: 18 },
  prizeName: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    width: 48,
  },
  prizeBarTrack: {
    flex: 1,
    height: 6,
    backgroundColor: colors.light.surface3,
    borderRadius: 3,
    overflow: "hidden",
  },
  prizeBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  prizeChance: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    color: colors.light.mutedForeground,
    width: 28,
    textAlign: "right",
  },
});
