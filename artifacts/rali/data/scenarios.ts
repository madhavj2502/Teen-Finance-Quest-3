export interface ScenarioOption {
  id: string;
  text: string;
  cost: number;
  isSmart: boolean;
  feedback: string;
  xpReward: number;
  coinReward: number;
  category: string;
}

export interface Scenario {
  id: string;
  title: string;
  story: string;
  context: string;
  amount: number;
  category: string;
  level: "beginner" | "intermediate" | "advanced";
  options: [ScenarioOption, ScenarioOption];
  timeTravelData: {
    label: string;
    spend: number[];
    save: number[];
    years: number[];
  };
}

export const SCENARIOS: Scenario[] = [
  {
    id: "s1",
    title: "Friday Hunger Strike",
    story:
      "It's Friday evening. You're hungry and your fridge has rice at home. Swiggy shows biryani for ₹300 with ₹50 delivery.",
    context: "You get ₹3,000 pocket money/month",
    amount: 350,
    category: "food",
    level: "beginner",
    options: [
      {
        id: "o1a",
        text: "Order biryani on Swiggy",
        cost: 350,
        isSmart: false,
        feedback:
          "Tasty for 10 minutes, but that's 11% of your monthly pocket money gone! Over a year, that's ₹4,200 on delivery alone.",
        xpReward: 10,
        coinReward: 10,
        category: "food",
      },
      {
        id: "o1b",
        text: "Cook rice + dal at home",
        cost: 30,
        isSmart: true,
        feedback:
          "You saved ₹320 today! This habit over a year = ₹3,840 saved. That's a new phone installment.",
        xpReward: 50,
        coinReward: 50,
        category: "food",
      },
    ],
    timeTravelData: {
      label: "Delivery Habit",
      spend: [4200, 21000, 42000],
      save: [3840, 19200, 38400],
      years: [1, 5, 10],
    },
  },
  {
    id: "s2",
    title: "Game Skin Temptation",
    story:
      "Your favorite BGMI skin is on sale for ₹799. It's limited time. Your friends already have it.",
    context: "You have ₹1,200 saved this month",
    amount: 799,
    category: "gaming",
    level: "beginner",
    options: [
      {
        id: "o2a",
        text: "Buy the skin right now",
        cost: 799,
        isSmart: false,
        feedback:
          "The skin looks cool for a week then everyone forgets. You spent 67% of your savings on pixels.",
        xpReward: 10,
        coinReward: 10,
        category: "gaming",
      },
      {
        id: "o2b",
        text: "Skip it, save the money",
        cost: 0,
        isSmart: true,
        feedback:
          "Smart! That ₹799 invested in a SIP for 10 years at 12% = ₹2,478. Your future self thanks you.",
        xpReward: 60,
        coinReward: 60,
        category: "gaming",
      },
    ],
    timeTravelData: {
      label: "Gaming Purchases",
      spend: [9588, 47940, 95880],
      save: [9588, 67800, 167800],
      years: [1, 5, 10],
    },
  },
  {
    id: "s3",
    title: "UPI Transfer Trap",
    story:
      "A classmate asks you to send ₹500 via UPI for a 'group gift' to a teacher. They'll pay you back 'tomorrow'.",
    context: "You barely know this person",
    amount: 500,
    category: "social",
    level: "beginner",
    options: [
      {
        id: "o3a",
        text: "Transfer ₹500 immediately",
        cost: 500,
        isSmart: false,
        feedback:
          "Red flag! UPI scams are rampant in India. Always verify before transferring — especially to people you barely know.",
        xpReward: 10,
        coinReward: 0,
        category: "social",
      },
      {
        id: "o3b",
        text: "Ask to verify first",
        cost: 0,
        isSmart: true,
        feedback:
          "Great instinct! Always verify gift collections in person or through a trusted common friend. UPI transfers are instant and irreversible.",
        xpReward: 70,
        coinReward: 50,
        category: "social",
      },
    ],
    timeTravelData: {
      label: "Unverified Transfers",
      spend: [6000, 30000, 60000],
      save: [6000, 30000, 60000],
      years: [1, 5, 10],
    },
  },
  {
    id: "s4",
    title: "Mall Weekend",
    story:
      "Weekend at Phoenix Mall. You see a ₹1,499 hoodie that's 'perfect'. You already have 5 hoodies at home.",
    context: "You have ₹2,000 saved for emergencies",
    amount: 1499,
    category: "shopping",
    level: "intermediate",
    options: [
      {
        id: "o4a",
        text: "Buy the hoodie",
        cost: 1499,
        isSmart: false,
        feedback:
          "Impulse buy! The hoodie will join the 5 others you rarely wear. You've spent 75% of your emergency fund on something not needed.",
        xpReward: 15,
        coinReward: 15,
        category: "shopping",
      },
      {
        id: "o4b",
        text: "Leave it, stick to budget",
        cost: 0,
        isSmart: true,
        feedback:
          "Discipline! That ₹1,499 in a mutual fund monthly for 5 years (12% return) = ₹1,23,000. Imagine that.",
        xpReward: 80,
        coinReward: 70,
        category: "shopping",
      },
    ],
    timeTravelData: {
      label: "Impulse Shopping",
      spend: [17988, 89940, 179880],
      save: [17988, 123000, 310000],
      years: [1, 5, 10],
    },
  },
  {
    id: "s5",
    title: "Chai pe Charcha",
    story:
      "You hang out with friends daily at a cafe spending ₹150 each time on cold coffee and snacks. It's become a daily ritual.",
    context: "You do this 5 days a week",
    amount: 150,
    category: "food",
    level: "intermediate",
    options: [
      {
        id: "o5a",
        text: "Keep the daily cafe habit",
        cost: 150,
        isSmart: false,
        feedback:
          "₹150/day × 5 days = ₹750/week = ₹3,000/month = ₹36,000/year. That's a laptop or a family trip!",
        xpReward: 15,
        coinReward: 15,
        category: "food",
      },
      {
        id: "o5b",
        text: "Limit to 2 days a week",
        cost: 60,
        isSmart: true,
        feedback:
          "Smart social life on a budget! Saving ₹2,100/month. Over 5 years with 12% SIP = ₹1,72,000.",
        xpReward: 75,
        coinReward: 65,
        category: "food",
      },
    ],
    timeTravelData: {
      label: "Daily Cafe Habit",
      spend: [36000, 180000, 360000],
      save: [25200, 172000, 380000],
      years: [1, 5, 10],
    },
  },
  {
    id: "s6",
    title: "YouTube Premium Bhai",
    story:
      "You pay ₹149/month for YouTube Premium. You also pay ₹199 for Spotify, ₹149 for Netflix mobile, and ₹149 for Amazon Prime.",
    context: "Total ₹646/month on subscriptions",
    amount: 646,
    category: "entertainment",
    level: "intermediate",
    options: [
      {
        id: "o6a",
        text: "Keep all subscriptions",
        cost: 646,
        isSmart: false,
        feedback:
          "₹646/month on streaming. Do you even use all of them? Many share Netflix/Spotify with family for free.",
        xpReward: 15,
        coinReward: 15,
        category: "entertainment",
      },
      {
        id: "o6b",
        text: "Audit and cut to 1-2",
        cost: 200,
        isSmart: true,
        feedback:
          "Saving ₹446/month. Over 10 years at 12% return = ₹1,03,000 extra. Also, use family plans to split costs!",
        xpReward: 90,
        coinReward: 80,
        category: "entertainment",
      },
    ],
    timeTravelData: {
      label: "Subscription Audit",
      spend: [7752, 38760, 77520],
      save: [5352, 48000, 103000],
      years: [1, 5, 10],
    },
  },
  {
    id: "s7",
    title: "Stock Market Dost",
    story:
      "Your friend says he made ₹5,000 in a week trading F&O stocks. He wants you to invest ₹2,000 with him.",
    context: "You're 16, have no trading knowledge",
    amount: 2000,
    category: "investment",
    level: "advanced",
    options: [
      {
        id: "o7a",
        text: "Give him ₹2,000 to invest",
        cost: 2000,
        isSmart: false,
        feedback:
          "F&O trading is extremely risky. 90% of retail traders lose money. At 16, you can't even legally trade. Never invest based on a friend's tip.",
        xpReward: 20,
        coinReward: 0,
        category: "investment",
      },
      {
        id: "o7b",
        text: "Learn first, invest in SIPs later",
        cost: 0,
        isSmart: true,
        feedback:
          "Wisdom! Index funds and SIPs beat most traders long-term. Start with ₹500/month SIP when you turn 18. Time in market > timing the market.",
        xpReward: 100,
        coinReward: 100,
        category: "investment",
      },
    ],
    timeTravelData: {
      label: "Smart Investing",
      spend: [0, -8000, -15000],
      save: [0, 40000, 115000],
      years: [1, 5, 10],
    },
  },
  {
    id: "s8",
    title: "Side Hustle vs Netflix",
    story:
      "You have 3 free hours after school. Option: binge Netflix, or sell handmade crafts/take tuition to earn ₹500/week.",
    context: "You're trying to save for a new phone",
    amount: 500,
    category: "earning",
    level: "advanced",
    options: [
      {
        id: "o8a",
        text: "Netflix and chill",
        cost: 0,
        isSmart: false,
        feedback:
          "Entertainment has value, but 3 hours daily that could earn you ₹2,000/month adds up. That's ₹24,000/year from nothing!",
        xpReward: 20,
        coinReward: 20,
        category: "earning",
      },
      {
        id: "o8b",
        text: "Start a small side hustle",
        cost: 0,
        isSmart: true,
        feedback:
          "Entrepreneur mindset! ₹2,000/month side income invested for 10 years = ₹4,64,000. Plus you learn valuable real-world skills.",
        xpReward: 120,
        coinReward: 100,
        category: "earning",
      },
    ],
    timeTravelData: {
      label: "Side Hustle Income",
      spend: [0, 0, 0],
      save: [24000, 172000, 464000],
      years: [1, 5, 10],
    },
  },
];

export const CATEGORIES: Record<
  string,
  { color: string; icon: string; label: string }
> = {
  food: { color: "#FF8C42", icon: "🍔", label: "Food & Delivery" },
  gaming: { color: "#7C3AED", icon: "🎮", label: "Gaming" },
  shopping: { color: "#FF6EFF", icon: "🛍️", label: "Shopping" },
  entertainment: { color: "#00d4aa", icon: "🎬", label: "Entertainment" },
  social: { color: "#FF6B6B", icon: "👥", label: "Social" },
  investment: { color: "#FFD700", icon: "📈", label: "Investment" },
  earning: { color: "#00ff87", icon: "💰", label: "Earning" },
};
