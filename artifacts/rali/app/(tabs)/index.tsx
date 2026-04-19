import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Image,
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
import { useApp, LEVEL_THRESHOLDS, LEVEL_XP_MAX } from "@/context/AppContext";
import { CHALLENGES } from "@/data/challenges";
import { SCENARIOS, CATEGORIES } from "@/data/scenarios";
import { getLevelLabel } from "@/data/quiz";
import { CoinBadge } from "@/components/CoinBadge";
import { StreakBadge } from "@/components/StreakBadge";
import { LevelUpModal } from "@/components/LevelUpModal";
import { ArticleModal } from "@/components/ArticleModal";
import { getArticleById } from "@/data/articles";

const TOP_INSET = Platform.OS === "web" ? 67 : 0;
const BOTTOM_INSET = Platform.OS === "web" ? 84 : 0;

const LEVEL_CONFIG = {
  beginner: { color: colors.light.neonGreen, next: "intermediate", label: "Money Newbie" },
  intermediate: { color: colors.light.cyan, next: "advanced", label: "Smart Spender" },
  advanced: { color: colors.light.gold, next: null, label: "Finance Pro" },
};

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { profile, scenarioHistory, levelUpPending, clearLevelUp, articlePending, clearArticle } = useApp();

  const lvlConfig = LEVEL_CONFIG[profile.level];
  const xpMin = LEVEL_THRESHOLDS[profile.level];
  const xpMax = LEVEL_XP_MAX[profile.level];
  const xpInLevel = Math.max(0, profile.xp - xpMin);
  const xpForLevel = xpMax - xpMin;
  const progressPct = Math.min(xpInLevel / xpForLevel, 1);

  const availableScenarios = SCENARIOS.filter((s) => {
    if (profile.level === "advanced") return true;
    if (profile.level === "intermediate") return s.level !== "advanced";
    return s.level === "beginner";
  });

  const completedCount = profile.completedScenarios.length;
  const smartChoices = scenarioHistory.filter((h) => h.choice === "smart").length;

  const topPaddingTotal = insets.top + TOP_INSET + 16;
  const bottomPaddingTotal = insets.bottom + BOTTOM_INSET + 20;

  return (
    <>
      <LevelUpModal
        visible={!!levelUpPending}
        newLevel={levelUpPending ?? "intermediate"}
        onClose={clearLevelUp}
      />
      <ArticleModal
        visible={!!articlePending}
        article={articlePending ? (getArticleById(articlePending) ?? null) : null}
        doneLabel="Awesome! Let's keep going"
        onDone={clearArticle}
      />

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
          <View style={styles.headerLeft}>
            <Image
              source={require("../../assets/images/money_buddy_logo_nobg.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />
            <View>
              <Text style={styles.greeting}>Hi, {profile.name}! 👋</Text>
              <Text style={[styles.levelLabel, { color: lvlConfig.color }]}>
                {getLevelLabel(profile.level)}
              </Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <StreakBadge streak={profile.streak} />
            <CoinBadge amount={profile.coins} />
          </View>
        </Animated.View>

        {/* XP Progress Bar — Duolingo style */}
        <Animated.View entering={FadeInDown.delay(60)} style={styles.xpCard}>
          <View style={styles.xpCardHeader}>
            <Text style={styles.xpLabel}>XP Progress</Text>
            <Text style={[styles.xpValue, { color: lvlConfig.color }]}>
              {xpInLevel} / {xpForLevel} XP
            </Text>
          </View>
          <View style={styles.xpBarTrack}>
            <Animated.View
              style={[
                styles.xpBarFill,
                { width: `${progressPct * 100}%`, backgroundColor: lvlConfig.color },
              ]}
            />
          </View>
          {profile.level !== "advanced" && (
            <Text style={styles.xpNextLabel}>
              {xpForLevel - xpInLevel} XP to unlock{" "}
              <Text style={{ color: lvlConfig.color, fontFamily: "Inter_700Bold" }}>
                {profile.level === "beginner" ? "Smart Spender" : "Finance Pro"}
              </Text>
            </Text>
          )}
        </Animated.View>

        {/* Simulation disclaimer */}
        <Animated.View entering={FadeInDown.delay(80)} style={styles.disclaimer}>
          <Feather name="shield" size={12} color={colors.light.cyan} />
          <Text style={styles.disclaimerText}>
            Simulation only — no real money involved
          </Text>
        </Animated.View>

        {/* Quick Stats — Duolingo-style chunky tiles */}
        <Animated.View entering={FadeInDown.delay(100)} style={styles.statsRow}>
          <View style={[styles.statCard, { borderColor: colors.light.coral + "66" }]}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={[styles.statValue, { color: colors.light.coral }]}>
              {profile.streak}
            </Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={[styles.statCard, { borderColor: colors.light.neonGreen + "66" }]}>
            <Text style={styles.statEmoji}>✅</Text>
            <Text style={[styles.statValue, { color: colors.light.neonGreen }]}>
              {smartChoices}
            </Text>
            <Text style={styles.statLabel}>Smart Choices</Text>
          </View>
          <View style={[styles.statCard, { borderColor: colors.light.gold + "66" }]}>
            <Text style={styles.statEmoji}>💰</Text>
            <Text style={[styles.statValue, { color: colors.light.gold }]}>
              ₹{(profile.totalSaved / 1000).toFixed(0)}k
            </Text>
            <Text style={styles.statLabel}>Simul. Saved</Text>
          </View>
        </Animated.View>

        {/* Active Challenges preview */}
        <Animated.View entering={FadeInDown.delay(140)}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Active Challenges</Text>
            <Pressable onPress={() => router.push("/(tabs)/play")}>
              <Text style={styles.seeAll}>See all</Text>
            </Pressable>
          </View>
          <View style={styles.challengePreviewList}>
            {CHALLENGES.slice(0, 2).map((c) => {
              const done = profile.completedChallenges?.includes(c.id) ?? false;
              return (
                <Pressable
                  key={c.id}
                  style={[styles.challengePreviewCard, done && styles.challengePreviewDone]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    router.push("/(tabs)/play");
                  }}
                >
                  <View style={[styles.challengeCheck, done && styles.challengeCheckDone]}>
                    {done ? (
                      <Feather name="check" size={16} color="#fff" />
                    ) : (
                      <Feather name="target" size={16} color={colors.light.cyan} />
                    )}
                  </View>
                  <View style={styles.challengePreviewInfo}>
                    <Text style={[styles.challengePreviewTitle, done && { color: colors.light.neonGreen }]}>
                      {c.title}
                    </Text>
                    <Text style={styles.challengePreviewDesc} numberOfLines={1}>
                      {c.description}
                    </Text>
                  </View>
                  <View style={styles.challengeXPChip}>
                    <Text style={styles.challengeXPText}>+{c.xpReward} XP</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>

        {/* Today's Scenarios */}
        <Animated.View entering={FadeInDown.delay(180)}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Today's Lessons</Text>
            <Pressable onPress={() => router.push("/(tabs)/play")}>
              <Text style={styles.seeAll}>View path</Text>
            </Pressable>
          </View>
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
                    style={[styles.scenarioCard, isDone && styles.scenarioCardDone]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                      router.push({
                        pathname: "/scenario",
                        params: { id: scenario.id },
                      });
                    }}
                  >
                    {/* Big check overlay */}
                    <View style={[styles.scenarioIconWrap, isDone && { backgroundColor: colors.light.neonGreen }]}>
                      {isDone ? (
                        <Feather name="check" size={20} color="#fff" />
                      ) : (
                        <Text style={styles.scenarioEmoji}>{cat.icon}</Text>
                      )}
                    </View>

                    <View style={styles.scenarioInfo}>
                      <Text style={[styles.scenarioTitle, isDone && styles.textDone]}>
                        {scenario.title}
                      </Text>
                      <Text style={styles.scenarioCategory}>{cat.label}</Text>
                    </View>

                    {isDone ? (
                      <View style={styles.donePill}>
                        <Text style={styles.donePillText}>Done</Text>
                      </View>
                    ) : (
                      <View style={styles.xpPill}>
                        <Text style={styles.xpPillText}>
                          +{scenario.options[1].xpReward} XP
                        </Text>
                      </View>
                    )}
                  </Pressable>
                </Animated.View>
              );
            })}
          </View>
        </Animated.View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { paddingHorizontal: 20, gap: 18 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerLogo: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#090D28",
  },
  greeting: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  levelLabel: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    marginTop: 2,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  // XP Card
  xpCard: {
    backgroundColor: colors.light.card,
    borderRadius: 20,
    padding: 18,
    gap: 10,
    borderWidth: 2,
    borderColor: colors.light.neonGreen + "44",
    borderBottomWidth: 5,
    borderBottomColor: colors.light.cardShadow,
  },
  xpCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  xpLabel: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.foreground,
  },
  xpValue: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  xpBarTrack: {
    height: 12,
    backgroundColor: colors.light.surface3,
    borderRadius: 6,
    overflow: "hidden",
  },
  xpBarFill: {
    height: "100%",
    borderRadius: 6,
  },
  xpNextLabel: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
  },

  disclaimer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.cyan + "15",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  disclaimerText: {
    fontSize: 11,
    color: colors.light.cyan,
    fontFamily: "Inter_600SemiBold",
  },

  // Stats
  statsRow: { flexDirection: "row", gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: colors.light.card,
    borderRadius: 18,
    padding: 14,
    alignItems: "center",
    gap: 4,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderBottomColor: colors.light.cardShadow,
  },
  statEmoji: { fontSize: 22 },
  statValue: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
  },
  statLabel: {
    fontSize: 10,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },

  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  seeAll: {
    fontSize: 13,
    color: colors.light.primary,
    fontFamily: "Inter_600SemiBold",
  },

  // Challenge previews
  challengePreviewList: { gap: 10 },
  challengePreviewCard: {
    backgroundColor: colors.light.card,
    borderRadius: 18,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 2,
    borderColor: colors.light.border,
    borderBottomWidth: 4,
    borderBottomColor: colors.light.cardShadow,
  },
  challengePreviewDone: {
    borderColor: colors.light.neonGreen + "66",
    backgroundColor: "#121840",
  },
  challengeCheck: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.light.cyan + "22",
    alignItems: "center",
    justifyContent: "center",
  },
  challengeCheckDone: { backgroundColor: colors.light.neonGreen },
  challengePreviewInfo: { flex: 1 },
  challengePreviewTitle: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  challengePreviewDesc: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  challengeXPChip: {
    backgroundColor: colors.light.primary + "22",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  challengeXPText: {
    fontSize: 11,
    color: colors.light.primary,
    fontFamily: "Inter_700Bold",
  },

  // Scenario list
  scenarioList: { gap: 10 },
  scenarioCard: {
    backgroundColor: colors.light.card,
    borderRadius: 18,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 2,
    borderColor: colors.light.border,
    borderBottomWidth: 4,
    borderBottomColor: colors.light.cardShadow,
  },
  scenarioCardDone: {
    borderColor: colors.light.neonGreen + "66",
    backgroundColor: "#121840",
  },
  scenarioIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.light.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  scenarioEmoji: { fontSize: 22 },
  scenarioInfo: { flex: 1 },
  scenarioTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.foreground,
  },
  textDone: { color: colors.light.neonGreen },
  scenarioCategory: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  donePill: {
    backgroundColor: colors.light.neonGreen,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  donePillText: {
    fontSize: 11,
    color: "#040613",
    fontFamily: "Inter_700Bold",
  },
  xpPill: {
    backgroundColor: colors.light.primary + "22",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 12,
  },
  xpPillText: {
    fontSize: 11,
    color: colors.light.primary,
    fontFamily: "Inter_700Bold",
  },
});
