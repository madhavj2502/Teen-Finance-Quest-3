import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";
import colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { QUIZ_QUESTIONS, getScoreLevel, getLevelLabel } from "@/data/quiz";
import { ArticleModal } from "@/components/ArticleModal";
import { getArticleByTrigger } from "@/data/articles";

type Stage = "welcome" | "name" | "age" | "id" | "quiz" | "result";

const MIN_AGE = 10;
const MAX_AGE = 25;

export default function Onboarding() {
  const insets = useSafeAreaInsets();
  const { updateProfile, updateStreak } = useApp();

  const [stage, setStage] = useState<Stage>("welcome");
  const [name, setName] = useState("");
  const [dob, setDob] = useState(""); // DD/MM/YYYY
  const [dobError, setDobError] = useState("");
  const [studentId, setStudentId] = useState("");
  const [studentIdError, setStudentIdError] = useState("");
  const [showArticle, setShowArticle] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQ = QUIZ_QUESTIONS[quizIndex];
  const score = answers.filter((a, i) => a === QUIZ_QUESTIONS[i]?.correct).length;

  const handleAnswer = (idx: number) => {
    if (showFeedback) return;
    setSelectedAnswer(idx);
    setShowFeedback(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleDobNext = () => {
    setDobError("");
    const parts = dob.trim().split("/");
    if (parts.length !== 3) {
      setDobError("Please enter date as DD/MM/YYYY");
      return;
    }
    const [dd, mm, yyyy] = parts.map(Number);
    if (!dd || !mm || !yyyy || yyyy < 1990 || yyyy > 2020 || mm < 1 || mm > 12 || dd < 1 || dd > 31) {
      setDobError("Enter a valid date (DD/MM/YYYY)");
      return;
    }
    const birthDate = new Date(yyyy, mm - 1, dd);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const mDiff = today.getMonth() - birthDate.getMonth();
    if (mDiff < 0 || (mDiff === 0 && today.getDate() < birthDate.getDate())) age--;
    if (age < MIN_AGE || age > MAX_AGE) {
      setDobError(`MONEY Buddy is for ages ${MIN_AGE}–${MAX_AGE}. Ask a parent to help!`);
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStage("id");
  };

  const handleStudentIdNext = () => {
    setStudentIdError("");
    const trimmed = studentId.trim();
    if (trimmed.length < 4) {
      setStudentIdError("Enter a valid ID (at least 4 characters)");
      return;
    }
    if (trimmed.length > 20) {
      setStudentIdError("ID must be 20 characters or fewer");
      return;
    }
    if (!/^[a-zA-Z0-9\-/]+$/.test(trimmed)) {
      setStudentIdError("Use only letters, numbers, - or /");
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStage("quiz");
  };

  const handleDobInput = (text: string) => {
    // Auto-insert slashes: DD/MM/YYYY
    let cleaned = text.replace(/[^0-9]/g, "");
    if (cleaned.length > 8) cleaned = cleaned.slice(0, 8);
    let formatted = cleaned;
    if (cleaned.length >= 3 && cleaned.length < 5) {
      formatted = cleaned.slice(0, 2) + "/" + cleaned.slice(2);
    } else if (cleaned.length >= 5) {
      formatted = cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4) + "/" + cleaned.slice(4);
    }
    setDob(formatted);
    setDobError("");
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuizIndex((q) => q + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      const finalScore = newAnswers.filter(
        (a, i) => a === QUIZ_QUESTIONS[i]?.correct
      ).length;
      const level = getScoreLevel(finalScore, QUIZ_QUESTIONS.length);
      updateProfile({
        name: name || "Player",
        dob,
        studentId: studentId.trim() || undefined,
        level,
        quizScore: finalScore,
        onboardingDone: true,
      });
      updateStreak();
      setStage("result");
    }
  };

  const finalLevel = getScoreLevel(score, QUIZ_QUESTIONS.length);
  const finalScore = answers.filter(
    (a, i) => a === QUIZ_QUESTIONS[i]?.correct
  ).length;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
      ]}
    >
      {stage === "welcome" && (
        <Animated.View entering={FadeInUp} style={styles.center}>
          {/* Logo — show only the mascot (crop the dark "Money Buddy" text from image) */}
          <View style={styles.logoWrap}>
            <Image
              source={require("../assets/images/money_buddy_logo_nobg.png")}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          {/* Brand name rendered separately with proper contrast */}
          <View style={styles.logoTitleRow}>
            <Text style={styles.logoTitleMoney}>Money </Text>
            <Text style={styles.logoTitleBuddy}>Buddy</Text>
          </View>

          <Text style={styles.tagline}>
            India's smartest money game for Gen Z 🇮🇳
          </Text>

          {/* USP chips */}
          <View style={styles.uspRow}>
            {["🎮 Learn by playing", "🇮🇳 Indian scenarios", "⚡ No boring lectures"].map((u) => (
              <View key={u} style={styles.uspChip}>
                <Text style={styles.uspChipText}>{u}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.description}>
            Make real UPI, Swiggy, and BGMI decisions. Watch your future wealth
            grow or shrink instantly. Earn XP, badges and beat your friends on the leaderboard.
          </Text>
          <View style={styles.disclaimer}>
            <Feather name="shield" size={14} color={colors.light.cyan} />
            <Text style={styles.disclaimerText}>
              100% simulation — no real money, no OTPs, no data shared
            </Text>
          </View>
          <Pressable style={styles.primaryBtn} onPress={() => setStage("name")}>
            <Text style={styles.primaryBtnText}>Start Learning</Text>
            <Feather name="arrow-right" size={18} color="#fff" />
          </Pressable>
        </Animated.View>
      )}

      {stage === "name" && (
        <Animated.View entering={FadeInDown} style={styles.center}>
          <Text style={styles.questionHeader}>What should we call you?</Text>
          <Text style={styles.questionSub}>
            We'll use this to track your progress
          </Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor={colors.light.mutedForeground}
            maxLength={20}
            autoFocus
          />
          <Pressable
            style={[styles.primaryBtn, !name && styles.btnDisabled]}
            onPress={() => {
              if (name.trim()) setStage("age");
            }}
          >
            <Text style={styles.primaryBtnText}>Next</Text>
            <Feather name="arrow-right" size={18} color="#fff" />
          </Pressable>
        </Animated.View>
      )}

      {stage === "age" && (
        <Animated.View entering={FadeInDown} style={styles.center}>
          <View style={styles.ageIconWrap}>
            <Text style={styles.ageEmoji}>🎂</Text>
          </View>
          <Text style={styles.questionHeader}>When's your birthday?</Text>
          <Text style={styles.questionSub}>
            Used only to personalise your learning — stored only on your device
          </Text>
          <TextInput
            style={[styles.input, dobError ? styles.inputError : null]}
            value={dob}
            onChangeText={handleDobInput}
            placeholder="DD/MM/YYYY"
            placeholderTextColor={colors.light.mutedForeground}
            keyboardType="number-pad"
            maxLength={10}
            autoFocus
          />
          {dobError ? (
            <View style={styles.errorRow}>
              <Feather name="alert-circle" size={14} color={colors.light.coral} />
              <Text style={styles.errorText}>{dobError}</Text>
            </View>
          ) : null}
          <View style={styles.ageBadgeRow}>
            <View style={styles.ageBadge}>
              <Feather name="lock" size={12} color={colors.light.cyan} />
              <Text style={styles.ageBadgeText}>No real ID needed • Simulation only</Text>
            </View>
          </View>
          <Pressable
            style={[styles.primaryBtn, !dob && styles.btnDisabled]}
            onPress={handleDobNext}
          >
            <Text style={styles.primaryBtnText}>Continue</Text>
            <Feather name="arrow-right" size={18} color="#fff" />
          </Pressable>
        </Animated.View>
      )}

      {stage === "id" && (
        <Animated.View entering={FadeInDown} style={styles.center}>
          <View style={styles.ageIconWrap}>
            <Text style={styles.ageEmoji}>🪪</Text>
          </View>
          <Text style={styles.questionHeader}>Verify Your Identity</Text>
          <Text style={styles.questionSub}>
            Enter your School Roll No. or Student ID to complete verification
          </Text>
          <TextInput
            style={[styles.input, studentIdError ? styles.inputError : null]}
            value={studentId}
            onChangeText={(t) => { setStudentId(t); setStudentIdError(""); }}
            placeholder="e.g. DPS-2024-1847"
            placeholderTextColor={colors.light.mutedForeground}
            maxLength={20}
            autoCapitalize="characters"
            autoFocus
          />
          {studentIdError ? (
            <View style={styles.errorRow}>
              <Feather name="alert-circle" size={14} color={colors.light.coral} />
              <Text style={styles.errorText}>{studentIdError}</Text>
            </View>
          ) : null}
          <View style={styles.idInfoBox}>
            <View style={styles.idInfoRow}>
              <Feather name="lock" size={13} color={colors.light.neonGreen} />
              <Text style={styles.idInfoText}>Stored only on your device — never shared</Text>
            </View>
            <View style={styles.idInfoRow}>
              <Feather name="shield" size={13} color={colors.light.cyan} />
              <Text style={styles.idInfoText}>Used for parent report identification only</Text>
            </View>
            <View style={styles.idInfoRow}>
              <Feather name="info" size={13} color={colors.light.mutedForeground} />
              <Text style={styles.idInfoText}>No real verification — 100% simulation</Text>
            </View>
          </View>
          <Pressable
            style={[styles.primaryBtn, !studentId && styles.btnDisabled]}
            onPress={handleStudentIdNext}
          >
            <Text style={styles.primaryBtnText}>Verify & Continue</Text>
            <Feather name="check" size={18} color="#fff" />
          </Pressable>
        </Animated.View>
      )}

      {stage === "quiz" && (
        <ScrollView
          contentContainerStyle={styles.quizContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.progressRow}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${((quizIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                  },
                ]}
              />
            </View>
            <Text style={styles.progressLabel}>
              {quizIndex + 1}/{QUIZ_QUESTIONS.length}
            </Text>
          </View>

          <Text style={styles.quizTag}>Quick Money Quiz</Text>
          <Text style={styles.quizQuestion}>{currentQ.question}</Text>

          <View style={styles.options}>
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrect = idx === currentQ.correct;
              let bg = colors.light.surface2;
              let border = colors.light.border;
              if (showFeedback) {
                if (isCorrect) {
                  bg = "#00ff8722";
                  border = colors.light.neonGreen;
                } else if (isSelected && !isCorrect) {
                  bg = "#FF6B6B22";
                  border = colors.light.coral;
                }
              } else if (isSelected) {
                bg = colors.light.primary + "22";
                border = colors.light.primary;
              }

              return (
                <Pressable
                  key={idx}
                  style={[styles.option, { backgroundColor: bg, borderColor: border }]}
                  onPress={() => handleAnswer(idx)}
                >
                  <Text style={styles.optionText}>{opt}</Text>
                  {showFeedback && isCorrect && (
                    <Feather name="check-circle" size={18} color={colors.light.neonGreen} />
                  )}
                  {showFeedback && isSelected && !isCorrect && (
                    <Feather name="x-circle" size={18} color={colors.light.coral} />
                  )}
                </Pressable>
              );
            })}
          </View>

          {showFeedback && (
            <Animated.View entering={FadeInDown} style={styles.feedbackBox}>
              <Text style={styles.feedbackText}>{currentQ.explanation}</Text>
              <Pressable style={styles.nextBtn} onPress={handleNext}>
                <Text style={styles.nextBtnText}>
                  {quizIndex + 1 < QUIZ_QUESTIONS.length ? "Next Question" : "See Results"}
                </Text>
                <Feather name="arrow-right" size={16} color="#fff" />
              </Pressable>
            </Animated.View>
          )}
        </ScrollView>
      )}

      {stage === "result" && (
        <Animated.View entering={FadeInUp} style={styles.center}>
          <View style={[styles.levelCircle, { borderColor: getLevelColor(finalLevel) }]}>
            <Text style={[styles.levelIcon, { color: getLevelColor(finalLevel) }]}>
              {getLevelIcon(finalLevel)}
            </Text>
          </View>
          <Text style={styles.resultLevel}>{getLevelLabel(finalLevel)}</Text>
          <Text style={styles.resultScore}>
            You got {finalScore}/{QUIZ_QUESTIONS.length} correct
          </Text>
          <Text style={styles.resultDescription}>
            {finalLevel === "beginner" &&
              "No worries — we'll start from the basics. Every money master started here!"}
            {finalLevel === "intermediate" &&
              "Good foundation! You know the basics. Let's sharpen those skills."}
            {finalLevel === "advanced" &&
              "Impressive! You already know a lot. Let's unlock advanced scenarios."}
          </Text>
          <Pressable
            style={styles.primaryBtn}
            onPress={() => setShowArticle(true)}
          >
            <Text style={styles.primaryBtnText}>Read Today's Lesson →</Text>
            <Feather name="book-open" size={18} color="#fff" />
          </Pressable>
        </Animated.View>
      )}

      <ArticleModal
        visible={showArticle}
        article={getArticleByTrigger("onboarding") ?? null}
        doneLabel="I'm ready — Let's Play! 🚀"
        onDone={() => {
          setShowArticle(false);
          router.replace("/(tabs)");
        }}
      />
    </View>
  );
}

