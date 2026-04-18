import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import colors from "@/constants/colors";

interface Props {
  amount: number;
  size?: "sm" | "md" | "lg";
}

export function CoinBadge({ amount, size = "md" }: Props) {
  const iconSize = size === "sm" ? 12 : size === "md" ? 16 : 22;
  const textSize = size === "sm" ? 12 : size === "md" ? 15 : 20;

  return (
    <View style={styles.container}>
      <Feather name="circle" size={iconSize} color={colors.light.gold} />
      <Text style={[styles.text, { fontSize: textSize }]}>{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  text: {
    color: colors.light.gold,
    fontFamily: "Inter_700Bold",
  },
});
