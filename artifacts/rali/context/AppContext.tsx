import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type UserLevel = "beginner" | "intermediate" | "advanced";

export interface UserProfile {
  name: string;
  level: UserLevel;
  xp: number;
  coins: number;
  streak: number;
  lastPlayDate: string | null;
  badges: string[];
  completedScenarios: string[];
  completedChallenges: string[];
  onboardingDone: boolean;
  quizScore: number;
  weeklySpend: Record<string, number>;
  totalSaved: number;
  totalSpent: number;
}

export interface ScenarioResult {
  scenarioId: string;
  choice: "smart" | "impulsive";
  amountSaved: number;
  xpEarned: number;
  date: string;
}

// XP thresholds to level up
export const LEVEL_THRESHOLDS = {
  beginner: 0,
  intermediate: 400,
  advanced: 1200,
};

export const LEVEL_XP_MAX = {
  beginner: 400,
  intermediate: 1200,
  advanced: 3000,
};

interface AppContextType {
  profile: UserProfile;
  scenarioHistory: ScenarioResult[];
  levelUpPending: UserLevel | null;
  clearLevelUp: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addScenarioResult: (result: ScenarioResult) => void;
  addXP: (amount: number) => UserLevel | null;
  addCoins: (amount: number) => void;
  updateStreak: () => void;
  completeChallenge: (challengeId: string, xpReward: number, coinReward: number) => void;
  resetApp: () => void;
  isLoaded: boolean;
}

const DEFAULT_PROFILE: UserProfile = {
  name: "Player",
  level: "beginner",
  xp: 0,
  coins: 500,
  streak: 0,
  lastPlayDate: null,
  badges: [],
  completedScenarios: [],
  completedChallenges: [],
  onboardingDone: false,
  quizScore: 0,
  weeklySpend: {},
  totalSaved: 0,
  totalSpent: 0,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "rali_profile_v2";
const HISTORY_KEY = "rali_history";

function computeLevel(xp: number): UserLevel {
  if (xp >= LEVEL_THRESHOLDS.advanced) return "advanced";
  if (xp >= LEVEL_THRESHOLDS.intermediate) return "intermediate";
  return "beginner";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [scenarioHistory, setScenarioHistory] = useState<ScenarioResult[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [levelUpPending, setLevelUpPending] = useState<UserLevel | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [profileData, historyData] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(HISTORY_KEY),
        ]);
        if (profileData) {
          const parsed = JSON.parse(profileData);
          // Migrate old profiles that lack completedChallenges
          if (!parsed.completedChallenges) parsed.completedChallenges = [];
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

  const clearLevelUp = useCallback(() => setLevelUpPending(null), []);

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

  // Returns the new level if a level-up occurred, else null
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
        const next = { ...prev, xp: newXP, level: newLevel };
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

  const resetApp = useCallback(async () => {
    await AsyncStorage.multiRemove([STORAGE_KEY, HISTORY_KEY]);
    setProfile(DEFAULT_PROFILE);
    setScenarioHistory([]);
    setLevelUpPending(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        profile,
        scenarioHistory,
        levelUpPending,
        clearLevelUp,
        updateProfile,
        addScenarioResult,
        addXP,
        addCoins,
        updateStreak,
        completeChallenge,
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
