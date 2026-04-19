import { Feather } from "@expo/vector-icons";
import React, { useMemo } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "@/constants/colors";
import { UserProfile, ScenarioResult } from "@/context/AppContext";
import { getLevelLabel } from "@/data/quiz";
import { SCENARIOS } from "@/data/scenarios";

interface Props {
  visible: boolean;
  onClose: () => void;
  profile: UserProfile;
  scenarioHistory: ScenarioResult[];
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function ParentReportModal({ visible, onClose, profile, scenarioHistory }: Props) {
  const insets = useSafeAreaInsets();
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  const monthLabel = `${MONTH_NAMES[thisMonth]} ${thisYear}`;

  const monthlyHistory = useMemo(() => {
    return scenarioHistory.filter((h) => {
      const d = new Date(h.date);
      return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    });
  }, [scenarioHistory, thisMonth, thisYear]);

  const smartCount = monthlyHistory.filter((h) => h.choice === "smart").length;
  const impulsiveCount = monthlyHistory.filter((h) => h.choice === "impulsive").length;
  const totalXP = monthlyHistory.reduce((sum, h) => sum + h.xpEarned, 0);
  const totalSaved = monthlyHistory.reduce((sum, h) => sum + h.amountSaved, 0);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    monthlyHistory.forEach((h) => {
      const scenario = SCENARIOS.find((s) => s.id === h.scenarioId);
      if (scenario) {
        counts[scenario.category] = (counts[scenario.category] ?? 0) + 1;
      }
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3);
  }, [monthlyHistory]);

  const smartPct = monthlyHistory.length > 0
    ? Math.round((smartCount / monthlyHistory.length) * 100)
    : 0;

  const grade =
    smartPct >= 80 ? "Excellent 🏆" :
    smartPct >= 60 ? "Good 👍" :
    smartPct >= 40 ? "Needs Improvement ⚠️" :
    "Struggling 📚";

  const gradeColor =
    smartPct >= 80 ? colors.light.neonGreen :
    smartPct >= 60 ? colors.light.cyan :
    smartPct >= 40 ? colors.light.gold :
    colors.light.coral;

