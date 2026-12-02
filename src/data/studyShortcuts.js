/**
 * Subject-wise Exam Shortcut Cheat-Sheets & Top YouTube Prep Topic Catalog
 */

export const EXAM_SHORTCUT_GROUPS = [
  {
    id: "mathematics",
    subject: "Mathematics (गणित)",
    badge: "Speed Tricks",
    color: "blue",
    tricks: [
      {
        topicSlug: "percentage",
        title: "Percentage Fraction Table (10-Sec Rule)",
        formula: "50% = 1/2 | 25% = 1/4 | 20% = 1/5 | 12.5% = 1/8 | 16.66% = 1/6",
        shortcut: "If 20% of N = 45, then 60% = 3 × 45 = 135 directly (no need to compute 100%)."
      },
      {
        topicSlug: "time-and-work",
        title: "LCM Unit Method (Zero-Fraction)",
        formula: "Total Work = LCM(Days) | Efficiency = Work ÷ Days",
        shortcut: "For A=12d, B=15d → Work=60, A=5/d, B=4/d → Together = 60 ÷ 9 = 6 2/3 days."
      },
      {
        topicSlug: "time-speed-distance",
        title: "5/18 Speed Conversion & Train Length",
        formula: "km/h → m/s: × 5/18 | m/s → km/h: × 18/5",
        shortcut: "72 km/h = 72 × 5/18 = 20 m/s. Crossing pole in 15s ⇒ Train = 20 × 15 = 300 m."
      },
      {
        topicSlug: "simple-compound-interest",
        title: "2-Year CI − SI Direct Formula",
        formula: "CI − SI (2 yrs) = P × (R / 100)²",
        shortcut: "At R=10%, P=₹4000 → CI − SI = 4000 × (1/100) = ₹40 in 3 seconds."
      },
      {
        topicSlug: "number-system",
        title: "Algebra & Divisibility Instant Check",
        formula: "If x + 1/x = a ⇒ x² + 1/x² = a² − 2 | 9-rule: Digit Sum ÷ 9",
        shortcut: "For x + 1/x = 5 → 5² − 2 = 23. For 7326 → 7+3+2+6 = 18 (divisible by 9)."
      }
    ]
  },
  {
    id: "reasoning",
    subject: "Reasoning (तर्कशक्ति)",
    badge: "Pattern Rules",
    color: "purple",
    tricks: [
      {
        topicSlug: "coding-and-decoding",
        title: "EJOTY Alphabet Rank & Reverse Pair",
        formula: "E=5, J=10, O=15, T=20, Y=25 | Opposite sum = 27",
        shortcut: "Check first & last letters first (+1, +2, or reverse) to eliminate wrong options fast."
      },
      {
        topicSlug: "ranking-order",
        title: "Row Total Formula",
        formula: "Total Students = (Left Rank + Right Rank) − 1",
        shortcut: "14th from left + 17th from right − 1 = 30 students."
      },
      {
        topicSlug: "direction-sense",
        title: "Opposite-Axis Cancellation + Triplets",
        formula: "Net N/S = |North − South| | Net E/W = |East − West|",
        shortcut: "Triplets (3-4-5, 6-8-10, 5-12-13): 8 km East + 6 km South → 10 km directly."
      },
      {
        topicSlug: "syllogism",
        title: "Golden Reverse 'Some' Rule",
        formula: "'All A are B' ⇒ 'Some B are A' is ALWAYS TRUE",
        shortcut: "Never assume 'All A are C' unless A is strictly inside C in every possible diagram."
      },
      {
        topicSlug: "calendar-clock",
        title: "Year Odd-Day Shift",
        formula: "Ordinary Year = +1 Day | Leap Year (Feb 29 crossed) = +2 Days",
        shortcut: "15 Aug 2024 (Thu) → 15 Aug 2025: Feb 29 not crossed ⇒ Thu + 1 = Friday."
      }
    ]
  },
  {
    id: "general-awareness",
    subject: "General Awareness & Science (GK/GS)",
    badge: "Memory Hacks",
    color: "emerald",
    tricks: [
      {
        topicSlug: "general-science",
        title: "Vitamin Solubility ('WBC' Trick)",
        formula: "Water-soluble = B, C ('WBC') | Fat-soluble = A, D, E, K",
        shortcut: "Remember WBC = Water (B & C). All remaining vitamins (A, D, E, K) dissolve in fat."
      },
      {
        topicSlug: "general-science",
        title: "Alloys & Baking vs Washing Soda",
        formula: "Brass = Copper + Zinc | Bronze = Copper + Tin | Baking Soda = NaHCO₃",
        shortcut: "'Bi' = Baking Soda (Sodium Bicarbonate NaHCO₃); Washing Soda = Sodium Carbonate."
      },
      {
        topicSlug: "indian-polity",
        title: "Top RRB Constitution Articles",
        formula: "Art 14 (Equality) | Art 17 (Untouchability) | Art 32 (Writs) | Art 40 (Panchayat)",
        shortcut: "Adopted: 26 Nov 1949; Enforced: 26 Jan 1950; GST: 1 July 2017; RBI: 1935."
      },
      {
        topicSlug: "indian-history",
        title: "Modern History Anchor Timeline",
        formula: "1853 (1st Train) | 1913 (Ghadar) | 1920 (NCM) | 1942 (Quit India)",
        shortcut: "1920 = Non-Cooperation; 1942 = Quit India ('Do or Die')."
      }
    ]
  }
];

