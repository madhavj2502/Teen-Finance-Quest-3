import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import colors from "@/constants/colors";
import { LEVEL_THRESHOLDS, LEVEL_XP_MAX, UserLevel } from "@/context/AppContext";

interface Props {
  xp: number;
  level: UserLevel;
}

export function XPBar({ xp, level }: Props) {
  const xpMin = LEVEL_THRESHOLDS[level];
  const xpMax = LEVEL_XP_MAX[level];
  const xpInLevel = Math.max(0, xp - xpMin);
  const xpForLevel = xpMax - xpMin;
  const progress = Math.min(xpInLevel / xpForLevel, 1);

  const levelColors: Record<UserLevel, string> = {
    beginner: colors.light.neonGreen,
    intermediate: colors.light.cyan,
    advanced: colors.light.gold,
  };
  const barColor = levelColors[level];

  const width = useSharedValue(0);
  React.useEffect(() => {
    width.value = withTiming(progress, { duration: 800 });
  }, [progress]);

  const animStyle = useAnimatedStyle(() => ({
    width: `${width.value * 100}%`,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.bar}>
        <Animated.View style={[styles.fill, animStyle, { backgroundColor: barColor }]} />
      </View>
      <Text style={styles.label}>
        {xpInLevel} / {xpForLevel} XP
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 4 },
  bar: {
    height: 10,
    backgroundColor: colors.light.surface3,
    borderRadius: 5,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 5,
  },
  label: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
});
