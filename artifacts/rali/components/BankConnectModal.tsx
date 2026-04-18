import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
} from "react-native";
import Animated, { FadeIn, SlideInDown } from "react-native-reanimated";
import colors from "@/constants/colors";
import { BankAccount, useApp } from "@/context/AppContext";

interface Props {
  visible: boolean;
  onClose: () => void;
}

const BANKS = [
  { name: "SBI", logo: "🏦" },
  { name: "HDFC Bank", logo: "🏛" },
  { name: "ICICI Bank", logo: "🏢" },
  { name: "Axis Bank", logo: "🔵" },
  { name: "Kotak Mahindra", logo: "🔴" },
  { name: "Paytm Payments Bank", logo: "💙" },
  { name: "Other", logo: "💳" },
];

export function BankConnectModal({ visible, onClose }: Props) {
  const { profile, connectBank } = useApp();
  const existing = profile.bank;

  const [step, setStep] = useState<"info" | "bank" | "details" | "done">(
    existing.connected ? "details" : "info"
  );
  const [selectedBank, setSelectedBank] = useState(existing.bankName || "");
  const [allowance, setAllowance] = useState(
    existing.monthlyAllowance ? String(existing.monthlyAllowance) : ""
  );
  const [balance, setBalance] = useState(
    existing.currentBalance ? String(existing.currentBalance) : ""
  );

  const handleConnect = () => {
    const amt = parseInt(allowance) || 0;
    const bal = parseInt(balance) || 0;
    if (!selectedBank) {
      Alert.alert("Pick a bank first");
      return;
    }
    const bank: BankAccount = {
      connected: true,
      bankName: selectedBank,
      monthlyAllowance: amt,
      currentBalance: bal,
    };
    connectBank(bank);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setStep("done");
  };

  const handleDisconnect = () => {
    Alert.alert(
      "Disconnect Bank?",
      "This removes your simulated bank data from the app.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Disconnect",
          style: "destructive",
          onPress: () => {
            connectBank({ connected: false, bankName: "", monthlyAllowance: 0, currentBalance: 0 });
            setStep("info");
            setSelectedBank("");
            setAllowance("");
            setBalance("");
            onClose();
          },
        },
      ]
    );
  };

  const reset = () => {
    setStep(existing.connected ? "details" : "info");
    onClose();
  };

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={reset}>
      <Animated.View entering={FadeIn} style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.kvAvoid}
        >
          <Animated.View entering={SlideInDown.springify()} style={styles.sheet}>
            {/* Handle */}
            <View style={styles.handle} />

            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <Text style={styles.headerIcon}>🏦</Text>
                <Text style={styles.headerTitle}>
                  {step === "done" ? "Bank Connected!" : "Connect Your Bank"}
                </Text>
              </View>
              <Pressable onPress={reset} style={styles.closeBtn}>
                <Feather name="x" size={20} color={colors.light.foreground} />
              </Pressable>
            </View>

            {/* SIMULATION DISCLAIMER */}
            <View style={styles.simBanner}>
              <Feather name="shield" size={12} color={colors.light.neonGreen} />
              <Text style={styles.simText}>
                100% simulated — no real banking access, no OTP, no data shared
              </Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.body}>
              {/* INFO STEP */}
              {step === "info" && (
                <View style={styles.stepContainer}>
                  <Text style={styles.stepTitle}>Why connect?</Text>

                  {[
                    { icon: "📊", title: "Personalized scenarios", desc: "See exactly how your real pocket money would be affected by each decision" },
                    { icon: "💡", title: "Smart spending insights", desc: "Know if you're spending too much on food delivery vs your actual budget" },
                    { icon: "🎯", title: "Realistic savings goals", desc: "Calculate real savings targets based on your actual allowance" },
                  ].map((item, i) => (
                    <View key={i} style={styles.featureRow}>
                      <Text style={styles.featureIcon}>{item.icon}</Text>
                      <View style={styles.featureText}>
                        <Text style={styles.featureTitle}>{item.title}</Text>
                        <Text style={styles.featureDesc}>{item.desc}</Text>
                      </View>
                    </View>
                  ))}

                  <Pressable
                    style={styles.primaryBtn}
                    onPress={() => setStep("bank")}
                  >
                    <Text style={styles.primaryBtnText}>Set Up Bank</Text>
                    <Feather name="arrow-right" size={16} color="#fff" />
                  </Pressable>
                </View>
              )}

              {/* BANK SELECT STEP */}
              {step === "bank" && (
                <View style={styles.stepContainer}>
                  <Text style={styles.stepTitle}>Pick your bank</Text>
                  <View style={styles.bankGrid}>
                    {BANKS.map((b) => (
                      <Pressable
                        key={b.name}
                        style={[
                          styles.bankChip,
                          selectedBank === b.name && styles.bankChipSelected,
                        ]}
                        onPress={() => {
                          setSelectedBank(b.name);
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        }}
                      >
                        <Text style={styles.bankLogo}>{b.logo}</Text>
                        <Text style={[
                          styles.bankName,
                          selectedBank === b.name && styles.bankNameSelected,
                        ]}>
                          {b.name}
                        </Text>
                        {selectedBank === b.name && (
                          <Feather name="check-circle" size={14} color={colors.light.neonGreen} />
                        )}
                      </Pressable>
                    ))}
                  </View>

                  <Pressable
                    style={[styles.primaryBtn, !selectedBank && styles.btnDisabled]}
                    onPress={() => selectedBank && setStep("details")}
                  >
                    <Text style={styles.primaryBtnText}>Continue</Text>
                    <Feather name="arrow-right" size={16} color="#fff" />
                  </Pressable>
                </View>
              )}

              {/* DETAILS STEP */}
              {step === "details" && (
                <View style={styles.stepContainer}>
                  <Text style={styles.stepTitle}>Your money details</Text>
                  <Text style={styles.stepSub}>
                    Enter approximately — this is simulation only
                  </Text>

                  <Text style={styles.inputLabel}>Monthly allowance / pocket money</Text>
                  <View style={styles.inputRow}>
                    <Text style={styles.rupeePrefix}>₹</Text>
                    <TextInput
                      style={styles.input}
                      value={allowance}
                      onChangeText={setAllowance}
                      placeholder="e.g. 3000"
                      placeholderTextColor={colors.light.mutedForeground}
                      keyboardType="numeric"
                    />
                  </View>

                  <Text style={styles.inputLabel}>Current account balance (approx)</Text>
                  <View style={styles.inputRow}>
                    <Text style={styles.rupeePrefix}>₹</Text>
                    <TextInput
                      style={styles.input}
                      value={balance}
                      onChangeText={setBalance}
                      placeholder="e.g. 12000"
                      placeholderTextColor={colors.light.mutedForeground}
                      keyboardType="numeric"
                    />
                  </View>

                  <Pressable style={styles.primaryBtn} onPress={handleConnect}>
                    <Feather name="link" size={16} color="#fff" />
                    <Text style={styles.primaryBtnText}>Connect {selectedBank}</Text>
                  </Pressable>
                </View>
              )}

              {/* DONE STEP */}
              {step === "done" && (
                <View style={[styles.stepContainer, styles.doneContainer]}>
                  <Text style={styles.doneEmoji}>🎉</Text>
                  <Text style={styles.doneTitle}>{selectedBank} connected!</Text>
                  <Text style={styles.doneSub}>
                    Your scenarios are now personalized based on your ₹{parseInt(allowance || "0").toLocaleString("en-IN")} monthly budget.
                  </Text>

                  <View style={styles.summaryCard}>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Monthly budget</Text>
                      <Text style={styles.summaryValue}>
                        ₹{parseInt(allowance || "0").toLocaleString("en-IN")}
                      </Text>
                    </View>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Current balance</Text>
                      <Text style={[styles.summaryValue, { color: colors.light.neonGreen }]}>
                        ₹{parseInt(balance || "0").toLocaleString("en-IN")}
                      </Text>
                    </View>
                  </View>

                  {existing.connected && (
                    <Pressable style={styles.disconnectBtn} onPress={handleDisconnect}>
                      <Feather name="link-2" size={14} color={colors.light.coral} />
                      <Text style={styles.disconnectText}>Disconnect bank</Text>
                    </Pressable>
                  )}

                  <Pressable style={styles.primaryBtn} onPress={onClose}>
                    <Text style={styles.primaryBtnText}>Done!</Text>
                  </Pressable>
                </View>
              )}
            </ScrollView>
          </Animated.View>
        </KeyboardAvoidingView>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  kvAvoid: { justifyContent: "flex-end" },
  sheet: {
    backgroundColor: colors.light.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingBottom: 40,
    borderWidth: 1,
    borderColor: colors.light.border,
    maxHeight: "90%",
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.light.border,
    alignSelf: "center",
    marginTop: 12,
    marginBottom: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  headerIcon: { fontSize: 24 },
  headerTitle: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.light.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  simBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.light.neonGreen + "18",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },
  simText: {
    fontSize: 11,
    color: colors.light.neonGreen,
    fontFamily: "Inter_600SemiBold",
    flex: 1,
  },
  body: { flex: 0 },
  stepContainer: { gap: 14, paddingTop: 4, paddingBottom: 16 },
  stepTitle: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  stepSub: {
    fontSize: 13,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: -8,
  },

  featureRow: {
    flexDirection: "row",
    gap: 14,
    alignItems: "flex-start",
    backgroundColor: colors.light.surface2,
    borderRadius: 14,
    padding: 14,
  },
  featureIcon: { fontSize: 24, marginTop: 2 },
  featureText: { flex: 1, gap: 3 },
  featureTitle: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  featureDesc: {
    fontSize: 12,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    lineHeight: 18,
  },

  bankGrid: { gap: 8 },
  bankChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.light.surface2,
    borderRadius: 14,
    padding: 14,
    borderWidth: 2,
    borderColor: "transparent",
  },
  bankChipSelected: {
    borderColor: colors.light.neonGreen,
    backgroundColor: colors.light.neonGreen + "12",
  },
  bankLogo: { fontSize: 20 },
  bankName: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.foreground,
  },
  bankNameSelected: { color: colors.light.neonGreen },

  inputLabel: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: colors.light.mutedForeground,
    marginBottom: -6,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.light.surface2,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.light.border,
    paddingHorizontal: 14,
  },
  rupeePrefix: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },

  primaryBtn: {
    backgroundColor: colors.light.neonGreen,
    paddingVertical: 16,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 4,
  },
  primaryBtnText: {
    color: "#0f2200",
    fontFamily: "Inter_700Bold",
    fontSize: 16,
  },
  btnDisabled: { opacity: 0.4 },

  doneContainer: { alignItems: "center" },
  doneEmoji: { fontSize: 64, marginBottom: 8 },
  doneTitle: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    color: colors.light.neonGreen,
    textAlign: "center",
  },
  doneSub: {
    fontSize: 14,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
  },
  summaryCard: {
    backgroundColor: colors.light.surface2,
    borderRadius: 16,
    padding: 16,
    gap: 10,
    width: "100%",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.light.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  summaryValue: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: colors.light.foreground,
  },
  disconnectBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
  },
  disconnectText: {
    fontSize: 13,
    color: colors.light.coral,
    fontFamily: "Inter_600SemiBold",
  },
});
