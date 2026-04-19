import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type UserLevel = "beginner" | "intermediate" | "advanced";

export interface BankAccount {
  connected: boolean;
  bankName: string;
  monthlyAllowance: number;
  currentBalance: number;
}

export interface UserProfile {
  name: string;
  dob?: string;
  studentId?: string;
  lastBirthdayBonusYear?: number;
  level: UserLevel;
  xp: number;
  coins: number;
  streak: number;
  lastPlayDate: string | null;
  lastSpinDate: string | null;
  badges: string[];
  completedScenarios: string[];
  completedChallenges: string[];
  onboardingDone: boolean;
  quizScore: number;
  weeklySpend: Record<string, number>;
  totalSaved: number;
  totalSpent: number;
  bank: BankAccount;
}

export interface ScenarioResult {
  scenarioId: string;
  choice: "smart" | "impulsive";
  amountSaved: number;
  xpEarned: number;
  date: string;
}

// XP thresholds — cumulative total XP needed
// beginner → intermediate: 1000 XP
// intermediate → advanced:  1000 + 1500 = 2500 XP
export const LEVEL_THRESHOLDS = {
  beginner: 0,
  intermediate: 1000,
  advanced: 2500,
};

export const LEVEL_XP_MAX = {
  beginner: 1000,
  intermediate: 2500,
  advanced: 5000,
};

// Map level to article ID shown after level-up
const LEVEL_ARTICLE: Record<UserLevel, string | null> = {
  beginner: null,
  intermediate: "art_budget_india",
  advanced: "art_invest_vs_trade",
};

interface AppContextType {
  profile: UserProfile;
  scenarioHistory: ScenarioResult[];
  levelUpPending: UserLevel | null;
  clearLevelUp: () => void;
  articlePending: string | null;
  clearArticle: () => void;
  isBirthdayMonth: boolean;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addScenarioResult: (result: ScenarioResult) => void;
  addXP: (amount: number) => UserLevel | null;
  addCoins: (amount: number) => void;
  updateStreak: () => void;
  completeChallenge: (challengeId: string, xpReward: number, coinReward: number) => void;
  connectBank: (bank: BankAccount) => void;
  resetApp: () => void;
  isLoaded: boolean;
}

const DEFAULT_BANK: BankAccount = {
  connected: false,
  bankName: "",
  monthlyAllowance: 0,
  currentBalance: 0,
};

