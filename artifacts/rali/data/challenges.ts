export interface Challenge {
  id: string;
  title: string;
  description: string;
  duration: number;
  xpReward: number;
  coinReward: number;
  badge: string;
  category: string;
  // Auto-completion criteria
  criteria: {
    type: "smart_choices_in_category" | "total_scenarios" | "smart_choice_any";
    category?: string;
    count: number;
  };
}

export const CHALLENGES: Challenge[] = [
  {
    id: "c1",
    title: "No Spend Week",
    description: "Make smart choices on 3 food delivery scenarios instead of ordering out",
    duration: 7,
    xpReward: 300,
    coinReward: 200,
    badge: "No-Spend Hero",
    category: "food",
    criteria: { type: "smart_choices_in_category", category: "food", count: 3 },
  },
  {
    id: "c2",
    title: "Subscriptions Audit",
    description: "Complete the subscription scenario and make the smart choice",
    duration: 7,
    xpReward: 150,
    coinReward: 100,
    badge: "Subscription Slayer",
    category: "entertainment",
    criteria: { type: "smart_choices_in_category", category: "entertainment", count: 1 },
  },
  {
    id: "c3",
    title: "Cook Don't Order",
    description: "Make smart food choices in any 2 food scenarios",
    duration: 5,
    xpReward: 200,
    coinReward: 150,
    badge: "Home Chef",
    category: "food",
    criteria: { type: "smart_choices_in_category", category: "food", count: 2 },
  },
  {
    id: "c4",
    title: "Shopping Fast",
    description: "Resist impulse buying in any shopping scenario",
    duration: 7,
    xpReward: 250,
    coinReward: 180,
    badge: "Minimalist",
    category: "shopping",
    criteria: { type: "smart_choices_in_category", category: "shopping", count: 1 },
  },
  {
    id: "c5",
    title: "Track Every Rupee",
    description: "Complete any 5 scenarios — understanding where money goes",
    duration: 3,
    xpReward: 100,
    coinReward: 75,
    badge: "Money Tracker",
    category: "budget",
    criteria: { type: "total_scenarios", count: 5 },
  },
  {
    id: "c6",
    title: "Gaming Detox",
    description: "Make the smart choice in the gaming skin scenario",
    duration: 7,
    xpReward: 200,
    coinReward: 150,
    badge: "Free Player",
    category: "gaming",
    criteria: { type: "smart_choices_in_category", category: "gaming", count: 1 },
  },
  {
    id: "c7",
    title: "Social Pressure Shield",
    description: "Make 2 smart choices in social spending scenarios",
    duration: 5,
    xpReward: 180,
    coinReward: 120,
    badge: "Peer Pressure Pro",
    category: "social",
    criteria: { type: "smart_choices_in_category", category: "social", count: 2 },
  },
  {
    id: "c8",
    title: "Investor Mindset",
    description: "Make a smart choice in any investment scenario",
    duration: 3,
    xpReward: 350,
    coinReward: 250,
    badge: "Future Investor",
    category: "investment",
    criteria: { type: "smart_choices_in_category", category: "investment", count: 1 },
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
  { id: "No-Spend Hero", name: "No-Spend Hero", description: "Completed No Spend Week", icon: "🏆" },
  { id: "Home Chef", name: "Home Chef", description: "Completed Cook Don't Order challenge", icon: "👨‍🍳" },
  { id: "Free Player", name: "Free Player", description: "Completed Gaming Detox", icon: "🎮" },
  { id: "Minimalist", name: "Minimalist", description: "Completed Shopping Fast", icon: "🧘" },
  { id: "Money Tracker", name: "Money Tracker", description: "Tracked 5 scenarios", icon: "📊" },
  { id: "Peer Pressure Pro", name: "Peer Pressure Pro", description: "Resisted social spending", icon: "🛡️" },
  { id: "Future Investor", name: "Future Investor", description: "Made a smart investment choice", icon: "📈" },
  { id: "Subscription Slayer", name: "Subscription Slayer", description: "Audited subscriptions", icon: "✂️" },
];
