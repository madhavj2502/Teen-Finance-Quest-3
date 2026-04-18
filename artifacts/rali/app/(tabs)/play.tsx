import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";
import colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { SCENARIOS, CATEGORIES } from "@/data/scenarios";
import { CHALLENGES } from "@/data/challenges";
import { SpinWheel } from "@/components/SpinWheel";

const TOP_INSET = Platform.OS === "web" ? 67 : 0;
const BOTTOM_INSET = Platform.OS === "web" ? 84 : 0;

type PlayTab = "scenarios" | "challenges" | "spin";

export default function PlayScreen() {
  const insets = useSafeAreaInsets();
  const { profile, addCoins, addXP } = useApp();
  const [activeTab, setActiveTab] = useState<PlayTab>("scenarios");
  const [spunToday, setSpunToday] = useState(false);

  const allScenarios = SCENARIOS.filter(
    (s) =>
      s.level === profile.level ||
      (profile.level !== "beginner") ||
      s.level === "beginner"
  );

  const handleSpinReward = (coins: number, xp: number) => {
    if (coins > 0) addCoins(coins);
    if (xp > 0) addXP(xp);
    setSpunToday(true);
  };

  const topPaddingTotal = insets.top + TOP_INSET + 16;
  const bottomPaddingTotal = insets.bottom + BOTTOM_INSET + 16;

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPaddingTotal, paddingBottom: bottomPaddingTotal },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Play & Learn</Text>
        <Text style={styles.screenSub}>
          Make decisions. See consequences. Level up.
        </Text>

        {/* Tab Bar */}
        <View style={styles.tabBar}>
          {(["scenarios", "challenges", "spin"] as PlayTab[]).map((tab) => (
            <Pressable
              key={tab}
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive,
                ]}
              >
                {tab === "scenarios" ? "Scenarios" : tab === "challenges" ? "Challenges" : "Spin"}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Scenarios Tab */}
        {activeTab === "scenarios" && (
          <Animated.View entering={FadeInDown} style={styles.tabContent}>
            <Text style={styles.sectionLabel}>
              {profile.level === "beginner" && "Beginner — Build your basics"}
              {profile.level === "intermediate" && "Intermediate — Getting smart"}
              {profile.level === "advanced" && "Advanced — Big moves"}
            </Text>
            {SCENARIOS.map((scenario, idx) => {
              const cat = CATEGORIES[scenario.category];
              const isDone = profile.completedScenarios.includes(scenario.id);
              const isLocked =
                scenario.level === "advanced" && profile.level === "beginner";

              return (
                <Animated.View
                  key={scenario.id}
                  entering={FadeInDown.delay(idx * 50)}
                >
                  <Pressable
                    style={[
                      styles.card,
                      isDone && styles.cardDone,
                      isLocked && styles.cardLocked,
                    ]}
                    onPress={() => {
                      if (isLocked) return;
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      router.push({
                        pathname: "/scenario",
                        params: { id: scenario.id },
                      });
                    }}
                  >
                    <View style={[styles.cardIcon, { backgroundColor: cat.color + "22" }]}>
                      <Text style={styles.cardIconText}>{cat.icon}</Text>
                    </View>
                    <View style={styles.cardBody}>
                      <View style={styles.cardTitleRow}>
                        <Text style={styles.cardTitle}>{scenario.title}</Text>
                        <View style={[
                          styles.levelBadge,
                          { backgroundColor: getLevelColor(scenario.level) + "22" }
                        ]}>
                          <Text style={[styles.levelBadgeText, { color: getLevelColor(scenario.level) }]}>
                            {scenario.level}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.cardDesc} numberOfLines={2}>
                        {scenario.story}
                      </Text>
                      <View style={styles.cardFooter}>
                        <Text style={styles.cardCategory}>{cat.label}</Text>
                        {isDone ? (
                          <View style={styles.doneChip}>
                            <Feather name="check" size={10} color={colors.light.neonGreen} />
                            <Text style={styles.doneChipText}>Done</Text>
                          </View>
                        ) : isLocked ? (
                          <View style={styles.lockedChip}>
                            <Feather name="lock" size={10} color={colors.light.mutedForeground} />
                            <Text style={styles.lockedChipText}>Locked</Text>
                          </View>
                        ) : (
                          <Text style={styles.xpReward}>
                            +{scenario.options[1].xpReward} XP
                          </Text>
                        )}
                      </View>
                    </View>
                  </Pressable>
                </Animated.View>
              );
            })}
          </Animated.View>
        )}

        {/* Challenges Tab */}
        {activeTab === "challenges" && (
          <Animated.View entering={FadeInDown} style={styles.tabContent}>
            {CHALLENGES.map((challenge, idx) => {
              const hasBadge = profile.badges.includes(challenge.badge);
              return (
                <Animated.View
                  key={challenge.id}
                  entering={FadeInDown.delay(idx * 60)}
                >
                  <View style={[styles.card, hasBadge && styles.cardDone]}>
                    <View style={[styles.cardIcon, { backgroundColor: colors.light.cyan + "22" }]}>
                      <Feather name="target" size={20} color={colors.light.cyan} />
                    </View>
                    <View style={styles.cardBody}>
                      <Text style={styles.cardTitle}>{challenge.title}</Text>
                      <Text style={styles.cardDesc}>{challenge.description}</Text>
                      <View style={styles.cardFooter}>
                        <View style={styles.rewardRow}>
                          <Text style={styles.xpReward}>+{challenge.xpReward} XP</Text>
                          <Text style={styles.coinReward}>+{challenge.coinReward} coins</Text>
                        </View>
                        {hasBadge ? (
                          <View style={styles.doneChip}>
                            <Text style={styles.doneChipText}>Completed</Text>
                          </View>
                        ) : (
                          <Text style={styles.duration}>{challenge.duration} days</Text>
                        )}
                      </View>
                    </View>
                  </View>
                </Animated.View>
              );
            })}
          </Animated.View>
        )}

        {/* Spin Tab */}
        {activeTab === "spin" && (
          <Animated.View entering={FadeInDown} style={styles.spinContainer}>
            <SpinWheel onReward={handleSpinReward} canSpin={!spunToday} />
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

function getLevelColor(level: string) {
  if (level === "advanced") return colors.light.gold;
  if (level === "intermediate") return colors.light.cyan;
  return colors.light.primary;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  content: {
    paddingHorizontal: 20,
    gap: 16,
  },
  screenTitle: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  screenSub: {
    fontSize: 14,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: -8,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: colors.light.surface,
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  tabBtnActive: {
    backgroundColor: colors.light.primary,
  },
  tabText: {
    color: colors.light.mutedForeground,
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
  },
  tabTextActive: {
    color: "#fff",
  },
  tabContent: {
    gap: 12,
  },
  sectionLabel: {
    fontSize: 13,
    color: colors.light.cyan,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: colors.light.card,
    borderRadius: colors.radius,
    padding: 14,
    flexDirection: "row",
    gap: 12,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  cardDone: {
    borderColor: colors.light.neonGreen + "44",
    opacity: 0.8,
  },
  cardLocked: {
    opacity: 0.5,
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  cardIconText: {
    fontSize: 20,
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.foreground,
    flex: 1,
  },
  levelBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
  levelBadgeText: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    textTransform: "capitalize",
  },
  cardDesc: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    lineHeight: 17,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  cardCategory: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  doneChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: colors.light.neonGreen + "22",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  doneChipText: {
    fontSize: 10,
    color: colors.light.neonGreen,
    fontFamily: "Inter_600SemiBold",
  },
  lockedChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: colors.light.surface2,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  lockedChipText: {
    fontSize: 10,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_600SemiBold",
  },
  xpReward: {
    fontSize: 11,
    color: colors.light.primary,
    fontFamily: "Inter_700Bold",
  },
  rewardRow: {
    flexDirection: "row",
    gap: 8,
  },
  coinReward: {
    fontSize: 11,
    color: colors.light.gold,
    fontFamily: "Inter_700Bold",
  },
  duration: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  spinContainer: {
    alignItems: "center",
    gap: 24,
    paddingVertical: 20,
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