function getLevelColor(level: string) {
  if (level === "advanced") return colors.light.gold;
  if (level === "intermediate") return colors.light.cyan;
  return colors.light.primary;
}

function getLevelIcon(level: string) {
  if (level === "advanced") return "★";
  if (level === "intermediate") return "◆";
  return "●";
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light.background,
    paddingHorizontal: 24,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  logoWrap: {
    width: 300,
    height: 160,
    overflow: "hidden",
    alignItems: "center",
    marginBottom: -4,
    backgroundColor: "#090D28",
  },
  logoImage: {
    width: 300,
    height: 280,
    marginTop: -8,
  },
  logoTitleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 2,
  },
  logoTitleMoney: {
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  logoTitleBuddy: {
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    color: colors.light.gold,
    letterSpacing: 1,
  },
  uspRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
  },
  uspChip: {
    backgroundColor: colors.light.surface2,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.light.neonGreen + "55",
  },
  uspChipText: {
    fontSize: 13,
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
  },
  tagline: {
    fontSize: 18,
    color: colors.light.neonGreen,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
    letterSpacing: 0.2,
  },
  description: {
    fontSize: 15,
    color: "#BDC8FF",
    textAlign: "center",
    lineHeight: 23,
    fontFamily: "Inter_400Regular",
    paddingHorizontal: 4,
  },
  disclaimer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.cyan + "22",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  disclaimerText: {
    fontSize: 12,
    color: colors.light.cyan,
    fontFamily: "Inter_500Medium",
  },
  primaryBtn: {
    backgroundColor: colors.light.primary,
    paddingHorizontal: 36,
    paddingVertical: 17,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 8,
    borderBottomWidth: 4,
    borderBottomColor: "#1A8A4A",
    shadowColor: colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  btnDisabled: {
    opacity: 0.5,
  },
  primaryBtnText: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 17,
    letterSpacing: 0.3,
  },
  questionHeader: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    textAlign: "center",
  },
  questionSub: {
    fontSize: 15,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
  input: {
    backgroundColor: colors.light.surface,
    borderWidth: 2,
    borderColor: colors.light.primary,
    borderRadius: colors.radius,
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontSize: 20,
    color: colors.light.foreground,
    fontFamily: "Inter_600SemiBold",
    width: "100%",
    textAlign: "center",
    marginTop: 8,
  },
  quizContainer: {
    paddingTop: 20,
    paddingBottom: 40,
    gap: 16,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: colors.light.surface2,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.light.primary,
    borderRadius: 3,
  },
  progressLabel: {
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
    fontSize: 13,
  },
  quizTag: {
    color: colors.light.cyan,
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  quizQuestion: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    lineHeight: 30,
  },
  options: {
    gap: 10,
    marginTop: 8,
  },
  option: {
    borderWidth: 1.5,
    borderRadius: colors.radius,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  optionText: {
    fontSize: 15,
    color: colors.light.foreground,
    fontFamily: "Inter_500Medium",
    flex: 1,
    paddingRight: 8,
  },
  feedbackBox: {
    backgroundColor: colors.light.surface,
    borderRadius: colors.radius,
    padding: 16,
    gap: 12,
  },
  feedbackText: {
    fontSize: 14,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },
  nextBtn: {
    backgroundColor: colors.light.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    alignSelf: "flex-end",
  },
  nextBtnText: {
    color: "#fff",
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
  levelCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    backgroundColor: colors.light.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  levelIcon: {
    fontSize: 48,
  },
  resultLevel: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  resultScore: {
    fontSize: 16,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  resultDescription: {
    fontSize: 15,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  ageIconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.light.surface2,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  ageEmoji: {
    fontSize: 40,
  },
  inputError: {
    borderColor: colors.light.coral,
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.coral + "18",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  errorText: {
    fontSize: 13,
    color: colors.light.coral,
    fontFamily: "Inter_500Medium",
    flex: 1,
  },
  ageBadgeRow: {
    alignItems: "center",
  },
  ageBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.cyan + "22",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  ageBadgeText: {
    fontSize: 12,
    color: colors.light.cyan,
    fontFamily: "Inter_500Medium",
  },
  idInfoBox: {
    backgroundColor: colors.light.surface,
    borderRadius: 14,
    padding: 14,
    gap: 8,
    width: "100%",
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  idInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  idInfoText: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    flex: 1,
  },
});
