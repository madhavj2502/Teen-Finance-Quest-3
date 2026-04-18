import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  FadeInDown,
  ZoomIn,
} from "react-native-reanimated";
import colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { SCENARIOS, CATEGORIES } from "@/data/scenarios";
import { CHALLENGES } from "@/data/challenges";
import { SpinWheel } from "@/components/SpinWheel";
import { LevelUpModal } from "@/components/LevelUpModal";

const TOP_INSET = Platform.OS === "web" ? 67 : 0;
const BOTTOM_INSET = Platform.OS === "web" ? 84 : 0;

type PlayTab = "path" | "challenges" | "spin";

// Group scenarios by level
const BEGINNER_SCENARIOS = SCENARIOS.filter((s) => s.level === "beginner");
const INTERMEDIATE_SCENARIOS = SCENARIOS.filter((s) => s.level === "intermediate");
const ADVANCED_SCENARIOS = SCENARIOS.filter((s) => s.level === "advanced");

const UNIT_CONFIG = {
  beginner: {
    color: colors.light.neonGreen,
    bgColor: "#58CC0222",
    borderColor: "#58CC02",
    label: "Unit 1",
    title: "Money Basics",
    subtitle: "Food, UPI & everyday decisions",
    icon: "🌱",
  },
  intermediate: {
    color: colors.light.cyan,
    bgColor: "#1CB0F622",
    borderColor: "#1CB0F6",
    label: "Unit 2",
    title: "Smart Spender",
    subtitle: "Shopping, habits & subscriptions",
    icon: "💡",
  },
  advanced: {
    color: colors.light.gold,
    bgColor: "#FFD70022",
    borderColor: "#FFD700",
    label: "Unit 3",
    title: "Finance Pro",
    subtitle: "Investing, trading & side hustles",
    icon: "🚀",
  },
};

