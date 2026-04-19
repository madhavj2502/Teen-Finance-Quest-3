import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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
import { BankConnectModal } from "@/components/BankConnectModal";
import { ParentReportModal } from "@/components/ParentReportModal";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";
import colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { MOCK_LEADERBOARD } from "@/data/leaderboard";
import { getLevelLabel } from "@/data/quiz";
import { BADGES } from "@/data/challenges";
import { XPBar } from "@/components/XPBar";
import { CoinBadge } from "@/components/CoinBadge";
import { StreakBadge } from "@/components/StreakBadge";

const TOP_INSET = Platform.OS === "web" ? 67 : 0;
const BOTTOM_INSET = Platform.OS === "web" ? 84 : 0;

type ProfileTab = "profile" | "leaderboard" | "badges";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { profile, scenarioHistory, resetApp, isBirthdayMonth } = useApp();
  const [activeTab, setActiveTab] = useState<ProfileTab>("profile");
  const [showBank, setShowBank] = useState(false);
  const [showParentReport, setShowParentReport] = useState(false);

  const topPaddingTotal = insets.top + TOP_INSET + 16;
  const bottomPaddingTotal = insets.bottom + BOTTOM_INSET + 16;

  const smartChoices = scenarioHistory.filter((h) => h.choice === "smart").length;

  const leaderboardWithUser = [
    {
      id: "me",
      name: profile.name + " (You)",
      xp: profile.xp,
      level: getLevelLabel(profile.level),
      streak: profile.streak,
      avatar: profile.name.charAt(0).toUpperCase(),
    },
    ...MOCK_LEADERBOARD,
  ]
    .sort((a, b) => b.xp - a.xp)
    .map((entry, idx) => ({ ...entry, rank: idx + 1 }));

  const userRank = leaderboardWithUser.find((e) => e.id === "me")?.rank ?? 0;

  const handleReset = () => {
    Alert.alert(
      "Reset Progress",
      "This will erase all your progress. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            resetApp();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
  };

  return (
    <>
      <BankConnectModal visible={showBank} onClose={() => setShowBank(false)} />
      <ParentReportModal
        visible={showParentReport}
        onClose={() => setShowParentReport(false)}
        profile={profile}
        scenarioHistory={scenarioHistory}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPaddingTotal, paddingBottom: bottomPaddingTotal },
        ]}
        showsVerticalScrollIndicator={false}
      >
      {/* Profile Header */}
      <Animated.View entering={FadeInDown} style={styles.profileHeader}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>
            {profile.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View>
          <Text style={styles.profileName}>{profile.name}</Text>
          <Text style={styles.profileLevel}>{getLevelLabel(profile.level)}</Text>
        </View>
        <View style={styles.headerStats}>
          <StreakBadge streak={profile.streak} />
          <CoinBadge amount={profile.coins} />
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(50)}>
        <XPBar xp={profile.xp} level={profile.level} />
      </Animated.View>

      {/* Birthday Month Banner */}
      {isBirthdayMonth && (
        <Animated.View entering={FadeInDown.delay(60)} style={styles.birthdayBanner}>
          <Text style={styles.birthdayEmoji}>🎂</Text>
          <View style={styles.birthdayTextCol}>
            <Text style={styles.birthdayTitle}>Happy Birthday Month, {profile.name.split(" ")[0]}!</Text>
            <Text style={styles.birthdaySub}>+20 bonus coins have been added to your wallet</Text>
          </View>
          <Text style={styles.birthdayCoins}>+20 🪙</Text>
        </Animated.View>
      )}

      {/* Parent Report Button */}
      <Animated.View entering={FadeInDown.delay(70)}>
        <Pressable
          style={styles.parentReportBtn}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setShowParentReport(true);
          }}
        >
          <View style={styles.parentReportLeft}>
            <View style={styles.parentReportIcon}>
              <Feather name="users" size={18} color={colors.light.primary} />
            </View>
            <View>
              <Text style={styles.parentReportTitle}>Parent Monthly Report</Text>
              <Text style={styles.parentReportSub}>View this month's progress</Text>
            </View>
          </View>
          <Feather name="chevron-right" size={18} color={colors.light.mutedForeground} />
        </Pressable>
      </Animated.View>

      {/* Bank Account Card */}
      <Animated.View entering={FadeInDown.delay(80)}>
        <Pressable
          style={[
            styles.bankCard,
            profile.bank?.connected && styles.bankCardConnected,
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setShowBank(true);
          }}
        >
          <View style={styles.bankCardLeft}>
            <Text style={styles.bankCardIcon}>🏦</Text>
            <View>
              <Text style={styles.bankCardTitle}>
                {profile.bank?.connected ? profile.bank.bankName : "Connect Your Bank"}
              </Text>
              <Text style={styles.bankCardSub}>
                {profile.bank?.connected
                  ? `₹${profile.bank.currentBalance.toLocaleString("en-IN")} balance · ₹${profile.bank.monthlyAllowance.toLocaleString("en-IN")}/mo`
                  : "Personalize scenarios with your budget"}
              </Text>
            </View>
          </View>
          <View style={[
            styles.bankStatusChip,
            profile.bank?.connected ? styles.bankStatusConnected : styles.bankStatusDisconnected
          ]}>
            <Feather
              name={profile.bank?.connected ? "check-circle" : "link"}
              size={12}
              color={profile.bank?.connected ? colors.light.neonGreen : colors.light.cyan}
            />
            <Text style={[
              styles.bankStatusText,
              { color: profile.bank?.connected ? colors.light.neonGreen : colors.light.cyan }
            ]}>
              {profile.bank?.connected ? "Connected" : "Connect"}
            </Text>
          </View>
        </Pressable>
      </Animated.View>

      {/* Tab Bar */}
      <View style={styles.tabBar}>
        {(["profile", "leaderboard", "badges"] as ProfileTab[]).map((tab) => (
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
              {tab === "profile" ? "Profile" : tab === "leaderboard" ? "Board" : "Badges"}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <Animated.View entering={FadeInDown} style={styles.tabContent}>
          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.light.primary }]}>
                {profile.xp}
              </Text>
              <Text style={styles.statLabel}>XP</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.light.neonGreen }]}>
                {smartChoices}
              </Text>
              <Text style={styles.statLabel}>Smart Choices</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.light.coral }]}>
                {profile.streak}
              </Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.light.gold }]}>
                {profile.coins}
              </Text>
              <Text style={styles.statLabel}>Coins</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.light.cyan }]}>
                {profile.completedScenarios.length}
              </Text>
              <Text style={styles.statLabel}>Scenarios</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.light.pink }]}>
                {profile.badges.length}
              </Text>
              <Text style={styles.statLabel}>Badges</Text>
            </View>
          </View>

          {/* Leaderboard rank preview */}
          <View style={styles.rankCard}>
            <Feather name="award" size={22} color={colors.light.gold} />
            <View>
              <Text style={styles.rankTitle}>Leaderboard Rank</Text>
              <Text style={styles.rankValue}>#{userRank} out of {leaderboardWithUser.length}</Text>
            </View>
            <Pressable
              style={styles.viewBtn}
              onPress={() => setActiveTab("leaderboard")}
            >
              <Text style={styles.viewBtnText}>View</Text>
            </Pressable>
          </View>

          {/* Reset */}
          <Pressable style={styles.resetBtn} onPress={handleReset}>
            <Feather name="refresh-cw" size={14} color={colors.light.destructive} />
            <Text style={styles.resetText}>Reset Progress</Text>
          </Pressable>
        </Animated.View>
      )}

      {/* Leaderboard Tab */}
      {activeTab === "leaderboard" && (
        <Animated.View entering={FadeInDown} style={styles.tabContent}>
          <Text style={styles.boardSub}>Top players this week</Text>
          {leaderboardWithUser.map((entry) => {
            const isMe = entry.id === "me";
            const rankColor =
              entry.rank === 1
                ? colors.light.gold
                : entry.rank === 2
                ? "#C0C0C0"
                : entry.rank === 3
                ? "#CD7F32"
                : colors.light.mutedForeground;

            return (
              <View
                key={entry.id}
                style={[styles.boardRow, isMe && styles.boardRowMe]}
              >
                <Text style={[styles.boardRank, { color: rankColor }]}>
                  #{entry.rank}
                </Text>
                <View style={[styles.boardAvatar, isMe && styles.boardAvatarMe]}>
                  <Text style={styles.boardAvatarText}>{entry.avatar}</Text>
                </View>
                <View style={styles.boardInfo}>
                  <Text style={[styles.boardName, isMe && { color: colors.light.primary }]}>
                    {entry.name}
                  </Text>
                  <Text style={styles.boardLevel}>{entry.level}</Text>
                </View>
                <View style={styles.boardRight}>
                  <Text style={styles.boardXP}>{entry.xp} XP</Text>
                  <View style={styles.boardStreak}>
                    <Feather name="zap" size={10} color={colors.light.coral} />
                    <Text style={styles.boardStreakText}>{entry.streak}</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </Animated.View>
      )}

      {/* Badges Tab */}
      {activeTab === "badges" && (
        <Animated.View entering={FadeInDown} style={styles.tabContent}>
          <View style={styles.badgeGrid}>
            {BADGES.map((badge) => {
              const owned = profile.badges.includes(badge.id) ||
                (badge.id === "first_scenario" && profile.completedScenarios.length > 0) ||
                (badge.id === "streak_3" && profile.streak >= 3) ||
                (badge.id === "xp_500" && profile.xp >= 500);
              return (
                <View
                  key={badge.id}
                  style={[styles.badgeCard, !owned && styles.badgeLocked]}
                >
                  <Text style={[styles.badgeIcon, !owned && styles.badgeIconLocked]}>
                    {badge.icon}
                  </Text>
                  <Text style={[styles.badgeName, !owned && styles.badgeNameLocked]}>
                    {badge.name}
                  </Text>
                  <Text style={styles.badgeDesc}>{badge.description}</Text>
                </View>
              );
            })}
          </View>
        </Animated.View>
      )}
    </ScrollView>
    </>
  );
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
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.light.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    color: "#fff",
  },
  profileName: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  profileLevel: {
    fontSize: 13,
    color: colors.light.cyan,
    fontFamily: "Inter_600SemiBold",
  },
  headerStats: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    alignItems: "center",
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
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  statItem: {
    width: "30%",
    backgroundColor: colors.light.card,
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  statValue: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
  },
  statLabel: {
    fontSize: 10,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
  rankCard: {
    backgroundColor: colors.light.card,
    borderRadius: colors.radius,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderWidth: 1,
    borderColor: colors.light.gold + "44",
  },
  rankTitle: {
    fontSize: 14,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  rankValue: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.gold,
  },
  viewBtn: {
    marginLeft: "auto",
    backgroundColor: colors.light.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  viewBtnText: {
    color: "#fff",
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
  },
  bankCard: {
    backgroundColor: colors.light.card,
    borderRadius: 18,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 2,
    borderColor: colors.light.border,
    borderBottomWidth: 4,
    borderBottomColor: colors.light.cardShadow,
  },
  bankCardConnected: {
    borderColor: colors.light.neonGreen + "66",
    backgroundColor: "#1a2d1a",
  },
  bankCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  bankCardIcon: { fontSize: 28 },
  bankCardTitle: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  bankCardSub: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  bankStatusChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  bankStatusConnected: { backgroundColor: colors.light.neonGreen + "22" },
  bankStatusDisconnected: { backgroundColor: colors.light.cyan + "22" },
  bankStatusText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
  },
  resetBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "center",
    padding: 12,
  },
  resetText: {
    color: colors.light.destructive,
    fontFamily: "Inter_500Medium",
    fontSize: 13,
  },
  birthdayBanner: {
    backgroundColor: colors.light.gold + "22",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1.5,
    borderColor: colors.light.gold + "66",
  },
  birthdayEmoji: { fontSize: 28 },
  birthdayTextCol: { flex: 1, gap: 2 },
  birthdayTitle: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: colors.light.gold,
  },
  birthdaySub: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  birthdayCoins: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: colors.light.gold,
  },
  parentReportBtn: {
    backgroundColor: colors.light.card,
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  parentReportLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  parentReportIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.light.primary + "22",
    alignItems: "center",
    justifyContent: "center",
  },
  parentReportTitle: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  parentReportSub: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  boardSub: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  boardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.light.card,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  boardRowMe: {
    borderColor: colors.light.primary + "88",
    backgroundColor: colors.light.primary + "15",
  },
  boardRank: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    width: 30,
    textAlign: "center",
  },
  boardAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.light.surface3,
    alignItems: "center",
    justifyContent: "center",
  },
  boardAvatarMe: {
    backgroundColor: colors.light.primary,
  },
  boardAvatarText: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: "#fff",
  },
  boardInfo: {
    flex: 1,
  },
  boardName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.foreground,
  },
  boardLevel: {
    fontSize: 11,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  boardRight: {
    alignItems: "flex-end",
    gap: 2,
  },
  boardXP: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: colors.light.primary,
  },
  boardStreak: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  boardStreakText: {
    fontSize: 11,
    color: colors.light.coral,
    fontFamily: "Inter_500Medium",
  },
  badgeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  badgeCard: {
    width: "47%",
    backgroundColor: colors.light.card,
    borderRadius: 12,
    padding: 14,
    gap: 4,
    borderWidth: 1,
    borderColor: colors.light.gold + "44",
    alignItems: "center",
  },
  badgeLocked: {
    borderColor: colors.light.border,
    opacity: 0.5,
  },
  badgeIcon: {
    fontSize: 28,
  },
  badgeIconLocked: {
    opacity: 0.4,
  },
  badgeName: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    textAlign: "center",
  },
  badgeNameLocked: {
    color: colors.light.mutedForeground,
  },
  badgeDesc: {
    fontSize: 10,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
});
