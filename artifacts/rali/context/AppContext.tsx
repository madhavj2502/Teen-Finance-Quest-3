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

interface AppContextType {
  profile: UserProfile;
  scenarioHistory: ScenarioResult[];
  updateProfile: (updates: Partial<UserProfile>) => void;
  addScenarioResult: (result: ScenarioResult) => void;
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  updateStreak: () => void;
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
  onboardingDone: false,
  quizScore: 0,
  weeklySpend: {},
  totalSaved: 0,
  totalSpent: 0,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "rali_profile";
const HISTORY_KEY = "rali_history";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [scenarioHistory, setScenarioHistory] = useState<ScenarioResult[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [profileData, historyData] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(HISTORY_KEY),
        ]);
        if (profileData) setProfile(JSON.parse(profileData));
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
    (amount: number) => {
      setProfile((prev) => {
        let newXP = prev.xp + amount;
        let newLevel = prev.level;
        if (newXP >= 2000) newLevel = "advanced";
        else if (newXP >= 500) newLevel = "intermediate";
        const next = { ...prev, xp: newXP, level: newLevel };
        saveProfile(next);
        return next;
      });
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

  const resetApp = useCallback(async () => {
    await AsyncStorage.multiRemove([STORAGE_KEY, HISTORY_KEY]);
    setProfile(DEFAULT_PROFILE);
    setScenarioHistory([]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        profile,
        scenarioHistory,
        updateProfile,
        addScenarioResult,
        addXP,
        addCoins,
        updateStreak,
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
