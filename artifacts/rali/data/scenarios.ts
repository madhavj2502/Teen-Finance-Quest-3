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
  // ─── BEGINNER (12 scenarios) ───────────────────────────────────────────────
  {
    id: "s1",
    title: "Friday Hunger Strike",
    story: "It's Friday evening. You're hungry and your fridge has rice at home. Swiggy shows biryani for ₹300 with ₹50 delivery.",
    context: "You get ₹3,000 pocket money/month",
    amount: 350,
    category: "food",
    level: "beginner",
    options: [
      { id: "o1a", text: "Order biryani on Swiggy", cost: 350, isSmart: false, feedback: "Tasty for 10 minutes, but that's 11% of your monthly pocket money gone! Over a year, that's ₹4,200 on delivery alone.", xpReward: 10, coinReward: 10, category: "food" },
      { id: "o1b", text: "Cook rice + dal at home", cost: 30, isSmart: true, feedback: "You saved ₹320 today! This habit over a year = ₹3,840 saved. That's a new phone installment.", xpReward: 50, coinReward: 50, category: "food" },
    ],
    timeTravelData: { label: "Delivery Habit", spend: [4200, 21000, 42000], save: [3840, 19200, 38400], years: [1, 5, 10] },
  },
  {
    id: "s2",
    title: "Game Skin Temptation",
    story: "Your favorite BGMI skin is on sale for ₹799. It's limited time. Your friends already have it.",
    context: "You have ₹1,200 saved this month",
    amount: 799,
    category: "gaming",
    level: "beginner",
    options: [
      { id: "o2a", text: "Buy the skin right now", cost: 799, isSmart: false, feedback: "The skin looks cool for a week then everyone forgets. You spent 67% of your savings on pixels.", xpReward: 10, coinReward: 10, category: "gaming" },
      { id: "o2b", text: "Skip it, save the money", cost: 0, isSmart: true, feedback: "Smart! That ₹799 invested in a SIP for 10 years at 12% = ₹2,478. Your future self thanks you.", xpReward: 60, coinReward: 60, category: "gaming" },
    ],
    timeTravelData: { label: "Gaming Purchases", spend: [9588, 47940, 95880], save: [9588, 67800, 167800], years: [1, 5, 10] },
  },
  {
    id: "s3",
    title: "UPI Transfer Trap",
    story: "A classmate asks you to send ₹500 via UPI for a 'group gift' to a teacher. They'll pay you back 'tomorrow'.",
    context: "You barely know this person",
    amount: 500,
    category: "social",
    level: "beginner",
    options: [
      { id: "o3a", text: "Transfer ₹500 immediately", cost: 500, isSmart: false, feedback: "Red flag! UPI scams are rampant in India. Always verify before transferring — especially to people you barely know.", xpReward: 10, coinReward: 0, category: "social" },
      { id: "o3b", text: "Ask to verify first", cost: 0, isSmart: true, feedback: "Great instinct! Always verify gift collections in person or through a trusted common friend. UPI transfers are instant and irreversible.", xpReward: 70, coinReward: 50, category: "social" },
    ],
    timeTravelData: { label: "Unverified Transfers", spend: [6000, 30000, 60000], save: [6000, 30000, 60000], years: [1, 5, 10] },
  },
  {
    id: "s9",
    title: "Recharge Plan Trap",
    story: "Your ₹199/month plan expired. Jio is pushing a ₹399 'unlimited' plan with 2GB/day. You use 800MB/day max.",
    context: "You pay your own recharge",
    amount: 399,
    category: "shopping",
    level: "beginner",
    options: [
      { id: "o9a", text: "Get the ₹399 unlimited plan", cost: 399, isSmart: false, feedback: "You're paying for 2GB but only using 800MB. That's ₹200/month wasted — ₹2,400/year on unused data!", xpReward: 10, coinReward: 10, category: "shopping" },
      { id: "o9b", text: "Stick with the ₹199 plan", cost: 199, isSmart: true, feedback: "Smart! ₹200/month saved × 12 = ₹2,400/year. Always match your plan to your actual usage.", xpReward: 55, coinReward: 45, category: "shopping" },
    ],
    timeTravelData: { label: "Right Recharge Plan", spend: [4788, 23940, 47880], save: [2388, 11940, 23880], years: [1, 5, 10] },
  },
  {
    id: "s10",
    title: "Lunch Every Day",
    story: "You order lunch from Zomato every weekday — ₹180/order including delivery. A tiffin service nearby charges ₹80/day.",
    context: "School has 20 working days/month",
    amount: 180,
    category: "food",
    level: "beginner",
    options: [
      { id: "o10a", text: "Keep ordering on Zomato", cost: 3600, isSmart: false, feedback: "₹3,600/month on lunch. That's ₹43,200/year — enough to buy a MacBook Air over 3 years!", xpReward: 10, coinReward: 10, category: "food" },
      { id: "o10b", text: "Switch to the tiffin service", cost: 1600, isSmart: true, feedback: "Saving ₹2,000/month! Over a year that's ₹24,000. In 5 years with SIP growth: ₹1,65,000.", xpReward: 60, coinReward: 55, category: "food" },
    ],
    timeTravelData: { label: "Smarter Lunch Choice", spend: [43200, 216000, 432000], save: [24000, 165000, 400000], years: [1, 5, 10] },
  },
  {
    id: "s11",
    title: "Birthday Gift Pressure",
    story: "Your friend's birthday is next week. The group is pooling ₹800 for an Apple AirTag. You could get a thoughtful ₹200 gift instead.",
    context: "You have ₹1,000 saved this month",
    amount: 800,
    category: "social",
    level: "beginner",
    options: [
      { id: "o11a", text: "Join the ₹800 pool gift", cost: 800, isSmart: false, feedback: "Peer pressure spending. Meaningful gifts don't need a high price tag. You spent 80% of your savings to fit in.", xpReward: 10, coinReward: 10, category: "social" },
      { id: "o11b", text: "Give a thoughtful ₹200 gift", cost: 200, isSmart: true, feedback: "Personal gifts are often more memorable! You saved ₹600 and showed true thoughtfulness.", xpReward: 55, coinReward: 45, category: "social" },
    ],
    timeTravelData: { label: "Mindful Gift Giving", spend: [9600, 48000, 96000], save: [7200, 36000, 72000], years: [1, 5, 10] },
  },
  {
    id: "s12",
    title: "Auto vs Walking",
    story: "You need to go 1.2 km to the coaching center. An Ola auto costs ₹60. Walking takes 15 minutes.",
    context: "You do this trip 5 days a week",
    amount: 60,
    category: "food",
    level: "beginner",
    options: [
      { id: "o12a", text: "Book the Ola auto every day", cost: 60, isSmart: false, feedback: "₹60 × 5 days = ₹300/week = ₹1,200/month on a 1.2km trip. Plus you miss the exercise!", xpReward: 10, coinReward: 10, category: "food" },
      { id: "o12b", text: "Walk — save the ₹60", cost: 0, isSmart: true, feedback: "Saving ₹1,200/month + free exercise. That's ₹14,400/year. Walk when possible — your wallet and health both win!", xpReward: 50, coinReward: 40, category: "food" },
    ],
    timeTravelData: { label: "Walk vs Ride", spend: [14400, 72000, 144000], save: [14400, 72000, 144000], years: [1, 5, 10] },
  },
  {
    id: "s13",
    title: "Bottled Water Habit",
    story: "You buy a ₹20 water bottle every day at school because the water fountain 'doesn't taste good'.",
    context: "You have a steel bottle at home",
    amount: 20,
    category: "food",
    level: "beginner",
    options: [
      { id: "o13a", text: "Keep buying bottled water", cost: 20, isSmart: false, feedback: "₹20/day × 25 school days = ₹500/month = ₹6,000/year on water. And plastic bottles harm the planet!", xpReward: 10, coinReward: 10, category: "food" },
      { id: "o13b", text: "Carry your steel bottle from home", cost: 0, isSmart: true, feedback: "Zero cost, zero plastic waste. ₹6,000/year saved. Small habits = big savings + good for the environment.", xpReward: 45, coinReward: 35, category: "food" },
    ],
    timeTravelData: { label: "Water Bottle Habit", spend: [6000, 30000, 60000], save: [6000, 30000, 60000], years: [1, 5, 10] },
  },
  {
    id: "s14",
    title: "Movie Night Upgrade",
    story: "Your friends want to watch the new Marvel movie. IMAX costs ₹500, regular screen is ₹200. Same film, different experience.",
    context: "You go to movies twice a month",
    amount: 500,
    category: "entertainment",
    level: "beginner",
    options: [
      { id: "o14a", text: "IMAX — go all out!", cost: 500, isSmart: false, feedback: "₹500 × 2 times/month = ₹1,000/month = ₹12,000/year just on movie tickets. IMAX is nice but not always necessary.", xpReward: 10, coinReward: 10, category: "entertainment" },
      { id: "o14b", text: "Regular screen — save ₹300", cost: 200, isSmart: true, feedback: "Same story, same enjoyment! Saving ₹300 per movie × 24 times/year = ₹7,200 saved annually.", xpReward: 50, coinReward: 40, category: "entertainment" },
    ],
    timeTravelData: { label: "Smart Movie Choice", spend: [12000, 60000, 120000], save: [7200, 36000, 72000], years: [1, 5, 10] },
  },
  {
    id: "s15",
    title: "Festival Shopping Spree",
    story: "It's Diwali! Myntra is running a 50% off sale. You want to buy 3 outfits for ₹2,400 total. You already have clothes to wear.",
    context: "Your savings: ₹3,000",
    amount: 2400,
    category: "shopping",
    level: "beginner",
    options: [
      { id: "o15a", text: "Buy all 3 outfits — it's a sale!", cost: 2400, isSmart: false, feedback: "Sales create artificial urgency. You spent 80% of your savings on clothes you didn't need. 50% off is still spending.", xpReward: 10, coinReward: 10, category: "shopping" },
      { id: "o15b", text: "Buy only 1 outfit you actually need", cost: 800, isSmart: true, feedback: "Disciplined! ₹1,600 saved. The best deal is the one you don't buy when you don't need it.", xpReward: 65, coinReward: 55, category: "shopping" },
    ],
    timeTravelData: { label: "Festival Sale Discipline", spend: [28800, 144000, 288000], save: [19200, 96000, 192000], years: [1, 5, 10] },
  },
  {
    id: "s16",
    title: "Trending Sneakers",
    story: "Nike dropped a new limited collab sneaker. Your whole Instagram is wearing it. Price: ₹4,999. Your current sneakers are fine.",
    context: "You have ₹5,500 in savings",
    amount: 4999,
    category: "shopping",
    level: "beginner",
    options: [
      { id: "o16a", text: "Buy the sneakers — FOMO is real", cost: 4999, isSmart: false, feedback: "In 3 months it'll be a different trend. You blew 91% of your savings to look cool temporarily. FOMO is a marketing tactic.", xpReward: 10, coinReward: 10, category: "shopping" },
      { id: "o16b", text: "Skip — your current shoes are fine", cost: 0, isSmart: true, feedback: "Strong mindset! ₹4,999 invested monthly in a SIP for 5 years = over ₹4 lakh. Real flex is financial intelligence.", xpReward: 70, coinReward: 60, category: "shopping" },
    ],
    timeTravelData: { label: "FOMO vs Future", spend: [59988, 299940, 599880], save: [59988, 400000, 900000], years: [1, 5, 10] },
  },
  {
    id: "s17",
    title: "Chai Break Every Day",
    story: "You stop for chai and samosa on the way to school — ₹40 each time. It's become a daily morning ritual.",
    context: "30 school days per month",
    amount: 40,
    category: "food",
    level: "beginner",
    options: [
      { id: "o17a", text: "Keep the daily chai-samosa ritual", cost: 40, isSmart: false, feedback: "₹40 × 30 days = ₹1,200/month = ₹14,400/year. That's a decent phone — on chai and samosa!", xpReward: 10, coinReward: 10, category: "food" },
      { id: "o17b", text: "Make chai at home, skip the samosa", cost: 5, isSmart: true, feedback: "Saving ₹1,050/month. That's ₹12,600/year. Homemade chai also tastes better — your mom's recipe wins.", xpReward: 50, coinReward: 40, category: "food" },
    ],
    timeTravelData: { label: "Morning Chai Habit", spend: [14400, 72000, 144000], save: [12600, 63000, 126000], years: [1, 5, 10] },
  },
  {
    id: "s18",
    title: "Gift Card Dilemma",
    story: "You received a ₹1,000 Amazon gift card for your birthday. You want to buy a gaming mouse (₹999) but your old keyboard is broken.",
    context: "You can only afford one replacement",
    amount: 1000,
    category: "shopping",
    level: "beginner",
    options: [
      { id: "o18a", text: "Buy the gaming mouse (fun first)", cost: 999, isSmart: false, feedback: "A gaming mouse without a working keyboard? You prioritized want over need. Now you'll have to spend separately on the keyboard.", xpReward: 10, coinReward: 10, category: "shopping" },
      { id: "o18b", text: "Buy a keyboard (what you actually need)", cost: 600, isSmart: true, feedback: "Need vs want thinking! You fixed the actual problem and saved ₹400 from the gift card for later.", xpReward: 60, coinReward: 50, category: "shopping" },
    ],
    timeTravelData: { label: "Need vs Want", spend: [11988, 59940, 119880], save: [7200, 36000, 72000], years: [1, 5, 10] },
  },

  // ─── INTERMEDIATE (6 scenarios) ──────────────────────────────────────────
  {
    id: "s4",
    title: "Mall Weekend",
    story: "Weekend at Phoenix Mall. You see a ₹1,499 hoodie that's 'perfect'. You already have 5 hoodies at home.",
    context: "You have ₹2,000 saved for emergencies",
    amount: 1499,
    category: "shopping",
    level: "intermediate",
    options: [
      { id: "o4a", text: "Buy the hoodie", cost: 1499, isSmart: false, feedback: "Impulse buy! The hoodie will join the 5 others you rarely wear. You've spent 75% of your emergency fund on something not needed.", xpReward: 15, coinReward: 15, category: "shopping" },
      { id: "o4b", text: "Leave it, stick to budget", cost: 0, isSmart: true, feedback: "Discipline! That ₹1,499 in a mutual fund monthly for 5 years (12% return) = ₹1,23,000. Imagine that.", xpReward: 80, coinReward: 70, category: "shopping" },
    ],
    timeTravelData: { label: "Impulse Shopping", spend: [17988, 89940, 179880], save: [17988, 123000, 310000], years: [1, 5, 10] },
  },
  {
    id: "s5",
    title: "Chai pe Charcha",
    story: "You hang out with friends daily at a cafe spending ₹150 each time on cold coffee and snacks. It's become a daily ritual.",
    context: "You do this 5 days a week",
    amount: 150,
    category: "food",
    level: "intermediate",
    options: [
      { id: "o5a", text: "Keep the daily cafe habit", cost: 150, isSmart: false, feedback: "₹150/day × 5 days = ₹750/week = ₹3,000/month = ₹36,000/year. That's a laptop or a family trip!", xpReward: 15, coinReward: 15, category: "food" },
      { id: "o5b", text: "Limit to 2 days a week", cost: 60, isSmart: true, feedback: "Smart social life on a budget! Saving ₹2,100/month. Over 5 years with 12% SIP = ₹1,72,000.", xpReward: 75, coinReward: 65, category: "food" },
    ],
    timeTravelData: { label: "Daily Cafe Habit", spend: [36000, 180000, 360000], save: [25200, 172000, 380000], years: [1, 5, 10] },
  },
  {
    id: "s6",
    title: "YouTube Premium Bhai",
    story: "You pay ₹149/month for YouTube Premium. You also pay ₹199 for Spotify, ₹149 for Netflix mobile, and ₹149 for Amazon Prime.",
    context: "Total ₹646/month on subscriptions",
    amount: 646,
    category: "entertainment",
    level: "intermediate",
    options: [
      { id: "o6a", text: "Keep all subscriptions", cost: 646, isSmart: false, feedback: "₹646/month on streaming. Do you even use all of them? Many share Netflix/Spotify with family for free.", xpReward: 15, coinReward: 15, category: "entertainment" },
      { id: "o6b", text: "Audit and cut to 1-2", cost: 200, isSmart: true, feedback: "Saving ₹446/month. Over 10 years at 12% return = ₹1,03,000 extra. Also, use family plans to split costs!", xpReward: 90, coinReward: 80, category: "entertainment" },
    ],
    timeTravelData: { label: "Subscription Audit", spend: [7752, 38760, 77520], save: [5352, 48000, 103000], years: [1, 5, 10] },
  },
  {
    id: "s21",
    title: "First Credit Card Offer",
    story: "A bank is offering you a student credit card with ₹20,000 limit and 'no annual fee'. Your friend says it's easy money.",
    context: "You're 17, first time hearing about credit cards",
    amount: 20000,
    category: "investment",
    level: "intermediate",
    options: [
      { id: "o21a", text: "Apply immediately — free limit!", cost: 0, isSmart: false, feedback: "Credit cards charge 36-42% annual interest if you miss payments. Most teen users end up in debt. Learn before you swipe.", xpReward: 15, coinReward: 15, category: "investment" },
      { id: "o21b", text: "Learn how credit works first", cost: 0, isSmart: true, feedback: "Smart! A credit card is a responsibility, not free money. Learn about interest, CIBIL score, and payment cycles before applying.", xpReward: 90, coinReward: 80, category: "investment" },
    ],
    timeTravelData: { label: "Credit Card Wisdom", spend: [20000, 60000, 150000], save: [0, 0, 30000], years: [1, 5, 10] },
  },
  {
    id: "s22",
    title: "Paid vs Free Study App",
    story: "Unacademy Pro costs ₹1,200/month for JEE prep. Your teacher says Khan Academy and YouTube channels cover the same syllabus for free.",
    context: "You're in Class 11",
    amount: 1200,
    category: "shopping",
    level: "intermediate",
    options: [
      { id: "o22a", text: "Subscribe to Unacademy Pro", cost: 1200, isSmart: false, feedback: "Paid apps are only valuable if you actually use them consistently. Many toppers used free YouTube channels. Content quality matters, not the price.", xpReward: 15, coinReward: 15, category: "shopping" },
      { id: "o22b", text: "Use free platforms first, assess", cost: 0, isSmart: true, feedback: "Wise! Test free resources first. If they genuinely don't work for you, upgrade. ₹1,200/month = ₹14,400/year saved if free works.", xpReward: 85, coinReward: 75, category: "shopping" },
    ],
    timeTravelData: { label: "Smart Education Spend", spend: [14400, 72000, 144000], save: [14400, 72000, 144000], years: [1, 5, 10] },
  },
  {
    id: "s23",
    title: "Summer Job Windfall",
    story: "You earned ₹8,000 from a summer internship. Your friends are going to Goa (₹7,000 trip). You could invest the money instead.",
    context: "First time earning real money",
    amount: 8000,
    category: "earning",
    level: "intermediate",
    options: [
      { id: "o23a", text: "Go to Goa — you earned it!", cost: 7000, isSmart: false, feedback: "Experiences have value, but blowing your first salary on a trip leaves you with only ₹1,000. YOLO mentality early on is expensive later.", xpReward: 20, coinReward: 20, category: "earning" },
      { id: "o23b", text: "Invest ₹6,000, spend ₹2,000 responsibly", cost: 2000, isSmart: true, feedback: "Balance! Celebrate your work without going overboard. ₹6,000 in a SIP growing at 12% for 10 years = ₹18,600.", xpReward: 95, coinReward: 85, category: "earning" },
    ],
    timeTravelData: { label: "First Salary Wisdom", spend: [7000, 7000, 7000], save: [6000, 41000, 105000], years: [1, 5, 10] },
  },

  // ─── ADVANCED (4 scenarios) ──────────────────────────────────────────────
  {
    id: "s7",
    title: "Stock Market Dost",
    story: "Your friend says he made ₹5,000 in a week trading F&O stocks. He wants you to invest ₹2,000 with him.",
    context: "You're 16, have no trading knowledge",
    amount: 2000,
    category: "investment",
    level: "advanced",
    options: [
      { id: "o7a", text: "Give him ₹2,000 to invest", cost: 2000, isSmart: false, feedback: "F&O trading is extremely risky. 90% of retail traders lose money. At 16, you can't even legally trade. Never invest based on a friend's tip.", xpReward: 20, coinReward: 0, category: "investment" },
      { id: "o7b", text: "Learn first, invest in SIPs later", cost: 0, isSmart: true, feedback: "Wisdom! Index funds and SIPs beat most traders long-term. Start with ₹500/month SIP when you turn 18. Time in market > timing the market.", xpReward: 100, coinReward: 100, category: "investment" },
    ],
    timeTravelData: { label: "Smart Investing", spend: [0, -8000, -15000], save: [0, 40000, 115000], years: [1, 5, 10] },
  },
  {
    id: "s8",
    title: "Side Hustle vs Netflix",
    story: "You have 3 free hours after school. Option: binge Netflix, or sell handmade crafts/take tuition to earn ₹500/week.",
    context: "You're trying to save for a new phone",
    amount: 500,
    category: "earning",
    level: "advanced",
    options: [
      { id: "o8a", text: "Netflix and chill", cost: 0, isSmart: false, feedback: "Entertainment has value, but 3 hours daily that could earn you ₹2,000/month adds up. That's ₹24,000/year from nothing!", xpReward: 20, coinReward: 20, category: "earning" },
      { id: "o8b", text: "Start a small side hustle", cost: 0, isSmart: true, feedback: "Entrepreneur mindset! ₹2,000/month side income invested for 10 years = ₹4,64,000. Plus you learn valuable real-world skills.", xpReward: 120, coinReward: 100, category: "earning" },
    ],
    timeTravelData: { label: "Side Hustle Income", spend: [0, 0, 0], save: [24000, 172000, 464000], years: [1, 5, 10] },
  },
  {
    id: "s25",
    title: "Freelance Project Advance",
    story: "You got a ₹10,000 web design project. Client offers 50% advance (₹5,000) now, or full ₹10,000 on delivery. You need supplies worth ₹2,000.",
    context: "First real freelance project",
    amount: 10000,
    category: "earning",
    level: "advanced",
    options: [
      { id: "o25a", text: "Take 50% advance + spend freely", cost: 3000, isSmart: false, feedback: "Taking an advance for supplies is fine, but spending ₹3,000 of the ₹5,000 before delivering leaves you with nothing if the client delays.", xpReward: 20, coinReward: 20, category: "earning" },
      { id: "o25b", text: "Take advance, keep tight budget for supplies", cost: 2000, isSmart: true, feedback: "Professional! Only spend what you need for the project. Deliver quality, collect the rest. Always maintain a financial buffer.", xpReward: 110, coinReward: 95, category: "earning" },
    ],
    timeTravelData: { label: "Freelance Financial Sense", spend: [60000, 300000, 600000], save: [96000, 500000, 1200000], years: [1, 5, 10] },
  },
  {
    id: "s26",
    title: "Friend's Startup Pitch",
    story: "Your friend is starting a gaming cafe and wants ₹15,000 investment. He promises 30% profit share. You have ₹18,000 in savings.",
    context: "The cafe has no business plan",
    amount: 15000,
    category: "investment",
    level: "advanced",
    options: [
      { id: "o26a", text: "Invest ₹15,000 in the cafe", cost: 15000, isSmart: false, feedback: "Investing in businesses without a plan, legal structure, or experience is gambling. 90% of small businesses fail in the first year. You'd lose 83% of your savings.", xpReward: 20, coinReward: 0, category: "investment" },
      { id: "o26b", text: "Offer help, don't invest savings", cost: 0, isSmart: true, feedback: "Smart boundary! You can help without risking your savings. Real investors ask for business plans, profitability projections, and exit clauses.", xpReward: 110, coinReward: 100, category: "investment" },
    ],
    timeTravelData: { label: "Smart Investment Boundaries", spend: [15000, 15000, 15000], save: [18000, 55000, 142000], years: [1, 5, 10] },
  },
];

export const CATEGORIES: Record<string, { color: string; icon: string; label: string }> = {
  food: { color: "#FF8C42", icon: "🍔", label: "Food & Delivery" },
  gaming: { color: "#7C3AED", icon: "🎮", label: "Gaming" },
  shopping: { color: "#FF6EFF", icon: "🛍️", label: "Shopping" },
  entertainment: { color: "#00d4aa", icon: "🎬", label: "Entertainment" },
  social: { color: "#FF6B6B", icon: "👥", label: "Social" },
  investment: { color: "#FFD700", icon: "📈", label: "Investment" },
  earning: { color: "#00ff87", icon: "💰", label: "Earning" },
};
