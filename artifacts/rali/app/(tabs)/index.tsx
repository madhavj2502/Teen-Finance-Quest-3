import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeInRight,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { CHALLENGES } from "@/data/challenges";
import { SCENARIOS, CATEGORIES } from "@/data/scenarios";
import { getLevelLabel } from "@/data/quiz";
import { CoinBadge } from "@/components/CoinBadge";
import { StreakBadge } from "@/components/StreakBadge";
import { XPBar } from "@/components/XPBar";

const TOP_INSET = Platform.OS === "web" ? 67 : 0;
const BOTTOM_INSET = Platform.OS === "web" ? 84 : 0;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { profile, scenarioHistory, addCoins, addXP } = useApp();

  const availableScenarios = SCENARIOS.filter(
    (s) =>
      s.level === profile.level ||
      (profile.level === "intermediate" && s.level === "beginner") ||
      (profile.level === "advanced")
  );

  const completedCount = profile.completedScenarios.length;
  const smartChoices = scenarioHistory.filter((h) => h.choice === "smart").length;

  const topPaddingTotal = insets.top + TOP_INSET + 16;
  const bottomPaddingTotal = insets.bottom + BOTTOM_INSET + 16;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: topPaddingTotal, paddingBottom: bottomPaddingTotal },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Animated.View entering={FadeInDown.delay(0)} style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Hey {profile.name} 👋
          </Text>
          <Text style={styles.subGreeting}>
            {getLevelLabel(profile.level)} · Level Up!
          </Text>
        </View>
        <View style={styles.headerRight}>
          <StreakBadge streak={profile.streak} />
          <CoinBadge amount={profile.coins} />
        </View>
      </Animated.View>

      {/* XP Bar */}
      <Animated.View entering={FadeInDown.delay(50)} style={styles.xpContainer}>
        <XPBar xp={profile.xp} level={profile.level} />
      </Animated.View>

      {/* Disclaimer Banner */}
      <Animated.View entering={FadeInDown.delay(80)} style={styles.disclaimer}>
        <Feather name="shield" size={12} color={colors.light.cyan} />
        <Text style={styles.disclaimerText}>
          Simulation only — no real money involved
        </Text>
      </Animated.View>

      {/* Quick Stats */}
      <Animated.View entering={FadeInDown.delay(100)} style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{completedCount}</Text>
          <Text style={styles.statLabel}>Scenarios</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: colors.light.neonGreen }]}>
            {smartChoices}
          </Text>
          <Text style={styles.statLabel}>Smart Choices</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: colors.light.gold }]}>
            ₹{(profile.totalSaved / 1000).toFixed(0)}k
          </Text>
          <Text style={styles.statLabel}>Simul. Saved</Text>
        </View>
      </Animated.View>

      {/* Daily Challenge */}
      <Animated.View entering={FadeInDown.delay(150)}>
        <Text style={styles.sectionTitle}>Active Challenge</Text>
        <Pressable
          style={styles.challengeCard}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push("/(tabs)/play");
          }}
        >
          <View style={styles.challengeLeft}>
            <Feather name="target" size={24} color={colors.light.cyan} />
            <View>
              <Text style={styles.challengeTitle}>{CHALLENGES[0].title}</Text>
              <Text style={styles.challengeDesc}>{CHALLENGES[0].description}</Text>
            </View>
          </View>
          <View style={styles.challengeReward}>
            <Text style={styles.challengeXP}>+{CHALLENGES[0].xpReward} XP</Text>
          </View>
        </Pressable>
      </Animated.View>

      {/* Today's Scenarios */}
      <Animated.View entering={FadeInDown.delay(200)}>
        <Text style={styles.sectionTitle}>Today's Scenarios</Text>
        <View style={styles.scenarioList}>
          {availableScenarios.slice(0, 4).map((scenario, idx) => {
            const cat = CATEGORIES[scenario.category];
            const isDone = profile.completedScenarios.includes(scenario.id);

            return (
              <Animated.View
                key={scenario.id}
                entering={FadeInRight.delay(idx * 60)}
              >
                <Pressable
                  style={[styles.scenarioCard, isDone && styles.scenarioDone]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    router.push({
                      pathname: "/scenario",
                      params: { id: scenario.id },
                    });
                  }}
                >
                  <View style={[styles.catIcon, { backgroundColor: cat.color + "22" }]}>
                    <Text style={styles.catIconText}>{cat.icon}</Text>
                  </View>
                  <View style={styles.scenarioInfo}>
                    <Text style={styles.scenarioTitle}>{scenario.title}</Text>
                    <Text style={styles.scenarioCategory}>{cat.label}</Text>
                  </View>
                  <View style={styles.scenarioRight}>
                    {isDone ? (
                      <Feather name="check-circle" size={20} color={colors.light.neonGreen} />
                    ) : (
                      <View style={styles.xpChip}>
                        <Text style={styles.xpChipText}>
                          +{scenario.options[1].xpReward} XP
                        </Text>
                      </View>
                    )}
                  </View>
                </Pressable>
              </Animated.View>
            );
          })}
        </View>
        <Pressable
          style={styles.seeAllBtn}
          onPress={() => router.push("/(tabs)/play")}
        >
          <Text style={styles.seeAllText}>See all scenarios</Text>
          <Feather name="arrow-right" size={14} color={colors.light.primary} />
        </Pressable>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  content: {
    paddingHorizontal: 20,
    gap: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  greeting: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  subGreeting: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  xpContainer: {
    marginTop: -4,
  },
  disclaimer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.cyan + "15",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  disclaimerText: {
    fontSize: 11,
    color: colors.light.cyan,
    fontFamily: "Inter_500Medium",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.light.card,
    borderRadius: colors.radius,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  statValue: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  statLabel: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    marginBottom: 10,
  },
  challengeCard: {
    backgroundColor: colors.light.card,
    borderRadius: colors.radius,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: colors.light.cyan + "44",
  },
  challengeLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  challengeTitle: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  challengeDesc: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
    maxWidth: 200,
  },
  challengeReward: {
    backgroundColor: colors.light.cyan + "22",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  challengeXP: {
    fontSize: 12,
    color: colors.light.cyan,
    fontFamily: "Inter_700Bold",
  },
  scenarioList: {
    gap: 10,
  },
  scenarioCard: {
    backgroundColor: colors.light.card,
    borderRadius: colors.radius,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  scenarioDone: {
    opacity: 0.7,
  },
  catIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  catIconText: {
    fontSize: 20,
  },
  scenarioInfo: {
    flex: 1,
  },
  scenarioTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.foreground,
  },
  scenarioCategory: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  scenarioRight: {
    alignItems: "flex-end",
  },
  xpChip: {
    backgroundColor: colors.light.primary + "22",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  xpChipText: {
    fontSize: 11,
    color: colors.light.primary,
    fontFamily: "Inter_700Bold",
  },
  seeAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "center",
    marginTop: 8,
    padding: 8,
  },
  seeAllText: {
    color: colors.light.primary,
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
  },
});
