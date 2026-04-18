import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import colors from "@/constants/colors";

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  gradient?: string[];
  bordered?: boolean;
}

export function GradientCard({ children, style, bordered = false }: Props) {
  return (
    <View style={[styles.card, bordered && styles.bordered, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.light.card,
    borderRadius: colors.radius,
    padding: 16,
  },
  bordered: {
    borderWidth: 1,
    borderColor: colors.light.border,
  },
});
