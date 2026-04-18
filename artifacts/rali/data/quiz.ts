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
    question: "If you invest ₹1,000/month for 10 years at 12% return, approximately how much do you have?",
    options: ["₹1,20,000", "₹2,30,000", "₹50,000", "₹3,00,000"],
    correct: 1,
    explanation: "The power of compounding! Regular investing with decent returns can more than double your money.",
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
    explanation: "A budget is simply a plan — it doesn't mean being cheap, it means being intentional with your money.",
  },
  {
    id: "q4",
    question: "Which is smarter for a teen?",
    options: [
      "Spend on F&O trading",
      "Keep all money as cash at home",
      "Start a small SIP in an index fund",
      "Buy cryptocurrency immediately",
    ],
    correct: 2,
    explanation: "Index funds with SIPs are low-risk, long-term, and proven. F&O trading and crypto are very high risk.",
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
    explanation: "Inflation (usually 6-7% in India) reduces the purchasing power of idle cash over time.",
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
    explanation: "UPI is India's real-time payment system. It's free, instant, and works 24/7 between any bank accounts.",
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
    explanation: "An emergency fund acts as a financial safety net — it prevents you from going into debt during tough times.",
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
