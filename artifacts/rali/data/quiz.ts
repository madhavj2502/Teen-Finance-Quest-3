export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: "What is a SIP?",
    options: [
      "A type of UPI payment",
      "A systematic investment plan where you invest regularly",
      "A savings account with high interest",
      "A government scheme for teens",
    ],
    correct: 1,
    explanation: "SIP (Systematic Investment Plan) lets you invest small fixed amounts regularly in mutual funds.",
  },
  {
    id: "q2",
    question: "If you invest ₹1,000/month for 10 years at 12% returns, you get approximately:",
    options: ["₹1,20,000", "₹2,30,000", "₹50,000", "₹3,00,000"],
    correct: 1,
    explanation: "Compounding is powerful! Regular investing with decent returns can more than double your money.",
  },
  {
    id: "q3",
    question: "What does 'budget' mean?",
    options: [
      "Spending as much as you want",
      "Only spending on necessities",
      "A plan for how to spend and save your money",
      "A government tax policy",
    ],
    correct: 2,
    explanation: "A budget is simply a plan — it doesn't mean being cheap, it means being intentional with money.",
  },
  {
    id: "q4",
    question: "Which is the smartest choice for a 16-year-old with ₹500/month to invest?",
    options: [
      "F&O stock trading",
      "Keep all cash at home",
      "Start a small SIP in an index fund",
      "Buy cryptocurrency immediately",
    ],
    correct: 2,
    explanation: "Index funds with SIPs are low-risk and proven over time. F&O and crypto are very high risk.",
  },
  {
    id: "q5",
    question: "What happens to ₹10,000 kept under your mattress for 10 years?",
    options: [
      "It becomes ₹20,000",
      "It stays ₹10,000",
      "Its real value decreases due to inflation",
      "Nothing changes",
    ],
    correct: 2,
    explanation: "Inflation (6-7% in India) reduces the purchasing power of idle cash over time.",
  },
  {
    id: "q6",
    question: "What is UPI?",
    options: [
      "Unified Payment Interface — for instant digital payments",
      "Universal Personal Income",
      "A type of bank account",
      "A government ID",
    ],
    correct: 0,
    explanation: "UPI is India's real-time payment system. It's free, instant, and works 24/7.",
  },
  {
    id: "q7",
    question: "What is an 'emergency fund'?",
    options: [
      "Money for buying gifts",
      "3-6 months of expenses saved for unexpected situations",
      "A government program",
      "A credit card limit",
    ],
    correct: 1,
    explanation: "An emergency fund acts as a financial safety net — it prevents you from going into debt.",
  },
  {
    id: "q8",
    question: "If you earn ₹1,000 pocket money and spend ₹600, what is your savings rate?",
    options: ["40%", "60%", "30%", "70%"],
    correct: 0,
    explanation: "Savings rate = (savings / income) × 100. (₹400 / ₹1,000) × 100 = 40%.",
  },
  {
    id: "q9",
    question: "Which of these is a 'need' rather than a 'want'?",
    options: ["New BGMI UC (game currency)", "School textbooks", "Netflix subscription", "New sneakers"],
    correct: 1,
    explanation: "Needs are essentials like education and food. Wants are extras like gaming credits and streaming.",
  },
  {
    id: "q10",
    question: "What is compound interest?",
    options: [
      "Interest paid only on your original amount",
      "Interest earned on both principal and previously earned interest",
      "A penalty for late payment",
      "A tax on savings",
    ],
    correct: 1,
    explanation: "Compound interest is 'interest on interest' — it makes your money grow faster over time.",
  },
  {
    id: "q11",
    question: "You receive ₹500 as a gift. The smartest move is:",
    options: [
      "Spend it all on snacks today",
      "Save ₹300 and spend ₹200 wisely",
      "Lend it to a friend",
      "Buy lottery tickets",
    ],
    correct: 1,
    explanation: "Saving a portion (here 60%) and spending thoughtfully builds good financial habits.",
  },
  {
    id: "q12",
    question: "What is 'GST' in India?",
    options: [
      "Government Salary Tax",
      "Goods and Services Tax — added to most purchases",
      "General Savings Tool",
      "Gold Standard Transaction",
    ],
    correct: 1,
    explanation: "GST is added to the price of most goods and services you buy — it's why your bill is higher than the listed price.",
  },
  {
    id: "q13",
    question: "Swiggy charges ₹50 delivery fee. You order 3 days a week. How much do you spend in a year on delivery alone?",
    options: ["₹1,800", "₹3,600", "₹7,800", "₹2,600"],
    correct: 2,
    explanation: "₹50 × 3 days × 52 weeks = ₹7,800 per year! Small daily costs add up massively.",
  },
  {
    id: "q14",
    question: "What does 'diversification' mean in investing?",
    options: [
      "Putting all money in one stock",
      "Spreading money across different investments to reduce risk",
      "Withdrawing money frequently",
      "Investing only in gold",
    ],
    correct: 1,
    explanation: "Don't put all eggs in one basket! Diversifying reduces the impact if one investment loses value.",
  },
  {
    id: "q15",
    question: "Which is the best description of a 'debit card'?",
    options: [
      "Lets you borrow money from the bank",
      "Spends money directly from your existing bank balance",
      "A prepaid card with fixed amount",
      "A card only for online shopping",
    ],
    correct: 1,
    explanation: "A debit card deducts money from your own account balance immediately — unlike a credit card which is borrowed money.",
  },
  {
    id: "q16",
    question: "What is the '50-30-20' budgeting rule?",
    options: [
      "50% savings, 30% wants, 20% needs",
      "50% needs, 30% wants, 20% savings",
      "50% investing, 30% spending, 20% charity",
      "50% food, 30% rent, 20% entertainment",
    ],
    correct: 1,
    explanation: "50% of income for needs, 30% for wants, 20% for savings/investment — a popular budgeting framework.",
  },
  {
    id: "q17",
    question: "BGMI in-app purchases — which is a smart approach?",
    options: [
      "Buy every new skin with pocket money",
      "Set a monthly limit of ₹100 and stick to it",
      "Ask parents for money whenever you want to buy",
      "Take a loan from friends",
    ],
    correct: 1,
    explanation: "Setting and sticking to a gaming budget lets you enjoy the game while keeping finances healthy.",
  },
  {
    id: "q18",
    question: "What is an FD (Fixed Deposit)?",
    options: [
      "A gaming platform",
      "Money locked in a bank for a fixed period earning guaranteed interest",
      "A government food subsidy",
      "A type of insurance",
    ],
    correct: 1,
    explanation: "FDs are safe, predictable savings instruments — you deposit money for a fixed period and earn assured interest (typically 5-7%).",
  },
  {
    id: "q19",
    question: "If you save ₹200/month starting at age 14 vs starting at age 24, who has more at age 40?",
    options: [
      "Both the same",
      "The person who starts at 24",
      "The person who starts at 14 — by a large amount",
      "It depends on which bank",
    ],
    correct: 2,
    explanation: "Starting early gives compounding more time to work. Starting 10 years earlier can double your final amount!",
  },
  {
    id: "q20",
    question: "What should you do FIRST when you get your pocket money?",
    options: [
      "Buy whatever you want immediately",
      "Set aside savings, then plan spending",
      "Check what your friends are spending on",
      "Put it all in a piggy bank and never spend",
    ],
    correct: 1,
    explanation: "Pay yourself first! Save a portion before spending. This habit builds wealth over time.",
  },
];

export function getScoreLevel(score: number, total: number): "beginner" | "intermediate" | "advanced" {
  const pct = (score / total) * 100;
  if (pct >= 70) return "advanced";
  if (pct >= 40) return "intermediate";
  return "beginner";
}

export function getLevelLabel(level: "beginner" | "intermediate" | "advanced"): string {
  const labels = {
    beginner: "Money Newbie",
    intermediate: "Smart Spender",
    advanced: "Finance Pro",
  };
  return labels[level];
}
