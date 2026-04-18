import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import colors from "@/constants/colors";

interface Props {
  streak: number;
}

export function StreakBadge({ streak }: Props) {
  return (
    <View style={styles.container}>
      <Feather name="zap" size={14} color={colors.light.coral} />
      <Text style={styles.text}>{streak}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "#FF6B6B22",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  text: {
    color: colors.light.coral,
    fontFamily: "Inter_700Bold",
    fontSize: 13,
  },
});
