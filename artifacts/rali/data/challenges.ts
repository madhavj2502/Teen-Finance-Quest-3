export interface Challenge {
  id: string;
  title: string;
  description: string;
  duration: number;
  xpReward: number;
  coinReward: number;
  badge: string;
  category: string;
}

export const CHALLENGES: Challenge[] = [
  {
    id: "c1",
    title: "No Spend Week",
    description: "Don't spend on food delivery or entertainment for 7 days",
    duration: 7,
    xpReward: 300,
    coinReward: 200,
    badge: "No-Spend Hero",
    category: "food",
  },
  {
    id: "c2",
    title: "Subscriptions Audit",
    description: "Cancel at least 1 unnecessary subscription this week",
    duration: 7,
    xpReward: 150,
    coinReward: 100,
    badge: "Subscription Slayer",
    category: "entertainment",
  },
  {
    id: "c3",
    title: "Cook Don't Order",
    description: "Cook all your meals at home for 5 days",
    duration: 5,
    xpReward: 200,
    coinReward: 150,
    badge: "Home Chef",
    category: "food",
  },
  {
    id: "c4",
    title: "Shopping Fast",
    description: "Don't buy any non-essential items for 7 days",
    duration: 7,
    xpReward: 250,
    coinReward: 180,
    badge: "Minimalist",
    category: "shopping",
  },
  {
    id: "c5",
    title: "Track Every Rupee",
    description: "Log all expenses for 3 days",
    duration: 3,
    xpReward: 100,
    coinReward: 75,
    badge: "Money Tracker",
    category: "budget",
  },
  {
    id: "c6",
    title: "Gaming Detox",
    description: "Spend zero on in-game purchases for 7 days",
    duration: 7,
    xpReward: 200,
    coinReward: 150,
    badge: "Free Player",
    category: "gaming",
  },
];

export const BADGES = [
  { id: "first_scenario", name: "First Step", description: "Completed first scenario", icon: "🎯" },
  { id: "streak_3", name: "3 Day Streak", description: "Played 3 days in a row", icon: "🔥" },
  { id: "streak_7", name: "Week Warrior", description: "7 day streak", icon: "⚡" },
  { id: "streak_30", name: "Monthly Master", description: "30 day streak", icon: "👑" },
  { id: "smart_5", name: "Smart Saver", description: "Made 5 smart choices", icon: "💎" },
  { id: "smart_10", name: "Financial Genius", description: "Made 10 smart choices", icon: "🧠" },
  { id: "xp_500", name: "Level Up", description: "Reached 500 XP", icon: "⭐" },
  { id: "xp_1000", name: "XP Master", description: "Reached 1000 XP", icon: "🌟" },
  { id: "no_spend_hero", name: "No-Spend Hero", description: "Completed No Spend Week", icon: "🏆" },
  { id: "home_chef", name: "Home Chef", description: "Completed Cook Don't Order challenge", icon: "👨‍🍳" },
];
