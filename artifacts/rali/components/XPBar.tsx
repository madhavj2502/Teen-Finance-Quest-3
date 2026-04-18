import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import colors from "@/constants/colors";

interface Props {
  xp: number;
  level: string;
}

const LEVEL_THRESHOLDS = { beginner: 500, intermediate: 2000, advanced: 5000 };

export function XPBar({ xp, level }: Props) {
  const max =
    level === "beginner"
      ? 500
      : level === "intermediate"
      ? 2000
      : 5000;
  const progress = Math.min(xp / max, 1);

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
        <Animated.View style={[styles.fill, animStyle]} />
      </View>
      <Text style={styles.label}>
        {xp} / {max} XP
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 4 },
  bar: {
    height: 8,
    backgroundColor: colors.light.surface3,
    borderRadius: 4,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: colors.light.neonGreen,
    borderRadius: 4,
  },
  label: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
});
