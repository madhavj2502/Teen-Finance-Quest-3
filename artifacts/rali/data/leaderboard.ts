export interface LeaderboardEntry {
  id: string;
  name: string;
  xp: number;
  level: string;
  streak: number;
  avatar: string;
}

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: "l1", name: "Priya S.", xp: 2840, level: "Finance Pro", streak: 21, avatar: "P" },
  { id: "l2", name: "Arjun M.", xp: 2310, level: "Finance Pro", streak: 14, avatar: "A" },
  { id: "l3", name: "Sneha K.", xp: 1980, level: "Smart Spender", streak: 9, avatar: "S" },
  { id: "l4", name: "Rohan V.", xp: 1750, level: "Smart Spender", streak: 7, avatar: "R" },
  { id: "l5", name: "Divya P.", xp: 1420, level: "Smart Spender", streak: 12, avatar: "D" },
  { id: "l6", name: "Karan T.", xp: 1200, level: "Smart Spender", streak: 5, avatar: "K" },
  { id: "l7", name: "Ananya R.", xp: 980, level: "Money Newbie", streak: 3, avatar: "A" },
  { id: "l8", name: "Vikram J.", xp: 750, level: "Money Newbie", streak: 2, avatar: "V" },
  { id: "l9", name: "Meera L.", xp: 620, level: "Money Newbie", streak: 1, avatar: "M" },
  { id: "l10", name: "Aditya B.", xp: 480, level: "Money Newbie", streak: 4, avatar: "A" },
];
