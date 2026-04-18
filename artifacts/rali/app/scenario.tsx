import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeInUp,
  ZoomIn,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "@/constants/colors";
import { useApp, UserLevel } from "@/context/AppContext";
import { SCENARIOS, CATEGORIES, ScenarioOption } from "@/data/scenarios";
import { TimeTravelGraph } from "@/components/TimeTravelGraph";
import { LevelUpModal } from "@/components/LevelUpModal";

type Stage = "scenario" | "feedback" | "timetravel";

export default function ScenarioScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { profile, updateProfile, addXP, addCoins, addScenarioResult, updateStreak } = useApp();

  const scenario = SCENARIOS.find((s) => s.id === id);
  const [stage, setStage] = useState<Stage>("scenario");
  const [chosen, setChosen] = useState<ScenarioOption | null>(null);
  const [leveledUpTo, setLeveledUpTo] = useState<UserLevel | null>(null);

  if (!scenario) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>Scenario not found</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backLink}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const cat = CATEGORIES[scenario.category];

  const handleChoice = (option: ScenarioOption) => {
    if (chosen) return;
    setChosen(option);

    const isSmart = option.isSmart;
    Haptics.impactAsync(
      isSmart
        ? Haptics.ImpactFeedbackStyle.Heavy
        : Haptics.ImpactFeedbackStyle.Light
    );

    const newLevel = addXP(option.xpReward);
    if (newLevel) setLeveledUpTo(newLevel);
    addCoins(option.coinReward);

    const amountSaved = isSmart
      ? scenario.amount - option.cost
      : 0;

    addScenarioResult({
      scenarioId: scenario.id,
      choice: isSmart ? "smart" : "impulsive",
      amountSaved,
      xpEarned: option.xpReward,
      date: new Date().toLocaleDateString("en-IN"),
    });

    updateStreak();

    if (!profile.completedScenarios.includes(scenario.id)) {
      updateProfile({
        completedScenarios: [...profile.completedScenarios, scenario.id],
        totalSaved: isSmart
          ? profile.totalSaved + amountSaved
          : profile.totalSaved,
        totalSpent: isSmart
          ? profile.totalSpent
          : profile.totalSpent + option.cost,
      });
    }

    setTimeout(() => setStage("feedback"), 300);
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 },
      ]}
    >
      <LevelUpModal
        visible={!!leveledUpTo}
        newLevel={leveledUpTo ?? "intermediate"}
        onClose={() => setLeveledUpTo(null)}
      />
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.light.foreground} />
        </Pressable>
        <View style={[styles.catTag, { backgroundColor: cat.color + "22" }]}>
          <Text style={styles.catTagText}>{cat.icon} {cat.label}</Text>
        </View>
        <View style={styles.disclaimer}>
          <Feather name="shield" size={12} color={colors.light.cyan} />
          <Text style={styles.disclaimerText}>Simulation</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {stage === "scenario" && (
          <Animated.View entering={FadeInDown} style={styles.scenarioContent}>
            <Text style={styles.scenarioTitle}>{scenario.title}</Text>

            <View style={styles.storyCard}>
              <Text style={styles.storyText}>{scenario.story}</Text>
              <View style={styles.contextChip}>
                <Feather name="info" size={12} color={colors.light.mutedForeground} />
                <Text style={styles.contextText}>{scenario.context}</Text>
              </View>
            </View>

            <Text style={styles.choiceLabel}>What do you do?</Text>

            <View style={styles.choicesContainer}>
              {scenario.options.map((option, idx) => (
                <Animated.View
                  key={option.id}
                  entering={FadeInDown.delay(idx * 100 + 100)}
                >
                  <Pressable
                    style={[
                      styles.choiceBtn,
                      idx === 0 ? styles.choiceBtnA : styles.choiceBtnB,
                    ]}
                    onPress={() => handleChoice(option)}
                  >
                    <View style={styles.choiceBtnContent}>
                      <Text style={styles.choiceBtnText}>{option.text}</Text>
                      {option.cost > 0 && (
                        <View style={styles.costChip}>
                          <Text style={styles.costChipText}>
                            ₹{option.cost}
                          </Text>
                        </View>
                      )}
                    </View>
                    <Feather
                      name="arrow-right"
                      size={18}
                      color={idx === 0 ? colors.light.coral : colors.light.neonGreen}
                    />
                  </Pressable>
                </Animated.View>
              ))}
            </View>
          </Animated.View>
        )}

        {stage === "feedback" && chosen && (
          <Animated.View entering={FadeInUp} style={styles.feedbackContent}>
            {/* Result Banner */}
            <Animated.View
              entering={ZoomIn}
              style={[
                styles.resultBanner,
                {
                  backgroundColor: chosen.isSmart
                    ? colors.light.neonGreen + "22"
                    : colors.light.coral + "22",
                  borderColor: chosen.isSmart
                    ? colors.light.neonGreen
                    : colors.light.coral,
                },
              ]}
            >
              <Text style={styles.resultEmoji}>
                {chosen.isSmart ? "🎉" : "💸"}
              </Text>
              <Text
                style={[
                  styles.resultTitle,
                  {
                    color: chosen.isSmart
                      ? colors.light.neonGreen
                      : colors.light.coral,
                  },
                ]}
              >
                {chosen.isSmart ? "Smart Choice!" : "Oops! Impulse Win"}
              </Text>
            </Animated.View>

            {/* XP & Coin Reward */}
            <View style={styles.rewardRow}>
              <View style={styles.rewardChip}>
                <Feather name="zap" size={14} color={colors.light.primary} />
                <Text style={styles.rewardText}>+{chosen.xpReward} XP</Text>
              </View>
              <View style={styles.rewardChip}>
                <Feather name="circle" size={14} color={colors.light.gold} />
                <Text style={[styles.rewardText, { color: colors.light.gold }]}>
                  +{chosen.coinReward} coins
                </Text>
              </View>
            </View>

            {/* Feedback */}
            <View style={styles.feedbackCard}>
              <Text style={styles.feedbackTitle}>What happened?</Text>
              <Text style={styles.feedbackText}>{chosen.feedback}</Text>
            </View>

            {/* Time Travel Graph */}
            <TimeTravelGraph
              years={scenario.timeTravelData.years}
              spend={scenario.timeTravelData.spend}
              save={scenario.timeTravelData.save}
              isSmart={chosen.isSmart}
            />

            {/* Action Buttons */}
            <View style={styles.actionRow}>
              <Pressable
                style={styles.secondaryBtn}
                onPress={() => router.back()}
              >
                <Text style={styles.secondaryBtnText}>Back to Play</Text>
              </Pressable>
              <Pressable
                style={styles.primaryBtn}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.replace("/(tabs)/play");
                }}
              >
                <Text style={styles.primaryBtnText}>Next Scenario</Text>
                <Feather name="arrow-right" size={16} color="#fff" />
              </Pressable>
            </View>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: 16,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  backLink: {
    color: colors.light.primary,
    fontFamily: "Inter_600SemiBold",
    marginTop: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 8,
    gap: 10,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.light.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  catTag: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  catTagText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.mutedForeground,
  },
  disclaimer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.light.cyan + "15",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  disclaimerText: {
    fontSize: 10,
    color: colors.light.cyan,
    fontFamily: "Inter_500Medium",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  scenarioContent: {
    gap: 16,
  },
  scenarioTitle: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    lineHeight: 32,
  },
  storyCard: {
    backgroundColor: colors.light.card,
    borderRadius: colors.radius,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  storyText: {
    fontSize: 16,
    color: colors.light.foreground,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
  },
  contextChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.surface2,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  contextText: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  choiceLabel: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  choicesContainer: {
    gap: 12,
  },
  choiceBtn: {
    borderRadius: colors.radius,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1.5,
  },
  choiceBtnA: {
    backgroundColor: colors.light.coral + "15",
    borderColor: colors.light.coral + "66",
  },
  choiceBtnB: {
    backgroundColor: colors.light.neonGreen + "15",
    borderColor: colors.light.neonGreen + "66",
  },
  choiceBtnContent: {
    flex: 1,
    gap: 6,
  },
  choiceBtnText: {
    fontSize: 16,
    color: colors.light.foreground,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 22,
  },
  costChip: {
    backgroundColor: colors.light.coral + "22",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  costChipText: {
    fontSize: 12,
    color: colors.light.coral,
    fontFamily: "Inter_700Bold",
  },
  feedbackContent: {
    gap: 16,
    paddingTop: 8,
  },
  resultBanner: {
    borderRadius: colors.radius,
    borderWidth: 2,
    padding: 20,
    alignItems: "center",
    gap: 8,
  },
  resultEmoji: {
    fontSize: 40,
  },
  resultTitle: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  rewardRow: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },
  rewardChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.primary + "22",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  rewardText: {
    color: colors.light.primary,
    fontFamily: "Inter_700Bold",
    fontSize: 15,
  },
  feedbackCard: {
    backgroundColor: colors.light.card,
    borderRadius: colors.radius,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  feedbackTitle: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  feedbackText: {
    fontSize: 14,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: colors.light.surface2,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },
  secondaryBtnText: {
    color: colors.light.foreground,
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: colors.light.primary,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  primaryBtnText: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 15,
  },
});
