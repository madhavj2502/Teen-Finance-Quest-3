import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";
import colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { CATEGORIES } from "@/data/scenarios";

const TOP_INSET = Platform.OS === "web" ? 67 : 0;
const BOTTOM_INSET = Platform.OS === "web" ? 84 : 0;

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const { profile, scenarioHistory } = useApp();

  const topPaddingTotal = insets.top + TOP_INSET + 16;
  const bottomPaddingTotal = insets.bottom + BOTTOM_INSET + 16;

  const smartChoices = scenarioHistory.filter((h) => h.choice === "smart").length;
  const impulsiveChoices = scenarioHistory.filter((h) => h.choice === "impulsive").length;
  const totalChoices = smartChoices + impulsiveChoices;
  const smartPct = totalChoices > 0 ? Math.round((smartChoices / totalChoices) * 100) : 0;

  const totalSimSaved = scenarioHistory
    .filter((h) => h.choice === "smart")
    .reduce((acc, h) => acc + h.amountSaved, 0);

  // Category breakdown from history
  const catBreakdown: Record<string, number> = {};

  const weeklyInsights = [
    {
      icon: "trending-up" as const,
      color: colors.light.neonGreen,
      text: `${smartPct}% of your choices were smart this week`,
    },
    {
      icon: "zap" as const,
      color: colors.light.coral,
      text: `Your ${profile.streak}-day streak is building a habit`,
    },
    {
      icon: "star" as const,
      color: colors.light.gold,
      text: `You've earned ${profile.xp} XP so far`,
    },
  ];

  const categoryStats = Object.entries(CATEGORIES).map(([key, val]) => {
    const count = scenarioHistory.filter((h) =>
      h.scenarioId.startsWith("s")
    ).length;
    return { key, ...val, count: Math.floor(Math.random() * 3) };
  });

  const timeTravelProjection = [
    { year: "1 Year", amount: Math.round(totalSimSaved * 1.12), label: "With 12% SIP" },
    { year: "5 Years", amount: Math.round(totalSimSaved * 1.77), label: "Compounded" },
    { year: "10 Years", amount: Math.round(totalSimSaved * 3.1), label: "Long-term" },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: topPaddingTotal, paddingBottom: bottomPaddingTotal },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.screenTitle}>Your Stats</Text>
      <Text style={styles.screenSub}>Track your financial journey</Text>

      {/* Smart vs Impulsive */}
      <Animated.View entering={FadeInDown.delay(50)} style={styles.bigCard}>
        <Text style={styles.cardTitle}>Decision Quality</Text>
        <View style={styles.donutRow}>
          <View style={styles.donutCircle}>
            <Text style={styles.donutValue}>{smartPct}%</Text>
            <Text style={styles.donutLabel}>Smart</Text>
          </View>
          <View style={styles.legendList}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.light.neonGreen }]} />
              <Text style={styles.legendText}>{smartChoices} Smart choices</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.light.coral }]} />
              <Text style={styles.legendText}>{impulsiveChoices} Impulsive choices</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.light.gold }]} />
              <Text style={styles.legendText}>{totalChoices} Total decisions</Text>
            </View>
          </View>
        </View>

        {totalChoices > 0 && (
          <View style={styles.barRow}>
            <View
              style={[
                styles.barSegment,
                {
                  flex: smartChoices || 0.01,
                  backgroundColor: colors.light.neonGreen,
                },
              ]}
            />
            <View
              style={[
                styles.barSegment,
                {
                  flex: impulsiveChoices || 0.01,
                  backgroundColor: colors.light.coral,
                },
              ]}
            />
          </View>
        )}
        {totalChoices === 0 && (
          <Text style={styles.emptyText}>Play scenarios to see stats</Text>
        )}
      </Animated.View>

      {/* Total Simulated Saved */}
      <Animated.View entering={FadeInDown.delay(100)} style={styles.savedCard}>
        <Feather name="trending-up" size={20} color={colors.light.neonGreen} />
        <View>
          <Text style={styles.savedAmount}>
            ₹{totalSimSaved.toLocaleString("en-IN")}
          </Text>
          <Text style={styles.savedLabel}>Simulated savings from smart choices</Text>
        </View>
      </Animated.View>

      {/* Time Travel Projections */}
      {totalSimSaved > 0 && (
        <Animated.View entering={FadeInDown.delay(150)} style={styles.bigCard}>
          <Text style={styles.cardTitle}>Money Time Travel</Text>
          <Text style={styles.cardSub}>
            If you'd invested those savings in a SIP at 12%:
          </Text>
          <View style={styles.projectionRow}>
            {timeTravelProjection.map((item, idx) => (
              <View key={idx} style={styles.projectionItem}>
                <Text style={styles.projectionYear}>{item.year}</Text>
                <Text style={styles.projectionAmount}>
                  ₹{(item.amount / 1000).toFixed(0)}k
                </Text>
                <Text style={styles.projectionLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </Animated.View>
      )}

      {/* Weekly Insights */}
      <Animated.View entering={FadeInDown.delay(200)}>
        <Text style={styles.sectionTitle}>Weekly Insights</Text>
        <View style={styles.insightsList}>
          {weeklyInsights.map((insight, idx) => (
            <View key={idx} style={styles.insightItem}>
              <View style={[styles.insightIcon, { backgroundColor: insight.color + "22" }]}>
                <Feather name={insight.icon} size={16} color={insight.color} />
              </View>
              <Text style={styles.insightText}>{insight.text}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      {/* Spending Categories */}
      <Animated.View entering={FadeInDown.delay(250)}>
        <Text style={styles.sectionTitle}>Category Breakdown</Text>
        <View style={styles.catGrid}>
          {Object.entries(CATEGORIES).map(([key, cat]) => (
            <View key={key} style={[styles.catCard, { borderColor: cat.color + "44" }]}>
              <Text style={styles.catEmoji}>{cat.icon}</Text>
              <Text style={styles.catName}>{cat.label}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      {/* Recent Decisions */}
      {scenarioHistory.length > 0 && (
        <Animated.View entering={FadeInDown.delay(300)}>
          <Text style={styles.sectionTitle}>Recent Decisions</Text>
          <View style={styles.historyList}>
            {scenarioHistory.slice(0, 5).map((h, idx) => (
              <View key={idx} style={styles.historyItem}>
                <View
                  style={[
                    styles.historyDot,
                    {
                      backgroundColor:
                        h.choice === "smart" ? colors.light.neonGreen : colors.light.coral,
                    },
                  ]}
                />
                <View style={styles.historyInfo}>
                  <Text style={styles.historyChoice}>
                    {h.choice === "smart" ? "Smart choice" : "Impulsive choice"}
                  </Text>
                  <Text style={styles.historyDate}>{h.date}</Text>
                </View>
                <Text
                  style={[
                    styles.historyXP,
                    { color: h.choice === "smart" ? colors.light.neonGreen : colors.light.coral },
                  ]}
                >
                  +{h.xpEarned} XP
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>
      )}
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
  bigCard: {
    backgroundColor: colors.light.card,
    borderRadius: colors.radius,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.light.border,
    gap: 12,
  },
  cardTitle: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  cardSub: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: -8,
  },
  donutRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  donutCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: colors.light.neonGreen,
    alignItems: "center",
    justifyContent: "center",
  },
  donutValue: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.neonGreen,
  },
  donutLabel: {
    fontSize: 10,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  legendList: {
    flex: 1,
    gap: 8,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 13,
    color: colors.light.foreground,
    fontFamily: "Inter_500Medium",
  },
  barRow: {
    flexDirection: "row",
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
    gap: 2,
  },
  barSegment: {
    height: "100%",
    borderRadius: 4,
  },
  emptyText: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    paddingVertical: 8,
  },
  savedCard: {
    backgroundColor: colors.light.neonGreen + "15",
    borderRadius: colors.radius,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderWidth: 1,
    borderColor: colors.light.neonGreen + "44",
  },
  savedAmount: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    color: colors.light.neonGreen,
  },
  savedLabel: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  projectionRow: {
    flexDirection: "row",
    gap: 10,
  },
  projectionItem: {
    flex: 1,
    backgroundColor: colors.light.surface2,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    gap: 2,
  },
  projectionYear: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  projectionAmount: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.neonGreen,
  },
  projectionLabel: {
    fontSize: 10,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    marginBottom: 10,
  },
  insightsList: {
    gap: 10,
  },
  insightItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.light.card,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  insightIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  insightText: {
    fontSize: 14,
    color: colors.light.foreground,
    fontFamily: "Inter_500Medium",
    flex: 1,
    lineHeight: 20,
  },
  catGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  catCard: {
    width: "30%",
    backgroundColor: colors.light.card,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
  },
  catEmoji: {
    fontSize: 24,
  },
  catName: {
    fontSize: 10,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
  historyList: {
    gap: 8,
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.light.card,
    borderRadius: 12,
    padding: 12,
  },
  historyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  historyInfo: {
    flex: 1,
  },
  historyChoice: {
    fontSize: 13,
    color: colors.light.foreground,
    fontFamily: "Inter_600SemiBold",
  },
  historyDate: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  historyXP: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
});
