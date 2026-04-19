export interface ArticleSection {
  heading: string;
  body: string;
}

export interface Article {
  id: string;
  title: string;
  emoji: string;
  readTime: number;
  trigger: "onboarding" | "level_intermediate" | "level_advanced";
  tagline: string;
  intro: string;
  sections: ArticleSection[];
  keyPoints: string[];
  bottomLine: string;
}

export const ARTICLES: Article[] = [
  {
    id: "art_why_save",
    trigger: "onboarding",
    title: "Why Start Saving at 16?",
    emoji: "🌱",
    readTime: 3,
    tagline: "The money secret nobody teaches in school",
    intro:
      "Imagine two friends, Aarav and Riya. Aarav starts saving ₹500/month at age 16. Riya waits until 26. By age 40, Aarav has nearly 3× more money — even though both saved the same amount. The secret? Compound interest.",
    sections: [
      {
        heading: "What is compound interest?",
        body:
          "Simple interest pays you only on what you originally saved. Compound interest pays you on your savings PLUS on all the interest you've already earned. It's like a snowball rolling downhill — it gets bigger and faster over time.\n\nFormula: A = P × (1 + r/n)^(n×t)\nWhere P = principal, r = rate, n = times/year, t = years.",
      },
      {
        heading: "The Indian example",
        body:
          "If you put ₹10,000 in a fixed deposit at 7% compound interest:\n• After 10 years → ₹19,672\n• After 20 years → ₹38,697\n• After 30 years → ₹76,123\n\nYour money grew 7× without you doing anything extra! This is why your parents say 'start early.'",
      },
      {
        heading: "How does money's value change?",
        body:
          "Inflation eats your cash silently. In India, inflation runs at roughly 6% per year. A ₹100 note today will only buy ₹94 worth of things next year.\n\nIf you keep ₹10,000 as cash under your mattress for 10 years, it will only buy what ₹5,584 buys today. You lost ₹4,416 without spending anything!\n\nInvesting beats inflation. A mutual fund returning 12% yearly easily beats 6% inflation — your real wealth grows.",
      },
      {
        heading: "The Rule of 72",
        body:
          "Want to know how long it takes your money to double? Divide 72 by your interest rate.\n\n• At 6% (FD): 72 ÷ 6 = 12 years to double\n• At 12% (mutual fund): 72 ÷ 12 = 6 years to double\n• At 4% (savings account): 72 ÷ 4 = 18 years to double\n\nThe higher the return, the faster your wealth grows.",
      },
    ],
    keyPoints: [
      "Starting 10 years early can 3× your final wealth",
      "Compound interest = earning returns on your returns",
      "Inflation silently reduces idle cash value by ~6%/year",
      "Rule of 72: divide 72 by rate to find doubling time",
      "Even ₹200/month from age 15 beats ₹2,000/month from age 25",
    ],
    bottomLine:
      "The best time to start saving was yesterday. The second best time is today. Even ₹100/week started at 16 puts you miles ahead by 30.",
  },
  {
    id: "art_budget_india",
    trigger: "level_intermediate",
    title: "The 50-30-20 Rule: India Edition",
    emoji: "📊",
    readTime: 3,
    tagline: "Budgeting that actually works for Indian teens",
    intro:
      "You've unlocked Intermediate level — which means you're ready to think like a real money manager. The 50-30-20 rule is the world's most popular budgeting framework, and here's how Indian teens can use it.",
    sections: [
      {
        heading: "The 50-30-20 rule explained",
        body:
          "Split your income (or pocket money) into three buckets:\n\n🧱 50% Needs — food, books, school supplies, transport\n🎮 30% Wants — Swiggy, BGMI, movies, clothes, outings\n💰 20% Savings — FD, piggy bank, or your parent's investment account\n\nIf you get ₹2,000/month pocket money:\n• Needs: ₹1,000\n• Wants: ₹600\n• Save: ₹400",
      },
      {
        heading: "Hidden wants most teens miss",
        body:
          "Many teens undercount their 'wants' bucket. Watch out for:\n\n• Zomato/Swiggy delivery fees (often ₹50-80 per order)\n• Spotify, Netflix, gaming subscriptions\n• Impulse snack buys at school\n• Friend birthday gifts and group outings\n\nTracking for just 1 week usually shocks people. Most find they spend 60-70% on wants, not 30%.",
      },
      {
        heading: "Why Indian teens often over-spend",
        body:
          "Social pressure is real. When your friends are buying new shoes or gaming topups, saying no feels hard. But consider this:\n\nIf you saved ₹400/month from age 14 to 22 (8 years) at 10% returns → you'd have ₹58,000 saved by the time you start college or a job.\n\nThat's a laptop, a driving course, or your first investment portfolio — just from being disciplined with pocket money.",
      },
      {
        heading: "Adapting the rule for teens",
        body:
          "If you don't pay rent or groceries, your 'needs' bucket is smaller. Adjust the rule:\n\n🧱 30% Needs (school-related)\n🎮 40% Wants (social, entertainment)\n💰 30% Savings\n\nThe key isn't the exact percentages — it's the habit of setting aside savings FIRST, before spending on wants.",
      },
    ],
    keyPoints: [
      "50% needs, 30% wants, 20% savings — the classic split",
      "Teens can adjust to 30-40-30 since they have fewer fixed costs",
      "Always allocate savings BEFORE spending on wants",
      "Delivery fees and subscriptions are wants, not needs",
      "₹400/month for 8 years = ₹58,000 at college time",
    ],
    bottomLine:
      "Budget isn't about restriction — it's about intention. Knowing where your money goes means it goes where YOU decide, not just wherever it leaks.",
  },
  {
    id: "art_invest_vs_trade",
    trigger: "level_advanced",
    title: "Investing vs. Trading: What Every Teen Must Know",
    emoji: "📈",
    readTime: 4,
    tagline: "Before you open a Zerodha account, read this",
    intro:
      "You've reached Finance Pro level — which means you're likely thinking about stocks, crypto, or F&O. Before you put a single rupee in, understand this crucial distinction: investing and trading are completely different games with very different odds.",
    sections: [
      {
        heading: "Investing: slow, boring, and powerful",
        body:
          "Investing means buying assets (stocks, mutual funds, index funds) and holding them for years or decades. You're betting on long-term growth of the economy.\n\nHistorically:\n• Nifty 50 index has returned ~12% CAGR over 20 years\n• A ₹1,000/month SIP in Nifty for 20 years = approx ₹9.5 lakhs\n• Warren Buffett made 99% of his wealth after age 50 — from patience\n\nThe edge: time. Compounding does the heavy lifting.",
      },
      {
        heading: "Trading: fast, exciting, and dangerous",
        body:
          "Trading means buying and selling frequently — sometimes within hours (intraday) or days (swing trading). You're betting on short-term price movements.\n\nThe brutal reality:\n• SEBI data: 89% of F&O traders in India lost money in FY22\n• Average F&O loss: ₹1.1 lakh per person per year\n• Only 1% of day traders are consistently profitable\n\nTrading feels exciting because of wins — but the math is stacked against you.",
      },
      {
        heading: "Crypto: high risk, high noise",
        body:
          "Cryptocurrency is an asset class with extreme volatility. Bitcoin fell 80% in 2018 and again in 2022. Many Indian teens who bought altcoins in 2021 lost 90%+ of their money.\n\nCrypto can be part of a diversified portfolio at 2-5% of total investments — but it should never be your primary or only investment, especially at 16-20 years old.\n\n30% tax on crypto gains in India also reduces returns significantly.",
      },
      {
        heading: "The smart teen's path",
        body:
          "Step 1: Build an emergency fund (3 months of expenses in FD)\nStep 2: Start a monthly Nifty/Sensex index fund SIP\nStep 3: Add some diversification (international funds, gold)\nStep 4: Only after steps 1-3, experiment with direct stocks with money you can afford to lose (max 10%)\n\nUnder-18? You can invest through a parent's account or open a minor demat account jointly.",
      },
    ],
    keyPoints: [
      "89% of F&O traders in India lost money — SEBI confirmed",
      "Index fund SIP = boring but 99% success rate over 10+ years",
      "Crypto: max 5% of portfolio, never go all-in",
      "You must be 18 to trade; minors can invest via guardian accounts",
      "Time in the market beats timing the market",
    ],
    bottomLine:
      "Trade if you want to lose money fast. Invest if you want to build wealth slowly. The best investors are boring, patient, and consistent.",
  },
];

export function getArticleByTrigger(trigger: Article["trigger"]): Article | undefined {
  return ARTICLES.find((a) => a.trigger === trigger);
}

export function getArticleById(id: string): Article | undefined {
  return ARTICLES.find((a) => a.id === id);
}
