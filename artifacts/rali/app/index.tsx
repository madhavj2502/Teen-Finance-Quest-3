import { Redirect } from "expo-router";
import React from "react";
import { useApp } from "@/context/AppContext";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import colors from "@/constants/colors";

export default function Index() {
  const { profile, isLoaded } = useApp();

  if (!isLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.light.primary} size="large" />
      </View>
    );
  }

  if (!profile.onboardingDone) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: colors.light.background,
    alignItems: "center",
    justifyContent: "center",
  },
});