export default function PlayScreen() {
  const insets = useSafeAreaInsets();
  const { profile, addCoins, addXP, completeChallenge, levelUpPending, clearLevelUp } = useApp();
  const [activeTab, setActiveTab] = useState<PlayTab>("path");
  const [spunToday, setSpunToday] = useState(false);

  const handleSpinReward = (coins: number, xp: number) => {
    if (coins > 0) addCoins(coins);
    if (xp > 0) addXP(xp);
    setSpunToday(true);
  };

  const handleCompleteChallenge = (challenge: typeof CHALLENGES[0]) => {
    if (profile.completedChallenges?.includes(challenge.id)) return;
    Alert.alert(
      `Complete "${challenge.title}"?`,
      `Did you complete this challenge? You'll earn +${challenge.xpReward} XP and +${challenge.coinReward} coins!`,
      [
        { text: "Not yet", style: "cancel" },
        {
          text: "Yes, I did it!",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            completeChallenge(challenge.id, challenge.xpReward, challenge.coinReward);
          },
        },
      ]
    );
  };

  const topPaddingTotal = insets.top + TOP_INSET + 16;
  const bottomPaddingTotal = insets.bottom + BOTTOM_INSET + 20;

  const isLevelLocked = (level: "beginner" | "intermediate" | "advanced") => {
    if (level === "beginner") return false;
    if (level === "intermediate") return profile.level === "beginner";
    if (level === "advanced") return profile.level !== "advanced";
    return true;
  };

  return (
    <View style={styles.container}>
      <LevelUpModal
        visible={!!levelUpPending}
        newLevel={levelUpPending ?? "intermediate"}
        onClose={clearLevelUp}
      />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPaddingTotal, paddingBottom: bottomPaddingTotal },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Play & Learn</Text>

        {/* Tab Bar — Duolingo style pill */}
        <View style={styles.tabBar}>
          {([
            { id: "path", label: "Path" },
            { id: "challenges", label: "Challenges" },
            { id: "spin", label: "Spin" },
          ] as { id: PlayTab; label: string }[]).map((tab) => (
            <Pressable
              key={tab.id}
              style={[styles.tabBtn, activeTab === tab.id && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab.id && styles.tabTextActive,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* PATH TAB — Duolingo unit path */}
        {activeTab === "path" && (
          <Animated.View entering={FadeInDown} style={styles.pathContainer}>
            {(["beginner", "intermediate", "advanced"] as const).map((lvl) => {
              const unit = UNIT_CONFIG[lvl];
              const scenarios =
                lvl === "beginner"
                  ? BEGINNER_SCENARIOS
                  : lvl === "intermediate"
                  ? INTERMEDIATE_SCENARIOS
                  : ADVANCED_SCENARIOS;
              const locked = isLevelLocked(lvl);
              const completedInUnit = scenarios.filter((s) =>
                profile.completedScenarios.includes(s.id)
              ).length;
              const unitComplete = completedInUnit === scenarios.length;

              return (
                <View key={lvl} style={styles.unit}>
                  {/* Unit Header */}
                  <View
                    style={[
                      styles.unitHeader,
                      { borderColor: unit.borderColor, backgroundColor: unit.bgColor },
                      locked && styles.unitHeaderLocked,
                    ]}
                  >
                    <View style={styles.unitHeaderLeft}>
                      <Text style={styles.unitEmoji}>{unit.icon}</Text>
                      <View>
                        <Text style={[styles.unitLabel, { color: unit.color }, locked && styles.lockedText]}>
                          {unit.label} {locked ? "🔒" : unitComplete ? "✓" : ""}
                        </Text>
                        <Text style={[styles.unitTitle, locked && styles.lockedText]}>
                          {unit.title}
                        </Text>
                        <Text style={[styles.unitSub, locked && styles.lockedText]}>
                          {unit.subtitle}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.unitProgress}>
                      <Text style={[styles.unitProgressText, { color: unit.color }]}>
                        {completedInUnit}/{scenarios.length}
                      </Text>
                    </View>
                  </View>

                  {/* Path nodes */}
                  <View style={styles.pathNodes}>
                    {/* Connector line */}
                    <View style={[styles.connectorLine, { backgroundColor: locked ? colors.light.border : unit.color + "33" }]} />

                    {scenarios.map((scenario, idx) => {
                      const cat = CATEGORIES[scenario.category];
                      const isDone = profile.completedScenarios.includes(scenario.id);
                      const isActive = !locked && !isDone;

                      // Alternate left/right like Duolingo
                      const isRight = idx % 2 !== 0;

                      return (
                        <View
                          key={scenario.id}
                          style={[
                            styles.nodeRow,
                            isRight && styles.nodeRowRight,
                          ]}
                        >
                          {/* Spacer for zig-zag */}
                          {isRight && <View style={styles.nodespacer} />}

                          <Animated.View
                            entering={FadeInDown.delay(idx * 60)}
                            style={styles.nodeWrapper}
                          >
                            <Pressable
                              style={[
                                styles.nodeBtn,
                                isDone && styles.nodeBtnDone,
                                isActive && { borderColor: unit.borderColor, backgroundColor: unit.bgColor },
                                locked && styles.nodeBtnLocked,
                              ]}
                              onPress={() => {
                                if (locked) return;
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                                router.push({ pathname: "/scenario", params: { id: scenario.id } });
                              }}
                            >
                              {isDone ? (
                                <Animated.View entering={ZoomIn} style={styles.doneCheckCircle}>
                                  <Feather name="check" size={22} color="#fff" />
                                </Animated.View>
                              ) : locked ? (
                                <Feather name="lock" size={22} color={colors.light.mutedForeground} />
                              ) : (
                                <Text style={styles.nodeEmoji}>{cat.icon}</Text>
                              )}
                            </Pressable>
                            {/* Label below node */}
                            <Text
                              style={[
                                styles.nodeLabel,
                                isDone && { color: colors.light.neonGreen },
                                locked && styles.lockedText,
                              ]}
                              numberOfLines={2}
                            >
                              {scenario.title}
                            </Text>
                            {!locked && !isDone && (
                              <View style={[styles.xpPill, { backgroundColor: unit.color + "22" }]}>
                                <Text style={[styles.xpPillText, { color: unit.color }]}>
                                  +{scenario.options[1].xpReward} XP
                                </Text>
                              </View>
                            )}
                          </Animated.View>

                          {!isRight && <View style={styles.nodespacer} />}
                        </View>
                      );
                    })}

                    {/* Unit complete banner */}
                    {unitComplete && (
                      <Animated.View entering={ZoomIn} style={[styles.unitCompleteBanner, { borderColor: unit.borderColor }]}>
                        <Text style={styles.unitCompleteEmoji}>🏆</Text>
                        <Text style={[styles.unitCompleteText, { color: unit.color }]}>
                          Unit Complete!
                        </Text>
                      </Animated.View>
                    )}
                  </View>
                </View>
              );
            })}
          </Animated.View>
        )}

        {/* CHALLENGES TAB */}
        {activeTab === "challenges" && (
          <Animated.View entering={FadeInDown} style={styles.challengesList}>
            <Text style={styles.challengesIntro}>
              Complete real-life challenges to earn big XP bonuses
            </Text>
            {CHALLENGES.map((challenge, idx) => {
              const done = profile.completedChallenges?.includes(challenge.id) ?? false;
              return (
                <Animated.View
                  key={challenge.id}
                  entering={FadeInDown.delay(idx * 60)}
                >
                  <View style={[styles.challengeCard, done && styles.challengeCardDone]}>
                    {/* Tick or icon */}
                    <View style={[styles.challengeIconCol, done && styles.challengeIconColDone]}>
                      {done ? (
                        <Animated.View entering={ZoomIn} style={styles.bigCheckCircle}>
                          <Feather name="check" size={24} color="#fff" />
                        </Animated.View>
                      ) : (
                        <View style={styles.challengeIconCircle}>
                          <Feather name="target" size={22} color={colors.light.cyan} />
                        </View>
                      )}
                    </View>

                    <View style={styles.challengeBody}>
                      <View style={styles.challengeTitleRow}>
                        <Text style={[styles.challengeTitle, done && styles.challengeTitleDone]}>
                          {challenge.title}
                        </Text>
                        {done && (
                          <View style={styles.completedBadge}>
                            <Text style={styles.completedBadgeText}>Done!</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.challengeDesc}>{challenge.description}</Text>

                      {/* Duration chips */}
                      <View style={styles.challengeMeta}>
                        <View style={styles.metaChip}>
                          <Feather name="clock" size={10} color={colors.light.mutedForeground} />
                          <Text style={styles.metaChipText}>{challenge.duration} days</Text>
                        </View>
                        <View style={[styles.metaChip, { backgroundColor: "#7C3AED22" }]}>
                          <Text style={[styles.metaChipText, { color: colors.light.primary }]}>
                            +{challenge.xpReward} XP
                          </Text>
                        </View>
                        <View style={[styles.metaChip, { backgroundColor: "#FFD70022" }]}>
                          <Text style={[styles.metaChipText, { color: colors.light.gold }]}>
                            +{challenge.coinReward} coins
                          </Text>
                        </View>
                      </View>

                      {!done && (
                        <Pressable
                          style={styles.markDoneBtn}
                          onPress={() => handleCompleteChallenge(challenge)}
                        >
                          <Feather name="check-circle" size={14} color="#fff" />
                          <Text style={styles.markDoneBtnText}>Mark as Complete</Text>
                        </Pressable>
                      )}
                    </View>
                  </View>
                </Animated.View>
              );
            })}
          </Animated.View>
        )}

        {/* SPIN TAB */}
        {activeTab === "spin" && (
          <Animated.View entering={FadeInDown} style={styles.spinContainer}>
            <View style={styles.spinCard}>
              <SpinWheel onReward={handleSpinReward} canSpin={!spunToday} />
            </View>
            <View style={styles.spinInfo}>
              <Feather name="info" size={14} color={colors.light.mutedForeground} />
              <Text style={styles.spinInfoText}>
                Spin once daily to earn bonus coins and XP
              </Text>
            </View>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { paddingHorizontal: 20, gap: 18 },

  screenTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },

  // Tab bar
  tabBar: {
    flexDirection: "row",
    backgroundColor: colors.light.surface,
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: "center",
  },
  tabBtnActive: { backgroundColor: colors.light.primary },
  tabText: {
    color: colors.light.mutedForeground,
    fontFamily: "Inter_700Bold",
    fontSize: 13,
  },
  tabTextActive: { color: "#fff" },

  // PATH
  pathContainer: { gap: 28 },
  unit: { gap: 0 },
  unitHeader: {
    borderWidth: 2,
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  unitHeaderLocked: {
    backgroundColor: colors.light.surface2,
    borderColor: colors.light.border,
  },
  unitHeaderLeft: { flexDirection: "row", alignItems: "center", gap: 12, flex: 1 },
  unitEmoji: { fontSize: 32 },
  unitLabel: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  unitTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    marginTop: 1,
  },
  unitSub: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  unitProgress: { alignItems: "center" },
  unitProgressText: { fontSize: 18, fontFamily: "Inter_700Bold" },

  pathNodes: { position: "relative", paddingBottom: 8, gap: 10 },
  connectorLine: {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: 3,
    marginLeft: -1.5,
    borderRadius: 2,
  },

  nodeRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    paddingHorizontal: 8,
  },
  nodeRowRight: { justifyContent: "flex-end" },
  nodespacer: { flex: 1 },

  nodeWrapper: {
    alignItems: "center",
    width: 110,
    gap: 6,
    zIndex: 2,
  },
  nodeBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: colors.light.border,
    backgroundColor: colors.light.surface,
    alignItems: "center",
    justifyContent: "center",
    // Duolingo 3D bottom shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  nodeBtnDone: {
    borderColor: colors.light.neonGreen,
    backgroundColor: colors.light.neonGreen,
  },
  nodeBtnLocked: {
    borderColor: colors.light.border,
    backgroundColor: colors.light.surface2,
    opacity: 0.6,
  },
  nodeEmoji: { fontSize: 28 },
  doneCheckCircle: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  nodeLabel: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.foreground,
    textAlign: "center",
    maxWidth: 110,
  },
  xpPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  xpPillText: { fontSize: 11, fontFamily: "Inter_700Bold" },

  lockedText: { color: colors.light.mutedForeground },

  unitCompleteBanner: {
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 2,
    backgroundColor: colors.light.surface,
    marginTop: 8,
    zIndex: 2,
  },
  unitCompleteEmoji: { fontSize: 20 },
  unitCompleteText: { fontSize: 14, fontFamily: "Inter_700Bold" },

  // CHALLENGES
  challengesList: { gap: 14 },
  challengesIntro: {
    fontSize: 14,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginBottom: -4,
  },
  challengeCard: {
    backgroundColor: colors.light.card,
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    gap: 14,
    borderWidth: 2,
    borderColor: colors.light.border,
    // 3D Duolingo shadow
    borderBottomWidth: 4,
    borderBottomColor: colors.light.cardShadow,
  },
  challengeCardDone: {
    borderColor: colors.light.neonGreen + "66",
    borderBottomColor: "#1a401a",
    backgroundColor: "#1a2d1a",
  },
  challengeIconCol: {
    width: 50,
    alignItems: "center",
    paddingTop: 4,
  },
  challengeIconColDone: {},
  bigCheckCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.light.neonGreen,
    alignItems: "center",
    justifyContent: "center",
  },
  challengeIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.light.cyan + "22",
    alignItems: "center",
    justifyContent: "center",
  },
  challengeBody: { flex: 1, gap: 6 },
  challengeTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  challengeTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    flex: 1,
  },
  challengeTitleDone: { color: colors.light.neonGreen },
  completedBadge: {
    backgroundColor: colors.light.neonGreen,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  completedBadgeText: {
    fontSize: 11,
    color: "#0f2200",
    fontFamily: "Inter_700Bold",
  },
  challengeDesc: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    lineHeight: 19,
  },
  challengeMeta: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 2 },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.light.surface2,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  metaChipText: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_600SemiBold",
  },
  markDoneBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.neonGreen,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 30,
    alignSelf: "flex-start",
    marginTop: 4,
  },
  markDoneBtnText: {
    color: "#0f2200",
    fontFamily: "Inter_700Bold",
    fontSize: 13,
  },

  // SPIN
  spinContainer: { alignItems: "center", gap: 20, paddingVertical: 10 },
  spinCard: {
    backgroundColor: colors.light.card,
    borderRadius: 24,
    padding: 24,
    borderWidth: 2,
    borderColor: colors.light.border,
    borderBottomWidth: 5,
    borderBottomColor: colors.light.cardShadow,
    width: "100%",
    alignItems: "center",
  },
  spinInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  spinInfoText: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
});