const DEFAULT_PROFILE: UserProfile = {
  name: "Player",
  level: "beginner",
  xp: 0,
  coins: 500,
  streak: 0,
  lastPlayDate: null,
  lastSpinDate: null,
  badges: [],
  completedScenarios: [],
  completedChallenges: [],
  onboardingDone: false,
  quizScore: 0,
  weeklySpend: {},
  totalSaved: 0,
  totalSpent: 0,
  bank: DEFAULT_BANK,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "moneybuddy_profile_v1";
const HISTORY_KEY = "moneybuddy_history_v1";

function computeLevel(xp: number): UserLevel {
  if (xp >= LEVEL_THRESHOLDS.advanced) return "advanced";
  if (xp >= LEVEL_THRESHOLDS.intermediate) return "intermediate";
  return "beginner";
}

function checkBirthdayMonth(dob: string | undefined): boolean {
  if (!dob) return false;
  const parts = dob.split("/");
  if (parts.length !== 3) return false;
  const birthMonth = parseInt(parts[1]);
  const currentMonth = new Date().getMonth() + 1;
  return birthMonth === currentMonth;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [scenarioHistory, setScenarioHistory] = useState<ScenarioResult[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [levelUpPending, setLevelUpPending] = useState<UserLevel | null>(null);
  const [articlePending, setArticlePending] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        let profileData = await AsyncStorage.getItem(STORAGE_KEY);
        if (!profileData) {
          profileData = await AsyncStorage.getItem("rali_profile_v2");
          if (!profileData) profileData = await AsyncStorage.getItem("rali_profile");
        }
        const historyData = await AsyncStorage.getItem(HISTORY_KEY);

        if (profileData) {
          const parsed: UserProfile = JSON.parse(profileData);
          if (!parsed.completedChallenges) parsed.completedChallenges = [];
          if (!parsed.bank) parsed.bank = DEFAULT_BANK;
          if (parsed.lastSpinDate === undefined) parsed.lastSpinDate = null;

          // Birthday month bonus — +20 coins once per year
          if (parsed.dob && checkBirthdayMonth(parsed.dob)) {
            const currentYear = new Date().getFullYear();
            if (parsed.lastBirthdayBonusYear !== currentYear) {
              parsed.coins = (parsed.coins ?? 0) + 20;
              parsed.lastBirthdayBonusYear = currentYear;
              // Save immediately
              await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
            }
          }

          setProfile(parsed);
        }
        if (historyData) setScenarioHistory(JSON.parse(historyData));
      } catch {}
      setIsLoaded(true);
    };
    load();
  }, []);

  const saveProfile = useCallback(async (p: UserProfile) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  }, []);

  const saveHistory = useCallback(async (h: ScenarioResult[]) => {
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(h));
  }, []);

  const clearLevelUp = useCallback(() => {
    setLevelUpPending((prev) => {
      if (prev) {
        const articleId = LEVEL_ARTICLE[prev];
        if (articleId) setArticlePending(articleId);
      }
      return null;
    });
  }, []);

  const clearArticle = useCallback(() => setArticlePending(null), []);

  const updateProfile = useCallback(
    (updates: Partial<UserProfile>) => {
      setProfile((prev) => {
        const next = { ...prev, ...updates };
        saveProfile(next);
        return next;
      });
    },
    [saveProfile]
  );

  const addScenarioResult = useCallback(
    (result: ScenarioResult) => {
      setScenarioHistory((prev) => {
        const next = [result, ...prev].slice(0, 100);
        saveHistory(next);
        return next;
      });
    },
    [saveHistory]
  );

  const addXP = useCallback(
    (amount: number): UserLevel | null => {
      let leveledUpTo: UserLevel | null = null;
      setProfile((prev) => {
        const newXP = prev.xp + amount;
        const oldLevel = prev.level;
        const newLevel = computeLevel(newXP);
        if (newLevel !== oldLevel) {
          leveledUpTo = newLevel;
          setLevelUpPending(newLevel);
        }
        // Every 100 XP milestone → +5 coins
        const oldMilestone = Math.floor(prev.xp / 100);
        const newMilestone = Math.floor(newXP / 100);
        const bonusCoins = (newMilestone - oldMilestone) * 5;
        const next = {
          ...prev,
          xp: newXP,
          level: newLevel,
          coins: prev.coins + bonusCoins,
        };
        saveProfile(next);
        return next;
      });
      return leveledUpTo;
    },
    [saveProfile]
  );

  const addCoins = useCallback(
    (amount: number) => {
      setProfile((prev) => {
        const next = { ...prev, coins: Math.max(0, prev.coins + amount) };
        saveProfile(next);
        return next;
      });
    },
    [saveProfile]
  );

  const updateStreak = useCallback(() => {
    const today = new Date().toDateString();
    setProfile((prev) => {
      if (prev.lastPlayDate === today) return prev;
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const isConsecutive = prev.lastPlayDate === yesterday.toDateString();
      const newStreak = isConsecutive ? prev.streak + 1 : 1;
      const next = { ...prev, streak: newStreak, lastPlayDate: today };
      saveProfile(next);
      return next;
    });
  }, [saveProfile]);

  const completeChallenge = useCallback(
    (challengeId: string, xpReward: number, coinReward: number) => {
      setProfile((prev) => {
        if (prev.completedChallenges.includes(challengeId)) return prev;
        const newXP = prev.xp + xpReward;
        const newCoins = prev.coins + coinReward;
        const newLevel = computeLevel(newXP);
        if (newLevel !== prev.level) setLevelUpPending(newLevel);
        const next = {
          ...prev,
          completedChallenges: [...prev.completedChallenges, challengeId],
          xp: newXP,
          coins: newCoins,
          level: newLevel,
        };
        saveProfile(next);
        return next;
      });
    },
    [saveProfile]
  );

  const connectBank = useCallback(
    (bank: BankAccount) => {
      setProfile((prev) => {
        const next = { ...prev, bank };
        saveProfile(next);
        return next;
      });
    },
    [saveProfile]
  );

  const resetApp = useCallback(async () => {
    await AsyncStorage.multiRemove([
      STORAGE_KEY,
      HISTORY_KEY,
      "rali_profile_v2",
      "rali_profile",
      "rali_history",
    ]);
    setProfile(DEFAULT_PROFILE);
    setScenarioHistory([]);
    setLevelUpPending(null);
    setArticlePending(null);
  }, []);

  const isBirthdayMonth = checkBirthdayMonth(profile.dob);

  return (
    <AppContext.Provider
      value={{
        profile,
        scenarioHistory,
        levelUpPending,
        clearLevelUp,
        articlePending,
        clearArticle,
        isBirthdayMonth,
        updateProfile,
        addScenarioResult,
        addXP,
        addCoins,
        updateStreak,
        completeChallenge,
        connectBank,
        resetApp,
        isLoaded,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