export const VIDEO_PREP_SECTIONS = [
  {
    id: "mathematics",
    title: "Mathematics Preparation Videos",
    subtitle: "High-speed calculation tricks, LCM methods, percentage & mensuration lessons",
    accent: "blue",
    topics: [
      {
        name: "Percentage & Ratio Short Tricks (RRB NTPC)",
        duration: "Topic Lesson",
        query: "RRB NTPC Maths Percentage short tricks in Hindi",
        topicSlug: "percentage"
      },
      {
        name: "Time & Work + Pipe Cistern LCM Method",
        duration: "Topic Lesson",
        query: "RRB NTPC Time and Work LCM trick Hindi",
        topicSlug: "time-and-work"
      },
      {
        name: "Profit, Loss & Discount 10-Second Tricks",
        duration: "Topic Lesson",
        query: "RRB NTPC Profit and Loss shortcut tricks",
        topicSlug: "profit-and-loss"
      },
      {
        name: "Train, Boat & Stream + CI/SI Formulas",
        duration: "Topic Lesson",
        query: "RRB NTPC Time Speed Distance and CI SI tricks",
        topicSlug: "time-speed-distance"
      }
    ]
  },
  {
    id: "reasoning",
    title: "Reasoning Preparation Videos",
    subtitle: "Number series, coding-decoding, syllogism, blood relations & seating shortcuts",
    accent: "purple",
    topics: [
      {
        name: "Number & Letter Series Fast Pattern Tricks",
        duration: "Topic Lesson",
        query: "RRB NTPC Reasoning Number Series tricks Hindi",
        topicSlug: "number-series"
      },
      {
        name: "Coding-Decoding EJOTY & Opposite Letter Method",
        duration: "Topic Lesson",
        query: "Coding Decoding EJOTY trick RRB NTPC Reasoning",
        topicSlug: "coding-and-decoding"
      },
      {
        name: "Syllogism & Venn Diagram 100% Accuracy Method",
        duration: "Topic Lesson",
        query: "Syllogism Venn Diagram trick RRB NTPC Reasoning",
        topicSlug: "syllogism"
      },
      {
        name: "Blood Relations & Seating Arrangement Shortcuts",
        duration: "Topic Lesson",
        query: "Blood Relations and Seating Arrangement RRB NTPC tricks",
        topicSlug: "blood-relations"
      }
    ]
  },
  {
    id: "general-awareness",
    title: "General Awareness & Science Videos",
    subtitle: "Polity articles, History timeline, Railway GK, Physics/Chemistry/Biology tricks",
    accent: "emerald",
    topics: [
      {
        name: "General Science: Vitamins, Alloys, SI Units & Biology",
        duration: "Topic Lesson",
        query: "RRB NTPC General Science marathon important questions Hindi",
        topicSlug: "general-science"
      },
      {
        name: "Indian Polity: Important Articles & Constitution",
        duration: "Topic Lesson",
        query: "Indian Polity important articles RRB NTPC GK",
        topicSlug: "indian-polity"
      },
      {
        name: "Indian History & Freedom Movement (1857–1947)",
        duration: "Topic Lesson",
        query: "Modern Indian History important questions RRB NTPC",
        topicSlug: "indian-history"
      },
      {
        name: "Indian Geography, Lakes, National Parks & Railway GK",
        duration: "Topic Lesson",
        query: "RRB NTPC Static GK Railway zones lakes national parks",
        topicSlug: "geography"
      }
    ]
  }
];
