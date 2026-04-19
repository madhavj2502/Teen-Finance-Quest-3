import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "@/constants/colors";
import { Article } from "@/data/articles";

interface Props {
  visible: boolean;
  article: Article | null;
  onDone: () => void;
  doneLabel?: string;
}

export function ArticleModal({ visible, article, onDone, doneLabel = "Got it! Let's Play" }: Props) {
  const insets = useSafeAreaInsets();

  if (!visible || !article) return null;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={[styles.container, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }]}>
        {/* Header */}
        <Animated.View entering={FadeInUp} style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.emojiCircle}>
              <Text style={styles.emoji}>{article.emoji}</Text>
            </View>
            <View style={styles.headerMeta}>
              <View style={styles.tagRow}>
                <View style={styles.tag}>
                  <Feather name="book-open" size={10} color={colors.light.cyan} />
                  <Text style={styles.tagText}>Financial Literacy</Text>
                </View>
                <View style={styles.tag}>
                  <Feather name="clock" size={10} color={colors.light.mutedForeground} />
                  <Text style={styles.tagText}>{article.readTime} min read</Text>
                </View>
              </View>
              <Text style={styles.tagline}>{article.tagline}</Text>
            </View>
          </View>
        </Animated.View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Title */}
          <Animated.View entering={FadeInDown.delay(50)}>
            <Text style={styles.title}>{article.title}</Text>
          </Animated.View>

          {/* Intro */}
          <Animated.View entering={FadeInDown.delay(100)} style={styles.introBox}>
            <Text style={styles.intro}>{article.intro}</Text>
          </Animated.View>

          {/* Sections */}
          {article.sections.map((section, idx) => (
            <Animated.View
              key={idx}
              entering={FadeInDown.delay(150 + idx * 80)}
              style={styles.section}
            >
              <Text style={styles.sectionHeading}>{section.heading}</Text>
              <Text style={styles.sectionBody}>{section.body}</Text>
            </Animated.View>
          ))}

          {/* Key Points */}
          <Animated.View entering={FadeInDown.delay(400)} style={styles.keyPointsBox}>
            <View style={styles.keyPointsHeader}>
              <Feather name="zap" size={14} color={colors.light.gold} />
              <Text style={styles.keyPointsTitle}>Key Takeaways</Text>
            </View>
            {article.keyPoints.map((pt, idx) => (
              <View key={idx} style={styles.keyPointRow}>
                <View style={styles.keyPointDot} />
                <Text style={styles.keyPointText}>{pt}</Text>
              </View>
            ))}
          </Animated.View>

          {/* Bottom Line */}
          <Animated.View entering={FadeInDown.delay(500)} style={styles.bottomLineBox}>
            <Text style={styles.bottomLineLabel}>BOTTOM LINE</Text>
            <Text style={styles.bottomLine}>{article.bottomLine}</Text>
          </Animated.View>

          {/* Done Button */}
          <Animated.View entering={FadeInDown.delay(550)}>
            <Pressable
              style={styles.doneBtn}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                onDone();
              }}
            >
              <Text style={styles.doneBtnText}>{doneLabel}</Text>
              <Feather name="arrow-right" size={18} color="#fff" />
            </Pressable>
          </Animated.View>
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  emojiCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.light.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 28 },
  headerMeta: {
    flex: 1,
    gap: 4,
  },
  tagRow: {
    flexDirection: "row",
    gap: 8,
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.light.surface2,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  tagText: {
    fontSize: 10,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  tagline: {
    fontSize: 12,
    color: colors.light.cyan,
    fontFamily: "Inter_600SemiBold",
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
    gap: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    lineHeight: 36,
  },
  introBox: {
    backgroundColor: colors.light.surface,
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 3,
    borderLeftColor: colors.light.primary,
  },
  intro: {
    fontSize: 15,
    color: colors.light.foreground,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
  },
  section: {
    gap: 8,
  },
  sectionHeading: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  sectionBody: {
    fontSize: 14,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  keyPointsBox: {
    backgroundColor: colors.light.gold + "18",
    borderRadius: 16,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.light.gold + "44",
  },
  keyPointsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  keyPointsTitle: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: colors.light.gold,
  },
  keyPointRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  keyPointDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.light.gold,
    marginTop: 7,
  },
  keyPointText: {
    flex: 1,
    fontSize: 13,
    color: colors.light.foreground,
    fontFamily: "Inter_500Medium",
    lineHeight: 20,
  },
  bottomLineBox: {
    backgroundColor: colors.light.primary + "18",
    borderRadius: 16,
    padding: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: colors.light.primary + "44",
  },
  bottomLineLabel: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2,
    color: colors.light.primary,
  },
  bottomLine: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.foreground,
    lineHeight: 22,
  },
  doneBtn: {
    backgroundColor: colors.light.primary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  doneBtnText: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 17,
  },
});
