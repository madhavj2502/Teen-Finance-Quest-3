import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import colors from "@/constants/colors";

interface Props {
  years: number[];
  spend: number[];
  save: number[];
  isSmart: boolean;
}

export function TimeTravelGraph({ years, spend, save, isSmart }: Props) {
  const [selectedYear, setSelectedYear] = useState(0);

  const data = isSmart ? save : spend;
  const maxValue = Math.max(...save, ...spend, 1);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Money Time Travel</Text>
      <Text style={styles.subtitle}>
        See how this decision affects your wealth
      </Text>

      <View style={styles.bars}>
        {years.map((year, idx) => {
          const barHeight = Math.max((data[idx] / maxValue) * 100, 4);
          const isSelected = selectedYear === idx;
          const barColor = isSmart ? colors.light.neonGreen : colors.light.coral;

          return (
            <Pressable
              key={year}
              style={styles.barGroup}
              onPress={() => setSelectedYear(idx)}
            >
              <View style={styles.barWrapper}>
                {isSelected && (
                  <View style={[styles.tooltip, { borderColor: barColor }]}>
                    <Text style={[styles.tooltipText, { color: barColor }]}>
                      ₹{(data[idx] / 1000).toFixed(0)}k
                    </Text>
                  </View>
                )}
                <View
                  style={[
                    styles.bar,
                    {
                      height: barHeight,
                      backgroundColor: isSelected ? barColor : barColor + "60",
                    },
                  ]}
                />
              </View>
              <Text style={[styles.yearLabel, isSelected && { color: barColor }]}>
                {year}yr
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.summary}>
        <View style={[styles.chip, { backgroundColor: isSmart ? "#00ff8722" : "#FF6B6B22" }]}>
          <Text style={[styles.chipText, { color: isSmart ? colors.light.neonGreen : colors.light.coral }]}>
            In {years[selectedYear]} year{years[selectedYear] > 1 ? "s" : ""}:{" "}
            <Text style={{ fontFamily: "Inter_700Bold" }}>
              ₹{(data[selectedYear]).toLocaleString("en-IN")}
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.light.surface,
    borderRadius: colors.radius,
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  subtitle: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: -8,
  },
  bars: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-around",
    height: 120,
    marginTop: 8,
  },
  barGroup: {
    alignItems: "center",
    gap: 6,
    flex: 1,
  },
  barWrapper: {
    alignItems: "center",
    justifyContent: "flex-end",
    height: 100,
    width: "100%",
  },
  bar: {
    width: "60%",
    borderRadius: 4,
  },
  tooltip: {
    position: "absolute",
    top: 0,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    backgroundColor: colors.light.card,
  },
  tooltipText: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
  },
  yearLabel: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  summary: {
    alignItems: "center",
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chipText: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
});
