/* =========================================================
   RRB NTPC CBT-1 Practice Sets Question Bank (75 Questions)
   Set 1: 15 Qs (5 Maths, 5 Reasoning, 5 General Awareness)
   Set 2: 30 Qs (10 Maths, 10 Reasoning, 10 General Awareness)
   Set 3: 30 Qs (10 Maths, 10 Reasoning, 10 General Awareness)
   ========================================================= */

window.RRB_PRACTICE_SETS = {
  1: {
    id: 1,
    title: "Practice Set 1 - Starter Mock Test",
    subtitle: "15 Questions | 15 Minutes | Easy to Moderate",
    durationMinutes: 15,
    description: "Beginners ke liye best starter set: 5 Maths, 5 Reasoning, aur 5 General Awareness questions.",
    questions: [
      // --- Maths (5) ---
      {
        id: "s1q1",
        subject: "Maths",
        question: "यदि किसी संख्या का 20% बराबर 45 है, तो उस संख्या का 60% कितना होगा? (If 20% of a number is 45, what is 60% of that number?)",
        options: ["120", "135", "150", "180"],
        answer: 1,
        explanation: "20% = 45 दिया है। 60%, 20% का 3 गुना है, इसलिए 60% = 45 × 3 = 135 होगा।"
      },
      {
        id: "s1q2",
        subject: "Maths",
        question: "एक ट्रेन 72 km/h की speed से 15 seconds में एक खंभे (pole) को पार करती है। ट्रेन की लंबाई (length) कितनी है?",
        options: ["250 m", "280 m", "300 m", "360 m"],
        answer: 2,
        explanation: "Speed को m/s में बदलें: 72 × (5/18) = 20 m/s। ट्रेन की लंबाई = Speed × Time = 20 × 15 = 300 m।"
      },
      {
        id: "s1q3",
        subject: "Maths",
        question: "A अकेला किसी काम को 12 दिनों में और B अकेला 15 दिनों में पूरा कर सकता है। दोनों मिलकर काम कितने दिन में पूरा करेंगे?",
        options: ["6 2/3 days", "7 days", "6 1/3 days", "5 2/3 days"],
        answer: 0,
        explanation: "Total work (LCM of 12, 15) = 60 units। A = 5/day, B = 4/day। दोनों मिलकर 1 दिन में 9 units करेंगे। समय = 60/9 = 20/3 = 6 2/3 days।"
      },
      {
        id: "s1q4",
        subject: "Maths",
        question: "यदि ₹800 की एक वस्तु को ₹920 में बेचा जाए, तो लाभ प्रतिशत (Profit %) कितना होगा?",
        options: ["12%", "14%", "15%", "18%"],
        answer: 2,
        explanation: "Profit = 920 - 800 = ₹120। Profit % = (120 / 800) × 100 = 15%।"
      },
      {
        id: "s1q5",
        subject: "Maths",
        question: "दो संख्याओं का अनुपात (Ratio) 3 : 5 है और उनका योग (Sum) 96 है। बड़ी संख्या क्या होगी?",
        options: ["36", "48", "60", "72"],
        answer: 2,
        explanation: "माना संख्याएँ 3x और 5x हैं। 3x + 5x = 8x = 96 ⇒ x = 12। बड़ी संख्या = 5 × 12 = 60।"
      },
      // --- Reasoning (5) ---
      {
        id: "s1q6",
        subject: "Reasoning",
        question: "दी गई श्रृंखला (Number Series) को पूरा करें: 5, 11, 19, 29, 41, ?",
        options: ["53", "55", "57", "59"],
        answer: 1,
        explanation: "अंतर (Difference) देखें: +6, +8, +10, +12। अगला अंतर +14 होगा, इसलिए 41 + 14 = 55।"
      },
      {
        id: "s1q7",
        subject: "Reasoning",
        question: "यदि किसी code भाषा में TRAIN को USBJO लिखा जाता है, तो BOARD को कैसे लिखा जाएगा?",
        options: ["CPBSE", "CPASE", "DPBSE", "CQBSF"],
        answer: 0,
        explanation: "हर अक्षर में +1 जोड़ा गया है (T→U, R→S, A→B, I→J, N→O)। इसी तरह B→C, O→P, A→B, R→S, D→E यानी CPBSE बनेगा।"
      },
      {
        id: "s1q8",
        subject: "Reasoning",
        question: "सही विकल्प (Analogy) चुनें: Doctor : Hospital :: Teacher : ?",
        options: ["Court", "School", "Bank", "Office"],
        answer: 1,
        explanation: "जैसे Doctor का कार्यस्थल Hospital होता है, वैसे ही Teacher का कार्यस्थल School होता है।"
      },
      {
        id: "s1q9",
        subject: "Reasoning",
        question: "राहुल दक्षिण (South) की ओर 10 m चलता है, फिर बाएँ (Left) मुड़कर 6 m चलता है, और फिर बाएँ मुड़कर 10 m चलता है। वह शुरुआती बिंदु से किस दिशा और कितनी दूरी पर है?",
        options: ["6 m West", "6 m East", "10 m East", "16 m North"],
        answer: 1,
        explanation: "10 m South जाकर Left मुड़ने पर वह East की ओर 6 m जाएगा, फिर Left (North) मुड़कर 10 m वापस आएगा। इसलिए वह शुरुआती बिंदु से 6 m East (पूर्व) में है।"
      },
      {
        id: "s1q10",
        subject: "Reasoning",
        question: "A, B का भाई है। C, A की माता है। D, C का पिता है। D, A से किस प्रकार संबंधित है?",
        options: ["दादा (Paternal Grandfather)", "नाना (Maternal Grandfather)", "चाचा (Uncle)", "भाई (Brother)"],
        answer: 1,
        explanation: "C, A की माता है और D, C के पिता हैं। माता के पिता 'नाना' (Maternal Grandfather) होते हैं।"
      },
      // --- General Awareness (5) ---
      {
        id: "s1q11",
        subject: "General Awareness",
        question: "भारतीय रेलवे (Indian Railways) की पहली यात्री ट्रेन 1853 में किन दो स्टेशनों के बीच चली थी?",
        options: ["Delhi to Agra", "Bombay to Thane", "Howrah to Hooghly", "Madras to Arcot"],
        answer: 1,
        explanation: "भारत की पहली passenger train 16 April 1853 को Bombay (बोरी बंदर) से Thane के बीच 34 km चली थी।"
      },
      {
        id: "s1q12",
        subject: "General Awareness",
        question: "भारतीय संविधान का कौन-सा अनुच्छेद (Article) 'अस्पृश्यता का अंत' (Abolition of Untouchability) से संबंधित है?",
        options: ["Article 14", "Article 17", "Article 19", "Article 21"],
        answer: 1,
        explanation: "संविधान के मौलिक अधिकारों (Fundamental Rights) में Article 17 अस्पृश्यता (Untouchability) को समाप्त करता है।"
      },
      {
        id: "s1q13",
        subject: "General Awareness",
        question: "मानव शरीर की सबसे बड़ी ग्रंथि (Largest gland in human body) कौन-सी है?",
        options: ["Thyroid", "Pancreas", "Liver (यकृत)", "Pituitary"],
        answer: 2,
        explanation: "Liver (यकृत) मानव शरीर की सबसे बड़ी ग्रंथि है, जो पित्त (Bile) का निर्माण करती है।"
      },
      {
        id: "s1q14",
        subject: "General Awareness",
        question: "भारत और विश्व का सबसे लंबा रेलवे प्लेटफॉर्म वर्तमान में किस स्टेशन पर स्थित है?",
        options: ["Gorakhpur", "Kharagpur", "Hubballi (Karnataka)", "Kollam"],
        answer: 2,
        explanation: "कर्नाटक के श्री सिद्धारूढ़ स्वामीजी हुब्बल्लि जंक्शन (Hubballi) पर 1,507 मीटर लंबा प्लेटफॉर्म सबसे लंबा रेलवे प्लेटफॉर्म है।"
      },
      {
        id: "s1q15",
        subject: "General Awareness",
        question: "महात्मा गांधी जी द्वारा 'असहयोग आंदोलन' (Non-Cooperation Movement) किस वर्ष शुरू किया गया था?",
        options: ["1917", "1920", "1930", "1942"],
        answer: 1,
        explanation: "असहयोग आंदोलन महात्मा गांधी जी के नेतृत्व में 1920 में शुरू किया गया था और 1922 में चौरी-चौरा घटना के बाद वापस लिया गया।"
      }
    ]
  },

  2: {
    id: 2,
    title: "Practice Set 2 - Standard CBT-1 Mock",
    subtitle: "30 Questions | 30 Minutes | Moderate Level",
    durationMinutes: 30,
    description: "Full topic coverage: 10 Maths, 10 Reasoning, aur 10 General Awareness exam-level questions.",
    questions: [
      // --- Maths (10) ---
      {
        id: "s2q1",
        subject: "Maths",
        question: "सरल करें (Simplify): 48 ÷ 6 × 2 + 18 - 4 = ?",
        options: ["24", "30", "32", "18"],
        answer: 1,
        explanation: "BODMAS नियम से: पहले भाग 48 ÷ 6 = 8, फिर गुणा 8 × 2 = 16, फिर 16 + 18 - 4 = 30।"
      },
      {
        id: "s2q2",
        subject: "Maths",
        question: "दो संख्याओं का HCF 12 और LCM 144 है। यदि एक संख्या 36 है, तो दूसरी संख्या क्या होगी?",
        options: ["36", "48", "60", "72"],
        answer: 1,
        explanation: "सूत्र: पहली संख्या × दूसरी संख्या = HCF × LCM ⇒ दूसरी संख्या = (12 × 144) / 36 = 48।"
      },
      {
        id: "s2q3",
        subject: "Maths",
        question: "5 क्रमागत सम संख्याओं (consecutive even numbers) का औसत (Average) 24 है। सबसे बड़ी संख्या क्या होगी?",
        options: ["26", "28", "30", "32"],
        answer: 1,
        explanation: "लगातार संख्याओं का औसत बीच वाली संख्या होती है, इसलिए बीच की संख्या 24 है। संख्याएँ 20, 22, 24, 26, 28 होंगी। सबसे बड़ी = 28।"
      },
      {
        id: "s2q4",
        subject: "Maths",
        question: "₹5,000 पर 8% वार्षिक दर से 3 वर्षों का साधारण ब्याज (Simple Interest) कितना होगा?",
        options: ["₹1,000", "₹1,150", "₹1,200", "₹1,500"],
        answer: 2,
        explanation: "SI = (P × R × T) / 100 = (5000 × 8 × 3) / 100 = ₹1,200।"
      },
      {
        id: "s2q5",
        subject: "Maths",
        question: "₹10,000 पर 10% वार्षिक दर से 2 वर्षों का चक्रवृद्धि ब्याज (Compound Interest) कितना होगा?",
        options: ["₹2,000", "₹2,100", "₹2,200", "₹2,400"],
        answer: 1,
        explanation: "मिश्रधन = 10000 × (110/100)² = 12,100। चक्रवृद्धि ब्याज = 12,100 - 10,000 = ₹2,100।"
      },
      {
        id: "s2q6",
        subject: "Maths",
        question: "एक आयत (Rectangle) की लंबाई 18 cm और चौड़ाई 12 cm है। इसका परिमाप (Perimeter) कितना होगा?",
        options: ["30 cm", "54 cm", "60 cm", "216 cm"],
        answer: 2,
        explanation: "आयत का परिमाप = 2 × (लंबाई + चौड़ाई) = 2 × (18 + 12) = 2 × 30 = 60 cm।"
      },
      {
        id: "s2q7",
        subject: "Maths",
        question: "A और B ने क्रमशः ₹12,000 और ₹18,000 लगाकर एक व्यापार शुरू किया। वर्ष के अंत में ₹7,500 के कुल लाभ में A का हिस्सा कितना होगा?",
        options: ["₹2,500", "₹3,000", "₹4,000", "₹4,500"],
        answer: 1,
        explanation: "निवेश का अनुपात = 12000 : 18000 = 2 : 3। A का हिस्सा = (2 / 5) × 7500 = ₹3,000।"
      },
      {
        id: "s2q8",
        subject: "Maths",
        question: "एक नल किसी टंकी को 10 घंटे में भरता है और दूसरा नल भरी टंकी को 15 घंटे में खाली करता है। दोनों को एक साथ खोलने पर टंकी कितने घंटे में भरेगी?",
        options: ["20 hours", "25 hours", "30 hours", "35 hours"],
        answer: 2,
        explanation: "1 घंटे का कुल काम = 1/10 - 1/15 = (3 - 2)/30 = 1/30। इसलिए पूरी टंकी 30 घंटे में भरेगी।"
      },
      {
        id: "s2q9",
        subject: "Maths",
        question: "पिता और पुत्र की वर्तमान आयु का अनुपात 5 : 2 है। यदि उनकी आयु का अंतर 27 वर्ष है, तो पुत्र की वर्तमान आयु क्या है?",
        options: ["15 years", "18 years", "21 years", "24 years"],
        answer: 1,
        explanation: "अनुपात में अंतर = 5x - 2x = 3x = 27 ⇒ x = 9। पुत्र की आयु = 2 × 9 = 18 वर्ष।"
      },
      {
        id: "s2q10",
        subject: "Maths",
        question: "एक समकोण त्रिभुज (Right-angled triangle) का आधार 6 cm और लंब 8 cm है, तो कर्ण (Hypotenuse) की लंबाई क्या होगी?",
        options: ["9 cm", "10 cm", "12 cm", "14 cm"],
        answer: 1,
        explanation: "पाइथागोरस प्रमेय से: कर्ण = √(6² + 8²) = √(36 + 64) = √100 = 10 cm।"
      },
      // --- Reasoning (10) ---
      {
        id: "s2q11",
        subject: "Reasoning",
        question: "अक्षर श्रृंखला (Letter Series) को पूरा करें: B, E, H, K, N, ?",
        options: ["P", "Q", "R", "S"],
        answer: 1,
        explanation: "हर अक्षर में +3 जोड़ा गया है: B(2), E(5), H(8), K(11), N(14), अगला 14 + 3 = 17 यानी Q होगा।"
      },
      {
        id: "s2q12",
        subject: "Reasoning",
        question: "निम्नलिखित में से विषम (Odd one out) चुनें:",
        options: ["Jaipur", "Bhopal", "Lucknow", "Kanpur"],
        answer: 3,
        explanation: "Jaipur (राजस्थान), Bhopal (मध्य प्रदेश) और Lucknow (उत्तर प्रदेश) राज्यों की राजधानियाँ हैं, जबकि Kanpur राजधानी नहीं है।"
      },
      {
        id: "s2q13",
        subject: "Reasoning",
        question: "यदि '+' का अर्थ '×', '×' का अर्थ '-', और '-' का अर्थ '+' है, तो 8 + 4 × 10 - 5 का मान क्या होगा?",
        options: ["22", "27", "30", "37"],
        answer: 1,
        explanation: "चिह्न बदलने पर: 8 × 4 - 10 + 5 = 32 - 10 + 5 = 27।"
      },
      {
        id: "s2q14",
        subject: "Reasoning",
        question: "कथन: 1. सभी किताबें (Books) पेन हैं। 2. कुछ पेन पेंसिल हैं। निष्कर्ष: I. कुछ किताबें पेंसिल हैं। II. कुछ पेन किताबें हैं।",
        options: ["केवल निष्कर्ष I सही है", "केवल निष्कर्ष II सही है", "I और II दोनों सही हैं", "न तो I और न ही II सही है"],
        answer: 1,
        explanation: "सभी किताबें पेन हैं, इसलिए 'कुछ पेन किताबें हैं' (II) निश्चित रूप से सही है। किताबें और पेंसिल में कोई सीधा संबंध तय नहीं है, इसलिए केवल II सही है।"
      },
      {
        id: "s2q15",
        subject: "Reasoning",
        question: "एक पंक्ति में मोहन बाएँ से 14वें और दाएँ से 17वें स्थान पर है। पंक्ति में कुल कितने छात्र हैं?",
        options: ["29", "30", "31", "32"],
        answer: 1,
        explanation: "कुल छात्र = (बाएँ से स्थान + दाएँ से स्थान) - 1 = 14 + 17 - 1 = 30।"
      },
      {
        id: "s2q16",
        subject: "Reasoning",
        question: "यदि 15 August 2024 को गुरुवार (Thursday) था, तो 15 August 2025 को कौन-सा दिन होगा?",
        options: ["Wednesday", "Friday", "Saturday", "Sunday"],
        answer: 1,
        explanation: "15 August 2024 से 15 August 2025 के बीच 365 दिन (सामान्य वर्ष) हैं, जिसमें 1 विषम दिन (odd day) होता है। Thursday + 1 = Friday।"
      },
      {
        id: "s2q17",
        subject: "Reasoning",
        question: "निम्न शब्दों को सार्थक क्रम (Logical order) में व्यवस्थित करें: 1. Seed (बीज)  2. Fruit (फल)  3. Plant (पौधा)  4. Flower (फूल)",
        options: ["1, 3, 4, 2", "1, 4, 3, 2", "3, 1, 4, 2", "1, 3, 2, 4"],
        answer: 0,
        explanation: "सही प्राकृतिक क्रम है: बीज (1) → पौधा (3) → फूल (4) → फल (2), यानी 1, 3, 4, 2।"
      },
      {
        id: "s2q18",
        subject: "Reasoning",
        question: "लुप्त संख्या (Missing Number) ज्ञात करें: [4, 9 → 25], [9, 16 → 49], [16, 25 → ?]",
        options: ["64", "81", "100", "49"],
        answer: 1,
        explanation: "नियम: (√4 + √9)² = (2 + 3)² = 25; (√9 + √16)² = (3 + 4)² = 49; इसलिए (√16 + √25)² = (4 + 5)² = 81।"
      },
      {
        id: "s2q19",
        subject: "Reasoning",
        question: "यदि CLOCK को DMPDL लिखा जाता है, तो WATCH को उसी code में कैसे लिखा जाएगा?",
        options: ["XBUDI", "XBUCI", "YBUDI", "XAVDI"],
        answer: 0,
        explanation: "प्रत्येक अक्षर में +1 किया गया है: W→X, A→B, T→U, C→D, H→I, यानी XBUDI।"
      },
      {
        id: "s2q20",
        subject: "Reasoning",
        question: "'भारत, दिल्ली, पेरिस' के बीच कौन-सा वेन आरेख (Venn Diagram) संबंध सबसे सही है?",
        options: [
          "दिल्ली भारत के अंदर, पेरिस अलग",
          "तीनों एक दूसरे के अंदर",
          "तीनों पूरी तरह अलग",
          "भारत और पेरिस एक गोले में"
        ],
        answer: 0,
        explanation: "दिल्ली भारत की राजधानी है (भारत के अंदर), जबकि पेरिस फ्रांस में है इसलिए वह अलग होगा।"
      },
      // --- General Awareness (10) ---
      {
        id: "s2q21",
        subject: "General Awareness",
        question: "विद्युत धारा (Electric Current) की SI इकाई (Unit) क्या है?",
        options: ["Volt", "Watt", "Ampere", "Ohm"],
        answer: 2,
        explanation: "विद्युत धारा (Electric Current) की SI इकाई Ampere (एम्पियर) होती है।"
      },
      {
        id: "s2q22",
        subject: "General Awareness",
        question: "खाने के सोडे (Baking Soda) का रासायनिक नाम (Chemical Name) क्या है?",
        options: ["Sodium Carbonate", "Sodium Bicarbonate", "Sodium Chloride", "Calcium Carbonate"],
        answer: 1,
        explanation: "Baking Soda का रासायनिक नाम Sodium Bicarbonate (NaHCO₃) है। Sodium Carbonate को Washing Soda कहते हैं।"
      },
      {
        id: "s2q23",
        subject: "General Awareness",
        question: "निम्नलिखित में से कौन-सा विटामिन जल में घुलनशील (Water-soluble vitamin) है?",
        options: ["Vitamin A", "Vitamin D", "Vitamin C", "Vitamin K"],
        answer: 2,
        explanation: "Vitamin B और Vitamin C जल में घुलनशील (water-soluble) हैं, जबकि A, D, E, K वसा (fat) में घुलनशील हैं।"
      },
      {
        id: "s2q24",
        subject: "General Awareness",
        question: "1913 में 'गदर पार्टी' (Ghadar Party) की स्थापना किस शहर में हुई थी?",
        options: ["London", "San Francisco", "Berlin", "Tokyo"],
        answer: 1,
        explanation: "गदर पार्टी की स्थापना 1913 में लाला हरदयाल और सोहन सिंह भकना द्वारा San Francisco (USA) में की गई थी।"
      },
      {
        id: "s2q25",
        subject: "General Awareness",
        question: "भारत में किस नदी को 'दक्षिण गंगा' (Dakshin Ganga) कहा जाता है?",
        options: ["Krishna", "Kaveri", "Godavari", "Narmada"],
        answer: 2,
        explanation: "गोदावरी प्रायद्वीपीय भारत की सबसे लंबी नदी है, इसलिए इसे 'दक्षिण गंगा' या 'वृद्ध गंगा' कहा जाता है।"
      },
      {
        id: "s2q26",
        subject: "General Awareness",
        question: "भारतीय रिज़र्व बैंक (RBI) की स्थापना किस वर्ष हुई थी?",
        options: ["1935", "1947", "1949", "1955"],
        answer: 0,
        explanation: "RBI की स्थापना RBI Act 1934 के तहत 1 April 1935 को हुई थी और 1949 में इसका राष्ट्रीयकरण हुआ।"
      },
      {
        id: "s2q27",
        subject: "General Awareness",
        question: "संविधान सभा द्वारा भारतीय संविधान को कब अपनाया (Adopt) गया था?",
        options: ["15 August 1947", "26 November 1949", "26 January 1950", "9 December 1946"],
        answer: 1,
        explanation: "भारतीय संविधान को 26 November 1949 को अपनाया गया और यह 26 January 1950 को लागू हुआ।"
      },
      {
        id: "s2q28",
        subject: "General Awareness",
        question: "कंप्यूटर में 'RAM' का पूरा नाम (Full form) क्या है?",
        options: ["Read Access Memory", "Random Access Memory", "Rapid Action Memory", "Run All Memory"],
        answer: 1,
        explanation: "RAM का पूरा नाम Random Access Memory है, जो कंप्यूटर की अस्थायी (volatile) प्राइमरी मेमोरी है।"
      },
      {
        id: "s2q29",
        subject: "General Awareness",
        question: "1526 में 'पानीपत का प्रथम युद्ध' बाबर और किस शासक के बीच लड़ा गया था?",
        options: ["Hemu", "Ibrahim Lodi", "Rana Sanga", "Sher Shah Suri"],
        answer: 1,
        explanation: "पानीपत का पहला युद्ध 21 April 1526 को बाबर और दिल्ली सल्तनत के इब्राहिम लोदी के बीच हुआ था, जिसमें बाबर विजयी रहा।"
      },
      {
        id: "s2q30",
        subject: "General Awareness",
        question: "एक सींग वाले गैंडे के लिए प्रसिद्ध काजीरंगा राष्ट्रीय उद्यान (Kaziranga National Park) किस राज्य में स्थित है?",
        options: ["West Bengal", "Assam", "Uttarakhand", "Madhya Pradesh"],
        answer: 1,
        explanation: "काजीरंगा राष्ट्रीय उद्यान असम (Assam) में स्थित है और UNESCO World Heritage Site है।"
      }
    ]
  },

  3: {
    id: 3,
    title: "Practice Set 3 - Speed & Accuracy Mock",
    subtitle: "30 Questions | 30 Minutes | Exam-Level Mix",
    durationMinutes: 30,
    description: "Score booster practice set: Divisibility, CI-SI, Syllogism, Seating, Science, Railway & Static GK.",
    questions: [
      // --- Maths (10) ---
      {
        id: "s3q1",
        subject: "Maths",
        question: "निम्नलिखित में से कौन-सी संख्या 9 से पूर्णतः विभाजित (divisible by 9) है?",
        options: ["4512", "7326", "5413", "8142"],
        answer: 1,
        explanation: "9 से विभाज्यता नियम: अंकों का योग 9 से कटना चाहिए। 7326 के अंकों का योग = 7+3+2+6 = 18, जो 9 से विभाजित है।"
      },
      {
        id: "s3q2",
        subject: "Maths",
        question: "एक वस्तु का अंकित मूल्य (Marked Price) ₹1,200 है। 15% छूट (Discount) देने के बाद उसका विक्रय मूल्य (Selling Price) क्या होगा?",
        options: ["₹980", "₹1,020", "₹1,050", "₹1,080"],
        answer: 1,
        explanation: "छूट = 1200 का 15% = ₹180। विक्रय मूल्य = 1200 - 180 = ₹1,020।"
      },
      {
        id: "s3q3",
        subject: "Maths",
        question: "40 लीटर दूध और पानी के मिश्रण में दूध और पानी का अनुपात 3 : 1 है। इसमें कितना पानी और मिलाया जाए कि अनुपात 2 : 1 हो जाए?",
        options: ["4 litres", "5 litres", "6 litres", "8 litres"],
        answer: 1,
        explanation: "40 लीटर में दूध = 30 L और पानी = 10 L। माना x लीटर पानी मिलाया गया: 30 / (10 + x) = 2 / 1 ⇒ 20 + 2x = 30 ⇒ x = 5 litres।"
      },
      {
        id: "s3q4",
        subject: "Maths",
        question: "एक नाव शांत जल में 12 km/h की चाल से चलती है। यदि धारा की चाल 3 km/h हो, तो धारा के अनुकूल (Downstream) 45 km जाने में कितना समय लगेगा?",
        options: ["2.5 hours", "3 hours", "4 hours", "5 hours"],
        answer: 1,
        explanation: "धारा के अनुकूल चाल = 12 + 3 = 15 km/h। समय = दूरी / चाल = 45 / 15 = 3 hours।"
      },
      {
        id: "s3q5",
        subject: "Maths",
        question: "15 मजदूर किसी दीवार को 12 दिनों में बना सकते हैं। उसी दीवार को 10 मजदूर कितने दिनों में बनाएंगे?",
        options: ["15 days", "16 days", "18 days", "20 days"],
        answer: 2,
        explanation: "M₁ × D₁ = M₂ × D₂ ⇒ 15 × 12 = 10 × D₂ ⇒ D₂ = 180 / 10 = 18 days।"
      },
      {
        id: "s3q6",
        subject: "Maths",
        question: "एक छात्र को 5 विषयों में 72, 68, 80, 75 और 85 अंक मिले। उसका औसत (Average) अंक क्या है?",
        options: ["74", "75", "76", "78"],
        answer: 2,
        explanation: "कुल अंक = 72 + 68 + 80 + 75 + 85 = 380। औसत = 380 / 5 = 76।"
      },
      {
        id: "s3q7",
        subject: "Maths",
        question: "एक घन (Cube) की भुजा 5 cm है। इसका कुल पृष्ठीय क्षेत्रफल (Total Surface Area) क्या होगा?",
        options: ["100 cm²", "125 cm²", "150 cm²", "180 cm²"],
        answer: 2,
        explanation: "घन का कुल पृष्ठीय क्षेत्रफल = 6a² = 6 × 5² = 6 × 25 = 150 cm²।"
      },
      {
        id: "s3q8",
        subject: "Maths",
        question: "यदि x + 1/x = 5 हो, तो x² + 1/x² का मान क्या होगा?",
        options: ["21", "23", "25", "27"],
        answer: 1,
        explanation: "सूत्र: यदि x + 1/x = a, तो x² + 1/x² = a² - 2। इसलिए 5² - 2 = 25 - 2 = 23।"
      },
      {
        id: "s3q9",
        subject: "Maths",
        question: "किसी संख्या में 25% की वृद्धि करने पर वह 250 हो जाती है। मूल संख्या (Original number) क्या थी?",
        options: ["180", "190", "200", "225"],
        answer: 2,
        explanation: "125% = 250 ⇒ 1% = 2 ⇒ 100% (मूल संख्या) = 200।"
      },
      {
        id: "s3q10",
        subject: "Maths",
        question: "₹4,000 पर 10% वार्षिक दर से 2 वर्षों के चक्रवृद्धि ब्याज (CI) और साधारण ब्याज (SI) का अंतर कितना होगा?",
        options: ["₹30", "₹40", "₹50", "₹80"],
        answer: 1,
        explanation: "2 वर्षों के लिए CI - SI = P × (R / 100)² = 4000 × (10 / 100)² = 4000 × (1 / 100) = ₹40।"
      },
      // --- Reasoning (10) ---
      {
        id: "s3q11",
        subject: "Reasoning",
        question: "संख्या सादृश्य (Number Analogy) पूरा करें: 7 : 56 :: 9 : ?",
        options: ["72", "81", "90", "99"],
        answer: 2,
        explanation: "यहाँ नियम है n : n × (n + 1)। 7 × 8 = 56, इसी प्रकार 9 × 10 = 90 होगा।"
      },
      {
        id: "s3q12",
        subject: "Reasoning",
        question: "श्रृंखला (Series) में अगला पद क्या होगा: 3, 9, 27, 81, ?",
        options: ["162", "216", "243", "324"],
        answer: 2,
        explanation: "प्रत्येक पद पिछले पद का 3 गुना है: 3×3=9, 9×3=27, 27×3=81, अगला 81×3 = 243।"
      },
      {
        id: "s3q13",
        subject: "Reasoning",
        question: "यदि DELHI को 4-5-12-8-9 लिखा जाता है, तो PATNA को कैसे लिखा जाएगा?",
        options: ["16-1-20-14-1", "15-1-20-14-1", "16-2-20-13-1", "16-1-19-14-1"],
        answer: 0,
        explanation: "अंग्रेजी वर्णमाला में स्थान (Position): P=16, A=1, T=20, N=14, A=1। इसलिए PATNA = 16-1-20-14-1।"
      },
      {
        id: "s3q14",
        subject: "Reasoning",
        question: "अमित पूर्व (East) की ओर 8 km चलता है, फिर दाएँ (Right) मुड़कर 6 km चलता है। वह शुरुआती बिंदु से सीधी दूरी (Shortest distance) पर कितनी दूर है?",
        options: ["10 km", "12 km", "14 km", "2 km"],
        answer: 0,
        explanation: "सीधी दूरी (पाइथागोरस प्रमेय) = √(8² + 6²) = √(64 + 36) = √100 = 10 km।"
      },
      {
        id: "s3q15",
        subject: "Reasoning",
        question: "पाँच मित्र P, Q, R, S, T उत्तर की ओर मुँह करके एक पंक्ति में बैठे हैं। R ठीक बीच में है। P और Q किनारों पर नहीं हैं। T दाएँ छोर पर है। यदि Q, R के तुरंत बाएँ है, तो बाएँ छोर पर कौन बैठा है?",
        options: ["P", "Q", "S", "T"],
        answer: 2,
        explanation: "क्रम: _ , Q , R , P , T। (T दाएँ छोर पर, R बीच में, Q, R के बाएँ और P चौथे स्थान पर)। बचा हुआ S बाएँ छोर पर होगा: S, Q, R, P, T।"
      },
      {
        id: "s3q16",
        subject: "Reasoning",
        question: "निम्नलिखित में से विषम संख्या-युग्म (Odd pair) चुनें:",
        options: ["4 - 16", "5 - 25", "6 - 36", "7 - 48"],
        answer: 3,
        explanation: "पहले तीन विकल्पों में दूसरी संख्या पहली संख्या का वर्ग (Square) है, लेकिन 7² = 49 होता है (48 नहीं)।"
      },
      {
        id: "s3q17",
        subject: "Reasoning",
        question: "यदि 'P' का अर्थ '÷', 'Q' का अर्थ '+', और 'R' का अर्थ '-' है, तो 36 P 6 Q 10 R 4 का मान क्या होगा?",
        options: ["10", "12", "14", "16"],
        answer: 1,
        explanation: "चिह्न रखने पर: 36 ÷ 6 + 10 - 4 = 6 + 10 - 4 = 12।"
      },
      {
        id: "s3q18",
        subject: "Reasoning",
        question: "एक तस्वीर की ओर इशारा करते हुए राज ने कहा, 'वह मेरे पिता के इकलौते भाई की पुत्री है।' तस्वीर वाली लड़की राज की क्या लगती है?",
        options: ["बहन (Sister)", "चचेरी बहन (Cousin)", "बुआ (Aunt)", "भतीजी (Niece)"],
        answer: 1,
        explanation: "राज के पिता के इकलौते भाई = राज के चाचा। चाचा की पुत्री = राज की चचेरी बहन (Cousin)।"
      },
      {
        id: "s3q19",
        subject: "Reasoning",
        question: "'EDUCATION' शब्द के अक्षरों का प्रयोग करके इनमें से कौन-सा शब्द नहीं बनाया जा सकता?",
        options: ["ACTION", "NATION", "CAUTION", "DATE"],
        answer: 1,
        explanation: "'EDUCATION' में 'N' अक्षर केवल एक बार आया है, जबकि 'NATION' बनाने के लिए दो 'N' की जरूरत है।"
      },
      {
        id: "s3q20",
        subject: "Reasoning",
        question: "कथन: 1. सभी शेर (Lions) जानवर हैं। 2. सभी बाघ (Tigers) जानवर हैं। निष्कर्ष: I. सभी शेर बाघ हैं। II. कुछ जानवर शेर हैं।",
        options: ["केवल निष्कर्ष I सही है", "केवल निष्कर्ष II सही है", "दोनों I और II सही हैं", "कोई भी सही नहीं है"],
        answer: 1,
        explanation: "सभी शेर जानवर हैं, इसलिए कुछ जानवर शेर जरूर होंगे (II सही है)। लेकिन सभी शेर बाघ हैं (I), यह कथन से सिद्ध नहीं होता।"
      },
      // --- General Awareness (10) ---
      {
        id: "s3q21",
        subject: "General Awareness",
        question: "मध्य रेलवे (Central Railway) ज़ोन का मुख्यालय (Headquarters) कहाँ स्थित है?",
        options: ["New Delhi", "Mumbai (CSMT)", "Kolkata", "Chennai"],
        answer: 1,
        explanation: "Central Railway का मुख्यालय मुंबई (छत्रपति शिवाजी महाराज टर्मिनस - CSMT) में स्थित है।"
      },
      {
        id: "s3q22",
        subject: "General Awareness",
        question: "मानव शरीर में लाल रक्त कणिकाओं (RBC) का निर्माण मुख्य रूप से कहाँ होता है?",
        options: ["Heart", "Kidney", "Bone Marrow (अस्थि मज्जा)", "Spleen"],
        answer: 2,
        explanation: "वयस्क मानव में RBC (Red Blood Cells) का निर्माण Bone Marrow (अस्थि मज्जा) में होता है।"
      },
      {
        id: "s3q23",
        subject: "General Awareness",
        question: "भारतीय संविधान के किस अनुच्छेद (Article) में 'ग्राम पंचायतों का गठन' (Organisation of Village Panchayats) दिया गया है?",
        options: ["Article 32", "Article 40", "Article 44", "Article 51"],
        answer: 1,
        explanation: "संविधान के नीति निर्देशक तत्वों (DPSP) के अंतर्गत Article 40 ग्राम पंचायतों के गठन से संबंधित है।"
      },
      {
        id: "s3q24",
        subject: "General Awareness",
        question: "भारत की खारे पानी की सबसे बड़ी लैगून झील (Largest brackish water lagoon) कौन-सी है?",
        options: ["Wular Lake", "Chilika Lake", "Dal Lake", "Sambhar Lake"],
        answer: 1,
        explanation: "ओडिशा में स्थित चिल्का झील (Chilika Lake) भारत की सबसे बड़ी खारे पानी की लैगून झील है।"
      },
      {
        id: "s3q25",
        subject: "General Awareness",
        question: "'करो या मरो' (Do or Die) का नारा महात्मा गांधी जी ने किस आंदोलन के दौरान दिया था?",
        options: ["Non-Cooperation Movement", "Civil Disobedience Movement", "Quit India Movement (1942)", "Swadeshi Movement"],
        answer: 2,
        explanation: "8 August 1942 को 'भारत छोड़ो आंदोलन' (Quit India Movement) के समय गांधी जी ने 'करो या मरो' का नारा दिया था।"
      },
      {
        id: "s3q26",
        subject: "General Awareness",
        question: "ISRO ने भारत का पहला चंद्र मिशन 'चंद्रयान-1' (Chandrayaan-1) किस वर्ष लॉन्च किया था?",
        options: ["2006", "2008", "2011", "2014"],
        answer: 1,
        explanation: "चंद्रयान-1 को 22 October 2008 को श्रीहरिकोटा से PSLV-C11 द्वारा लॉन्च किया गया था।"
      },
      {
        id: "s3q27",
        subject: "General Awareness",
        question: "भारत में वस्तु एवं सेवा कर (GST) किस तारीख से लागू हुआ था?",
        options: ["1 April 2016", "1 July 2017", "1 January 2018", "8 November 2016"],
        answer: 1,
        explanation: "भारत में GST (Goods and Services Tax) 1 July 2017 से लागू किया गया था।"
      },
      {
        id: "s3q28",
        subject: "General Awareness",
        question: "पीतल (Brass) किन दो धातुओं की मिश्रधातु (Alloy) है?",
        options: ["Copper and Tin", "Copper and Zinc", "Iron and Carbon", "Lead and Tin"],
        answer: 1,
        explanation: "पीतल (Brass) तांबा (Copper) और जस्ता (Zinc) से बनता है, जबकि कांसा (Bronze) तांबा और टिन से बनता है।"
      },
      {
        id: "s3q29",
        subject: "General Awareness",
        question: "विश्व पर्यावरण दिवस (World Environment Day) प्रतिवर्ष किस तारीख को मनाया जाता है?",
        options: ["22 April", "5 June", "16 September", "11 July"],
        answer: 1,
        explanation: "विश्व पर्यावरण दिवस हर साल 5 June को मनाया जाता है (22 April को Earth Day होता है)।"
      },
      {
        id: "s3q30",
        subject: "General Awareness",
        question: "'द डिस्कवरी ऑफ इंडिया' (The Discovery of India) पुस्तक के लेखक कौन हैं?",
        options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Rabindranath Tagore", "B. R. Ambedkar"],
        answer: 1,
        explanation: "पंडित जवाहरलाल नेहरू ने यह प्रसिद्ध पुस्तक 1942-46 के दौरान अहमदनगर किले की जेल में लिखी थी।"
      }
    ]
  }
};
