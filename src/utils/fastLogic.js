/**
 * Fast Exam Logic, 10-Second Shortcut Engine & Safe YouTube URL Parser
 */

const TOPIC_TRICKS = {
  percentage: {
    title: "Fraction & Scaling Shortcut",
    rule: "Memorize key fractions: 20% = 1/5, 25% = 1/4, 12.5% = 1/8, 16.66% = 1/6. Scale directly without finding 100% if asked for another multiple.",
    tip: "Example: If 20% = x, then 60% = 3 × x (no need to compute 100% first)."
  },
  "profit-and-loss": {
    title: "Base-100 & Ratio Shortcut",
    rule: "Profit/Loss % is always on Cost Price (CP); Discount % is always on Marked Price (MP). SP = MP × (100 - D%)/100.",
    tip: "For quick % profit: find difference (SP - CP), divide by CP, multiply by 100."
  },
  "time-and-work": {
    title: "LCM Total-Work Method",
    rule: "Take Total Work = LCM of given days. Efficiency = Work / Days. Combined Days = Total Work / (Eff_A + Eff_B). For M₁D₁ = M₂D₂, equate man-days directly.",
    tip: "Avoid fractions (1/A + 1/B); LCM turns every question into simple integer division."
  },
  "ratio-and-proportion": {
    title: "Unit-Value (x) Shortcut",
    rule: "If A:B = p:q and Sum = S, then 1 unit = S / (p + q). For mixtures, keep the unchanged ingredient constant and scale the ratio.",
    tip: "Always multiply the single unit value directly by the larger/smaller ratio part."
  },
  average: {
    title: "Middle-Term & Deviation Shortcut",
    rule: "For consecutive even/odd/AP numbers, Average = exact middle term. Total Sum = Average × Count.",
    tip: "For 5 consecutive even numbers with avg M, numbers are M-4, M-2, M, M+2, M+4."
  },
  "number-system": {
    title: "Divisibility & Identity Shortcut",
    rule: "Divisible by 9 → sum of digits divisible by 9. HCF × LCM = Product of 2 numbers. If x + 1/x = a, then x² + 1/x² = a² - 2.",
    tip: "Check digit-sum for 3 & 9 divisibility in under 3 seconds before dividing."
  },
  "simple-compound-interest": {
    title: "2-Year CI-SI & Rate Shortcut",
    rule: "SI = (P × R × T)/100. For 2 years: CI - SI = P × (R/100)². Successive CI rate for 2 yrs = 2R + R²/100.",
    tip: "For 10% for 2 years, effective CI = 21% and CI - SI = 1% of Principal."
  },
  "time-speed-distance": {
    title: "5/18 Unit Conversion & Relative Speed",
    rule: "km/h → m/s: × 5/18. m/s → km/h: × 18/5. Downstream speed = Boat + Stream; Upstream = Boat - Stream.",
    tip: "Crossing a pole/man = Train length only; crossing a platform = Train + Platform length."
  },
  mensuration: {
    title: "Pythagorean Triplets & Formula Bank",
    rule: "Memorize triplets (3,4,5), (6,8,10), (5,12,13), (8,15,17). Rectangle Perimeter = 2(l+b). Cube TSA = 6a².",
    tip: "Spot (6, 8, ?) immediately as 10 via the 3-4-5 × 2 triplet without squaring."
  },
  "coding-and-decoding": {
    title: "EJOTY (5-10-15-20-25) Rule",
    rule: "Check: (1) constant shift (+1, +2, -1), (2) opposite pairs (A↔Z sum=27), or (3) direct alphabetical rank (A=1..Z=26).",
    tip: "Check the first & last letter shift first to eliminate 2-3 options instantly."
  },
  "blood-relations": {
    title: "Self-Reference & Generation Tree",
    rule: "Draw generation levels (+1 parents/uncle, 0 siblings/cousin, -1 child). Maternal = mother's side (Nana/Mama); Paternal = father's side (Dada/Chacha).",
    tip: "Break 'my father's only brother's daughter' step-by-step from the end backwards."
  },
  "number-series": {
    title: "Difference & Multiplier Check",
    rule: "Step 1: Check adjacent differences. Step 2: Check 2nd-level differences. Step 3: Check ×2, ×3 ratios or n²±1 / n³±1.",
    tip: "Gradual growth = addition difference; rapid jump = multiplication or powers."
  },
  analogy: {
    title: "Relation-Pair & Capital/Square Check",
    rule: "Identify the exact relationship (worker:workplace, n:n(n+1), state:capital, n:n²) and apply the same rule to the target.",
    tip: "For Odd-One-Out, check capitals, squares/cubes, or prime/even properties."
  },
  "direction-sense": {
    title: "N-E-S-W Cancellation & Triplet",
    rule: "Cancel opposite directions (North vs South, East vs West). If perpendicular legs remain, apply Pythagoras √(a² + b²).",
    tip: "Remember 10m South + 6m East + 10m North cancels N/S completely → 6m East!"
  },
  syllogism: {
    title: "Minimum Venn / 100-50 Rule",
    rule: "'All A are B' guarantees 'Some B are A' (reverse 'Some' is always true). Unconnected A & C with 'All/Some' cannot confirm 'All A are C'.",
    tip: "Draw the simplest overlapping circles; if a conclusion fails in any valid diagram, mark false."
  },
  "seating-arrangement": {
    title: "Anchor-First Linear Placement",
    rule: "Place fixed positions first (exact center, extreme ends), then chain immediate left/right neighbors.",
    tip: "Count total slots (e.g., 5 dashes _ _ _ _ _) before placing names."
  },
  "ranking-order": {
    title: "Total = L + R - 1 Formula",
    rule: "When one person's rank from both Left and Right is given: Total = (Left + Right) - 1.",
    tip: "Subtract 1 because the same person is counted twice (from left and from right)."
  },
  "calendar-clock": {
    title: "Odd-Days Shortcut",
    rule: "Normal year (365 days) = +1 odd day; Leap year (366 days, Feb 29 included) = +2 odd days.",
    tip: "Check whether Feb 29 falls between the two dates before adding +1 or +2."
  },
  "venn-diagram": {
    title: "Subset vs Disjoint Check",
    rule: "Ask two questions: Is X completely inside Y? Are X and Y completely unrelated? Match circles accordingly.",
    tip: "City inside Country = concentric circles; unrelated city = separate circle."
  },
  "indian-history": {
    title: "Chronology Anchor Trick",
    rule: "Anchor key dates: 1853 (1st Train), 1913 (Ghadar), 1920 (Non-Cooperation), 1930 (Civil Disobedience), 1942 (Quit India / Do or Die).",
    tip: "Group Gandhi-era movements by decade (1920, 1930, 1942) to avoid year confusion."
  },
  geography: {
    title: "Superlative & River-State Mapping",
    rule: "Link national parks, lakes, and railway HQs directly to states: Kaziranga→Assam, Chilika→Odisha, Hubballi→Karnataka, Central Rly→Mumbai CSMT.",
    tip: "Dakshin Ganga = Godavari (longest peninsular river); Earth Day = 22 Apr, Environment Day = 5 June."
  },
  "indian-polity": {
    title: "Key Articles Grouping",
    rule: "Art 14 (Equality), Art 17 (Untouchability), Art 32 (Remedies), Art 40 (Panchayats), Art 44 (UCC). Constitution Adopted: 26 Nov 1949; Enforced: 26 Jan 1950.",
    tip: "Also link RBI 1935 (Nationalized 1949) and GST 1 July 2017."
  },
  "general-science": {
    title: "Science Mnemonics & Units",
    rule: "Water-soluble vitamins = B, C ('WBC' → Water B, C); Fat-soluble = A, D, E, K. Brass = Cu+Zn; Bronze = Cu+Sn. Baking Soda = NaHCO₃.",
    tip: "Remember 'WBC' for Water-soluble B & C; everything else (ADEK) is fat-soluble!"
  },
  "computer-basics": {
    title: "Memory & Full-Form Quick Key",
    rule: "RAM = Random Access Memory (volatile primary); ROM = Read Only Memory (non-volatile).",
    tip: "Volatile = clears on power off (RAM)."
  }
};

export function getFastLogicForQuestion(q) {
  if (!q) return null;
  if (q.fastLogic && q.fastLogic.trim()) {
    return {
      title: "Custom Exam Shortcut",
      rule: q.fastLogic.trim(),
      tip: q.explanation || "",
      youtubeQuery: `${q.legacySubject || "RRB NTPC"} ${q.topicSlug || ""} shortcut tricks`
    };
  }
  const base = TOPIC_TRICKS[q.topicSlug] || {
    title: "10-Second Elimination Logic",
    rule: "Read keywords carefully, eliminate 2 clearly wrong options first, and verify units/dates.",
    tip: q.explanation || ""
  };
  return {
    ...base,
    youtubeQuery: `RRB NTPC ${q.legacySubject || ""} ${String(q.topicSlug || "").replace(/-/g, " ")} short tricks`
  };
}

export function extractYouTubeId(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
  ];
  for (const re of patterns) {
    const m = trimmed.match(re);
    if (m && m[1]) return m[1];
  }
  return null;
}