  const dobText = profile.dob ?? "Not set";
  let ageText = "";
  if (profile.dob) {
    const parts = profile.dob.split("/");
    if (parts.length === 3) {
      const bd = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
      let age = now.getFullYear() - bd.getFullYear();
      const mDiff = now.getMonth() - bd.getMonth();
      if (mDiff < 0 || (mDiff === 0 && now.getDate() < bd.getDate())) age--;
      ageText = `${age} years old`;
    }
  }

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={[styles.container, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }]}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Parent Report</Text>
            <Text style={styles.headerSub}>{monthLabel}</Text>
          </View>
          <Pressable style={styles.closeBtn} onPress={onClose}>
            <Feather name="x" size={20} color={colors.light.foreground} />
          </Pressable>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Disclaimer */}
          <Animated.View entering={FadeInDown} style={styles.disclaimerRow}>
            <Feather name="shield" size={13} color={colors.light.cyan} />
            <Text style={styles.disclaimerText}>
              100% simulated learning. No real money involved. Data stored on device only.
            </Text>
          </Animated.View>

          {/* Student Card */}
          <Animated.View entering={FadeInDown.delay(50)} style={styles.studentCard}>
            <View style={styles.studentAvatar}>
              <Text style={styles.studentAvatarText}>{profile.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{profile.name}</Text>
              <Text style={styles.studentMeta}>{getLevelLabel(profile.level)}{ageText ? ` · ${ageText}` : ""}</Text>
              {profile.studentId ? (
                <Text style={styles.studentId}>ID: {profile.studentId}</Text>
              ) : null}
            </View>
            <View style={[styles.gradeChip, { backgroundColor: gradeColor + "22" }]}>
              <Text style={[styles.gradeText, { color: gradeColor }]}>{grade}</Text>
            </View>
          </Animated.View>

          {/* Monthly Summary */}
          <Animated.View entering={FadeInDown.delay(80)}>
            <Text style={styles.sectionLabel}>This Month's Activity</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <Text style={[styles.statValue, { color: colors.light.primary }]}>{monthlyHistory.length}</Text>
                <Text style={styles.statLabel}>Scenarios Played</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={[styles.statValue, { color: colors.light.neonGreen }]}>{smartCount}</Text>
                <Text style={styles.statLabel}>Smart Choices</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={[styles.statValue, { color: colors.light.coral }]}>{impulsiveCount}</Text>
                <Text style={styles.statLabel}>Impulsive Choices</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={[styles.statValue, { color: colors.light.gold }]}>{totalXP}</Text>
                <Text style={styles.statLabel}>XP Earned</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={[styles.statValue, { color: colors.light.cyan }]}>₹{totalSaved.toLocaleString("en-IN")}</Text>
                <Text style={styles.statLabel}>Simulated Savings</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={[styles.statValue, { color: colors.light.pink }]}>{profile.streak}</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </View>
            </View>
          </Animated.View>

          {/* Smart Choice Rate */}
          {monthlyHistory.length > 0 && (
            <Animated.View entering={FadeInDown.delay(120)} style={styles.smartRateCard}>
              <View style={styles.smartRateHeader}>
                <Text style={styles.sectionLabel}>Smart Choice Rate</Text>
                <Text style={[styles.smartRatePct, { color: gradeColor }]}>{smartPct}%</Text>
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${smartPct}%`, backgroundColor: gradeColor }]} />
              </View>
              <Text style={styles.smartRateNote}>
                {smartPct >= 70
                  ? `${profile.name} is making excellent financial decisions this month.`
                  : smartPct >= 50
                  ? `${profile.name} is learning well. Encourage discussing why impulsive choices feel tempting.`
                  : `${profile.name} may benefit from more guidance on budgeting and resisting impulse buys.`}
              </Text>
            </Animated.View>
          )}

          {/* Top Categories */}
          {categoryCounts.length > 0 && (
            <Animated.View entering={FadeInDown.delay(150)}>
              <Text style={styles.sectionLabel}>Topics Explored</Text>
              <View style={styles.categoryList}>
                {categoryCounts.map(([cat, count]) => (
                  <View key={cat} style={styles.categoryRow}>
                    <Text style={styles.categoryName}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</Text>
                    <View style={styles.categoryCountChip}>
                      <Text style={styles.categoryCount}>{count} scenario{count > 1 ? "s" : ""}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </Animated.View>
          )}

          {/* Overall Progress */}
          <Animated.View entering={FadeInDown.delay(180)} style={styles.overallCard}>
            <Text style={styles.sectionLabel}>All-Time Progress</Text>
            <View style={styles.overallRow}>
              <Feather name="award" size={16} color={colors.light.gold} />
              <Text style={styles.overallText}>Level: {getLevelLabel(profile.level)}</Text>
            </View>
            <View style={styles.overallRow}>
              <Feather name="target" size={16} color={colors.light.primary} />
              <Text style={styles.overallText}>Total XP: {profile.xp}</Text>
            </View>
            <View style={styles.overallRow}>
              <Feather name="check-circle" size={16} color={colors.light.neonGreen} />
              <Text style={styles.overallText}>Total scenarios: {profile.completedScenarios.length}</Text>
            </View>
            <View style={styles.overallRow}>
              <Feather name="zap" size={16} color={colors.light.coral} />
              <Text style={styles.overallText}>Longest streak: {profile.streak} days</Text>
            </View>
          </Animated.View>

          {/* No Activity */}
          {monthlyHistory.length === 0 && (
            <Animated.View entering={FadeInDown.delay(100)} style={styles.emptyBox}>
              <Text style={styles.emptyEmoji}>📭</Text>
              <Text style={styles.emptyText}>No activity recorded in {monthLabel} yet.</Text>
              <Text style={styles.emptySubText}>Encourage {profile.name} to play at least 3 scenarios this week!</Text>
            </Animated.View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  headerSub: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.light.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
    gap: 16,
  },
  disclaimerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.light.cyan + "18",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 11,
    color: colors.light.cyan,
    fontFamily: "Inter_400Regular",
    lineHeight: 16,
  },
  studentCard: {
    backgroundColor: colors.light.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  studentAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.light.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  studentAvatarText: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: "#fff",
  },
  studentInfo: {
    flex: 1,
    gap: 2,
  },
  studentName: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  studentMeta: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  studentId: {
    fontSize: 11,
    color: colors.light.cyan,
    fontFamily: "Inter_500Medium",
  },
  gradeChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  gradeText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    color: colors.light.mutedForeground,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  statBox: {
    width: "30%",
    backgroundColor: colors.light.card,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    gap: 3,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  statValue: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
  },
  statLabel: {
    fontSize: 9,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
  smartRateCard: {
    backgroundColor: colors.light.card,
    borderRadius: 16,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  smartRateHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  smartRatePct: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
  },
  progressTrack: {
    height: 8,
    backgroundColor: colors.light.surface2,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  smartRateNote: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },
  categoryList: {
    gap: 8,
  },
  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.light.card,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  categoryName: {
    fontSize: 14,
    color: colors.light.foreground,
    fontFamily: "Inter_500Medium",
  },
  categoryCountChip: {
    backgroundColor: colors.light.surface2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  categoryCount: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  overallCard: {
    backgroundColor: colors.light.card,
    borderRadius: 16,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  overallRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  overallText: {
    fontSize: 14,
    color: colors.light.foreground,
    fontFamily: "Inter_500Medium",
  },
  emptyBox: {
    alignItems: "center",
    paddingVertical: 32,
    gap: 8,
  },
  emptyEmoji: { fontSize: 44 },
  emptyText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.foreground,
    textAlign: "center",
  },
  emptySubText: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 20,
  },
});
