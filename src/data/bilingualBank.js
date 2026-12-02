/**
 * Clean English & Hindi translations for all 75 starter questions (s1q1..s3q30).
 * Keeps legacyQuestions.json completely untouched while powering EN / HI / BI display modes.
 */

export const BILINGUAL_OVERRIDES = {
  s1q1: {
    questionEn: "If 20% of a number is equal to 45, what will be 60% of that number?",
    questionHi: "यदि किसी संख्या का 20% बराबर 45 है, तो उस संख्या का 60% कितना होगा?",
    explanationEn: "Given 20% = 45. Since 60% is 3 times 20%, 60% = 45 × 3 = 135.",
    explanationHi: "20% = 45 दिया है। 60%, 20% का 3 गुना है, इसलिए 60% = 45 × 3 = 135 होगा।"
  },
  s1q2: {
    questionEn: "A train running at 72 km/h crosses a pole in 15 seconds. What is the length of the train?",
    questionHi: "एक ट्रेन 72 किमी/घंटा की चाल से 15 सेकंड में एक खंभे को पार करती है। ट्रेन की लंबाई कितनी है?",
    explanationEn: "Convert speed to m/s: 72 × (5/18) = 20 m/s. Train length = Speed × Time = 20 × 15 = 300 m.",
    explanationHi: "चाल को मी/से में बदलें: 72 × (5/18) = 20 मी/से। ट्रेन की लंबाई = चाल × समय = 20 × 15 = 300 मीटर।"
  },
  s1q3: {
    questionEn: "A alone can complete a work in 12 days and B alone in 15 days. In how many days will both complete it together?",
    questionHi: "A अकेला किसी काम को 12 दिनों में और B अकेला 15 दिनों में पूरा कर सकता है। दोनों मिलकर काम कितने दिन में पूरा करेंगे?",
    optionsHi: ["6 2/3 दिन", "7 दिन", "6 1/3 दिन", "5 2/3 दिन"],
    explanationEn: "Total work (LCM of 12, 15) = 60 units. A = 5/day, B = 4/day. Together = 9 units/day. Time = 60/9 = 20/3 = 6 2/3 days.",
    explanationHi: "कुल कार्य (12, 15 का ल.स.) = 60 इकाई। A = 5/दिन, B = 4/दिन। दोनों मिलकर = 9 इकाई/दिन। समय = 60/9 = 6 2/3 दिन।"
  },
  s1q4: {
    questionEn: "If an article worth ₹800 is sold for ₹920, what is the profit percentage?",
    questionHi: "यदि ₹800 की एक वस्तु को ₹920 में बेचा जाए, तो लाभ प्रतिशत कितना होगा?",
    explanationEn: "Profit = 920 - 800 = ₹120. Profit % = (120 / 800) × 100 = 15%.",
    explanationHi: "लाभ = 920 - 800 = ₹120। लाभ % = (120 / 800) × 100 = 15%।"
  },
  s1q5: {
    questionEn: "The ratio of two numbers is 3 : 5 and their sum is 96. What is the larger number?",
    questionHi: "दो संख्याओं का अनुपात 3 : 5 है और उनका योग 96 है। बड़ी संख्या क्या होगी?",
    explanationEn: "Let the numbers be 3x and 5x. 3x + 5x = 8x = 96 ⇒ x = 12. Larger number = 5 × 12 = 60.",
    explanationHi: "माना संख्याएँ 3x और 5x हैं। 3x + 5x = 8x = 96 ⇒ x = 12। बड़ी संख्या = 5 × 12 = 60।"
  },
  s1q6: {
    questionEn: "Complete the given number series: 5, 11, 19, 29, 41, ?",
    questionHi: "दी गई संख्या श्रृंखला को पूरा करें: 5, 11, 19, 29, 41, ?",
    explanationEn: "Look at the differences: +6, +8, +10, +12. The next difference is +14, so 41 + 14 = 55.",
    explanationHi: "अंतर देखें: +6, +8, +10, +12। अगला अंतर +14 होगा, इसलिए 41 + 14 = 55।"
  },
  s1q7: {
    questionEn: "If in a certain code language TRAIN is written as USBJO, how will BOARD be written?",
    questionHi: "यदि किसी कूट भाषा में TRAIN को USBJO लिखा जाता है, तो BOARD को कैसे लिखा जाएगा?",
    explanationEn: "Each letter shifts by +1 (T→U, R→S, A→B, I→J, N→O). Similarly B→C, O→P, A→B, R→S, D→E gives CPBSE.",
    explanationHi: "हर अक्षर में +1 जोड़ा गया है (T→U, R→S, A→B, I→J, N→O)। इसी तरह B→C, O→P, A→B, R→S, D→E यानी CPBSE बनेगा।"
  },
  s1q8: {
    questionEn: "Choose the correct analogy: Doctor : Hospital :: Teacher : ?",
    questionHi: "सही विकल्प चुनें: डॉक्टर : अस्पताल :: शिक्षक : ?",
    optionsEn: ["Court", "School", "Bank", "Office"],
    optionsHi: ["न्यायालय", "विद्यालय (School)", "बैंक", "कार्यालय"],
    explanationEn: "Just as a Doctor's workplace is a Hospital, a Teacher's workplace is a School.",
    explanationHi: "जैसे डॉक्टर का कार्यस्थल अस्पताल होता है, वैसे ही शिक्षक का कार्यस्थल विद्यालय (School) होता है।"
  },
  s1q9: {
    questionEn: "Rahul walks 10 m South, turns Left and walks 6 m, and turns Left again and walks 10 m. How far and in which direction is he from the starting point?",
    questionHi: "राहुल दक्षिण की ओर 10 मीटर चलता है, फिर बाएँ मुड़कर 6 मीटर चलता है, और फिर बाएँ मुड़कर 10 मीटर चलता है। वह शुरुआती बिंदु से किस दिशा और कितनी दूरी पर है?",
    optionsEn: ["6 m West", "6 m East", "10 m East", "16 m North"],
    optionsHi: ["6 मीटर पश्चिम", "6 मीटर पूर्व", "10 मीटर पूर्व", "16 मीटर उत्तर"],
    explanationEn: "Walking 10 m South then turning Left goes 6 m East, then turning Left (North) returns 10 m. So he is 6 m East of the start.",
    explanationHi: "10 मीटर दक्षिण जाकर बाएँ मुड़ने पर वह 6 मीटर पूर्व जाएगा, फिर बाएँ (उत्तर) मुड़कर 10 मीटर वापस आएगा। इसलिए वह 6 मीटर पूर्व में है।"
  },
  s1q10: {
    questionEn: "A is the brother of B. C is the mother of A. D is the father of C. How is D related to A?",
    questionHi: "A, B का भाई है। C, A की माता है। D, C का पिता है। D, A से किस प्रकार संबंधित है?",
    optionsEn: ["Paternal Grandfather", "Maternal Grandfather", "Uncle", "Brother"],
    optionsHi: ["दादा", "नाना", "चाचा", "भाई"],
    explanationEn: "C is A's mother and D is C's father. Mother's father is Maternal Grandfather.",
    explanationHi: "C, A की माता है और D, C के पिता हैं। माता के पिता 'नाना' होते हैं।"
  },
  s1q11: {
    questionEn: "Between which two stations did Indian Railways' first passenger train run in 1853?",
    questionHi: "भारतीय रेलवे की पहली यात्री ट्रेन 1853 में किन दो स्टेशनों के बीच चली थी?",
    optionsEn: ["Delhi to Agra", "Bombay to Thane", "Howrah to Hooghly", "Madras to Arcot"],
    optionsHi: ["दिल्ली से आगरा", "बॉम्बे से ठाणे", "हावड़ा से हुगली", "मद्रास से आरकोट"],
    explanationEn: "India's first passenger train ran 34 km from Bombay (Bori Bunder) to Thane on 16 April 1853.",
    explanationHi: "भारत की पहली यात्री ट्रेन 16 अप्रैल 1853 को बॉम्बे (बोरी बंदर) से ठाणे के बीच 34 किमी चली थी।"
  },
  s1q12: {
    questionEn: "Which Article of the Indian Constitution deals with the 'Abolition of Untouchability'?",
    questionHi: "भारतीय संविधान का कौन-सा अनुच्छेद 'अस्पृश्यता का अंत' से संबंधित है?",
    optionsEn: ["Article 14", "Article 17", "Article 19", "Article 21"],
    optionsHi: ["अनुच्छेद 14", "अनुच्छेद 17", "अनुच्छेद 19", "अनुच्छेद 21"],
    explanationEn: "Under Fundamental Rights, Article 17 abolishes untouchability and forbids its practice in any form.",
    explanationHi: "संविधान के मौलिक अधिकारों में अनुच्छेद 17 अस्पृश्यता को समाप्त करता है।"
  },
  s1q13: {
    questionEn: "Which is the largest gland in the human body?",
    questionHi: "मानव शरीर की सबसे बड़ी ग्रंथि कौन-सी है?",
    optionsEn: ["Thyroid", "Pancreas", "Liver", "Pituitary"],
    optionsHi: ["थायरॉयड", "अग्न्याशय", "यकृत (Liver)", "पीयूष ग्रंथि"],
    explanationEn: "The Liver is the largest gland in the human body and produces bile juice.",
    explanationHi: "यकृत (Liver) मानव शरीर की सबसे बड़ी ग्रंथि है, जो पित्त (Bile) का निर्माण करती है।"
  },
  s1q14: {
    questionEn: "Where is the longest railway platform in India and the world currently located?",
    questionHi: "भारत और विश्व का सबसे लंबा रेलवे प्लेटफॉर्म वर्तमान में किस स्टेशन पर स्थित है?",
    optionsEn: ["Gorakhpur", "Kharagpur", "Hubballi (Karnataka)", "Kollam"],
    optionsHi: ["गोरखपुर", "खड़गपुर", "हुब्बल्लि (कर्नाटक)", "कोल्लम"],
    explanationEn: "Shree Siddharoodha Swamiji Hubballi Junction in Karnataka has the longest railway platform at 1,507 meters.",
    explanationHi: "कर्नाटक के श्री सिद्धारूढ़ स्वामीजी हुब्बल्लि जंक्शन पर 1,507 मीटर लंबा प्लेटफॉर्म सबसे लंबा है।"
  },
  s1q15: {
    questionEn: "In which year was the 'Non-Cooperation Movement' started by Mahatma Gandhi?",
    questionHi: "महात्मा गांधी जी द्वारा 'असहयोग आंदोलन' किस वर्ष शुरू किया गया था?",
    explanationEn: "The Non-Cooperation Movement started in 1920 under Mahatma Gandhi's leadership and was withdrawn in 1922 after Chauri Chaura.",
    explanationHi: "असहयोग आंदोलन 1920 में शुरू किया गया था और 1922 में चौरी-चौरा घटना के बाद वापस लिया गया।"
  },
  s2q1: {
    questionEn: "Simplify: 48 ÷ 6 × 2 + 18 - 4 = ?",
    questionHi: "सरल करें: 48 ÷ 6 × 2 + 18 - 4 = ?",
    explanationEn: "Using BODMAS: 48 ÷ 6 = 8, then 8 × 2 = 16, then 16 + 18 - 4 = 30.",
    explanationHi: "BODMAS नियम से: पहले 48 ÷ 6 = 8, फिर 8 × 2 = 16, फिर 16 + 18 - 4 = 30।"
  },
  s2q2: {
    questionEn: "The HCF of two numbers is 12 and their LCM is 144. If one number is 36, what is the other number?",
    questionHi: "दो संख्याओं का HCF 12 और LCM 144 है। यदि एक संख्या 36 है, तो दूसरी संख्या क्या होगी?",
    explanationEn: "Formula: First × Second = HCF × LCM ⇒ Second number = (12 × 144) / 36 = 48.",
    explanationHi: "सूत्र: पहली संख्या × दूसरी संख्या = HCF × LCM ⇒ दूसरी संख्या = (12 × 144) / 36 = 48।"
  },
  s2q3: {
    questionEn: "The average of 5 consecutive even numbers is 24. What will be the largest number?",
    questionHi: "5 क्रमागत सम संख्याओं का औसत 24 है। सबसे बड़ी संख्या क्या होगी?",
    explanationEn: "For consecutive even numbers, average is the middle term (24). Numbers are 20, 22, 24, 26, 28. Largest = 28.",
    explanationHi: "लगातार संख्याओं का औसत बीच वाली संख्या (24) होती है। संख्याएँ 20, 22, 24, 26, 28 होंगी। सबसे बड़ी = 28।"
  },
  s2q4: {
    questionEn: "What will be the Simple Interest on ₹5,000 at 8% per annum for 3 years?",
    questionHi: "₹5,000 पर 8% वार्षिक दर से 3 वर्षों का साधारण ब्याज कितना होगा?",
    explanationEn: "SI = (P × R × T) / 100 = (5000 × 8 × 3) / 100 = ₹1,200.",
    explanationHi: "SI = (P × R × T) / 100 = (5000 × 8 × 3) / 100 = ₹1,200।"
  },
  s2q5: {
    questionEn: "What will be the Compound Interest on ₹10,000 at 10% per annum for 2 years?",
    questionHi: "₹10,000 पर 10% वार्षिक दर से 2 वर्षों का चक्रवृद्धि ब्याज कितना होगा?",
    explanationEn: "Amount = 10000 × (110/100)² = ₹12,100. Compound Interest = 12,100 - 10,000 = ₹2,100.",
    explanationHi: "मिश्रधन = 10000 × (110/100)² = 12,100। चक्रवृद्धि ब्याज = 12,100 - 10,000 = ₹2,100।"
  },
  s2q6: {
    questionEn: "The length of a rectangle is 18 cm and breadth is 12 cm. What will be its perimeter?",
    questionHi: "एक आयत की लंबाई 18 सेमी और चौड़ाई 12 सेमी है। इसका परिमाप कितना होगा?",
    explanationEn: "Perimeter of rectangle = 2 × (length + breadth) = 2 × (18 + 12) = 60 cm.",
    explanationHi: "आयत का परिमाप = 2 × (लंबाई + चौड़ाई) = 2 × (18 + 12) = 60 सेमी।"
  },
  s2q7: {
    questionEn: "A and B started a business investing ₹12,000 and ₹18,000 respectively. What is A's share in a year-end profit of ₹7,500?",
    questionHi: "A और B ने क्रमशः ₹12,000 और ₹18,000 लगाकर व्यापार शुरू किया। वर्ष के अंत में ₹7,500 के लाभ में A का हिस्सा कितना होगा?",
    explanationEn: "Investment ratio = 12000 : 18000 = 2 : 3. A's share = (2 / 5) × 7500 = ₹3,000.",
    explanationHi: "निवेश का अनुपात = 12000 : 18000 = 2 : 3। A का हिस्सा = (2 / 5) × 7500 = ₹3,000।"
  },
  s2q8: {
    questionEn: "A pipe fills a tank in 10 hours and another pipe empties the full tank in 15 hours. If both are opened together, in how many hours will the tank fill?",
    questionHi: "एक नल किसी टंकी को 10 घंटे में भरता है और दूसरा भरी टंकी को 15 घंटे में खाली करता है। दोनों साथ खोलने पर टंकी कितने घंटे में भरेगी?",
    optionsEn: ["20 hours", "25 hours", "30 hours", "35 hours"],
    optionsHi: ["20 घंटे", "25 घंटे", "30 घंटे", "35 घंटे"],
    explanationEn: "Net part filled in 1 hr = 1/10 - 1/15 = (3 - 2)/30 = 1/30. Hence full tank fills in 30 hours.",
    explanationHi: "1 घंटे का कुल काम = 1/10 - 1/15 = 1/30। इसलिए पूरी टंकी 30 घंटे में भरेगी।"
  },
  s2q9: {
    questionEn: "The present age ratio of father and son is 5 : 2. If the difference between their ages is 27 years, what is the son's present age?",
    questionHi: "पिता और पुत्र की वर्तमान आयु का अनुपात 5 : 2 है। यदि उनकी आयु का अंतर 27 वर्ष है, तो पुत्र की वर्तमान आयु क्या है?",
    optionsEn: ["15 years", "18 years", "21 years", "24 years"],
    optionsHi: ["15 वर्ष", "18 वर्ष", "21 वर्ष", "24 वर्ष"],
    explanationEn: "Ratio difference = 5x - 2x = 3x = 27 ⇒ x = 9. Son's age = 2 × 9 = 18 years.",
    explanationHi: "अनुपात में अंतर = 5x - 2x = 3x = 27 ⇒ x = 9। पुत्र की आयु = 2 × 9 = 18 वर्ष।"
  },
  s2q10: {
    questionEn: "The base of a right-angled triangle is 6 cm and perpendicular is 8 cm. What is the length of its hypotenuse?",
    questionHi: "एक समकोण त्रिभुज का आधार 6 सेमी और लंब 8 सेमी है, तो कर्ण की लंबाई क्या होगी?",
    explanationEn: "By Pythagoras theorem: Hypotenuse = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.",
    explanationHi: "पाइथागोरस प्रमेय से: कर्ण = √(6² + 8²) = √100 = 10 सेमी।"
  },
  s2q11: {
    questionEn: "Complete the letter series: B, E, H, K, N, ?",
    questionHi: "अक्षर श्रृंखला को पूरा करें: B, E, H, K, N, ?",
    explanationEn: "Each letter increases by +3: B(2), E(5), H(8), K(11), N(14), next 14 + 3 = 17 (Q).",
    explanationHi: "हर अक्षर में +3 जोड़ा गया है: B(2), E(5), H(8), K(11), N(14), अगला 14 + 3 = 17 यानी Q होगा।"
  },
  s2q12: {
    questionEn: "Choose the odd one out from the following:",
    questionHi: "निम्नलिखित में से विषम चुनें:",
    optionsEn: ["Jaipur", "Bhopal", "Lucknow", "Kanpur"],
    optionsHi: ["जयपुर", "भोपाल", "लखनऊ", "कानपुर"],
    explanationEn: "Jaipur, Bhopal, and Lucknow are state capitals, whereas Kanpur is not a capital city.",
    explanationHi: "जयपुर (राजस्थान), भोपाल (म.प्र.) और लखनऊ (उ.प्र.) राजधानियाँ हैं, जबकि कानपुर राजधानी नहीं है।"
  },
  s2q13: {
    questionEn: "If '+' means '×', '×' means '-', and '-' means '+', what is the value of 8 + 4 × 10 - 5?",
    questionHi: "यदि '+' का अर्थ '×', '×' का अर्थ '-', और '-' का अर्थ '+' है, तो 8 + 4 × 10 - 5 का मान क्या होगा?",
    explanationEn: "After replacing symbols: 8 × 4 - 10 + 5 = 32 - 10 + 5 = 27.",
    explanationHi: "चिह्न बदलने पर: 8 × 4 - 10 + 5 = 32 - 10 + 5 = 27।"
  },
  s2q14: {
    questionEn: "Statements: 1. All Books are Pens. 2. Some Pens are Pencils. Conclusions: I. Some Books are Pencils. II. Some Pens are Books.",
    questionHi: "कथन: 1. सभी किताबें पेन हैं। 2. कुछ पेन पेंसिल हैं। निष्कर्ष: I. कुछ किताबें पेंसिल हैं। II. कुछ पेन किताबें हैं।",
    optionsEn: [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    optionsHi: [
      "केवल निष्कर्ष I सही है",
      "केवल निष्कर्ष II सही है",
      "I और II दोनों सही हैं",
      "न तो I और न ही II सही है"
    ],
    explanationEn: "Since all Books are Pens, 'Some Pens are Books' (II) definitely follows. No direct relation is guaranteed between Books and Pencils.",
    explanationHi: "सभी किताबें पेन हैं, इसलिए 'कुछ पेन किताबें हैं' (II) निश्चित रूप से सही है।"
  },
  s2q15: {
    questionEn: "In a row, Mohan is 14th from the left and 17th from the right. How many total students are in the row?",
    questionHi: "एक पंक्ति में मोहन बाएँ से 14वें और दाएँ से 17वें स्थान पर है। पंक्ति में कुल कितने छात्र हैं?",
    explanationEn: "Total students = (Left rank + Right rank) - 1 = 14 + 17 - 1 = 30.",
    explanationHi: "कुल छात्र = (बाएँ से स्थान + दाएँ से स्थान) - 1 = 14 + 17 - 1 = 30।"
  },
  s2q16: {
    questionEn: "If 15 August 2024 was Thursday, which day of the week will 15 August 2025 be?",
    questionHi: "यदि 15 अगस्त 2024 को गुरुवार था, तो 15 अगस्त 2025 को कौन-सा दिन होगा?",
    optionsEn: ["Wednesday", "Friday", "Saturday", "Sunday"],
    optionsHi: ["बुधवार", "शुक्रवार", "शनिवार", "रविवार"],
    explanationEn: "Between 15 Aug 2024 and 15 Aug 2025 there are 365 days (1 odd day). Thursday + 1 = Friday.",
    explanationHi: "15 अगस्त 2024 से 15 अगस्त 2025 के बीच 365 दिन (1 विषम दिन) हैं। गुरुवार + 1 = शुक्रवार।"
  },
  s2q17: {
    questionEn: "Arrange the following words in a meaningful logical order: 1. Seed  2. Fruit  3. Plant  4. Flower",
    questionHi: "निम्न शब्दों को सार्थक क्रम में व्यवस्थित करें: 1. बीज  2. फल  3. पौधा  4. फूल",
    explanationEn: "Natural growth sequence: Seed (1) → Plant (3) → Flower (4) → Fruit (2), i.e., 1, 3, 4, 2.",
    explanationHi: "सही प्राकृतिक क्रम है: बीज (1) → पौधा (3) → फूल (4) → फल (2), यानी 1, 3, 4, 2।"
  },
  s2q18: {
    questionEn: "Find the missing number: [4, 9 → 25], [9, 16 → 49], [16, 25 → ?]",
    questionHi: "लुप्त संख्या ज्ञात करें: [4, 9 → 25], [9, 16 → 49], [16, 25 → ?]",
    explanationEn: "Pattern: (√4 + √9)² = (2 + 3)² = 25; (√9 + √16)² = (3 + 4)² = 49; so (√16 + √25)² = (4 + 5)² = 81.",
    explanationHi: "नियम: (√4 + √9)² = 25; (√9 + √16)² = 49; इसलिए (√16 + √25)² = (4 + 5)² = 81।"
  },
  s2q19: {
    questionEn: "If CLOCK is coded as DMPDL, how will WATCH be written in that code?",
    questionHi: "यदि CLOCK को DMPDL लिखा जाता है, तो WATCH को उसी कूट में कैसे लिखा जाएगा?",
    explanationEn: "Each letter shifts +1: W→X, A→B, T→U, C→D, H→I ⇒ XBUDI.",
    explanationHi: "प्रत्येक अक्षर में +1 किया गया है: W→X, A→B, T→U, C→D, H→I यानी XBUDI।"
  },
  s2q20: {
    questionEn: "Which Venn diagram best represents the relationship among 'India, Delhi, Paris'?",
    questionHi: "'भारत, दिल्ली, पेरिस' के बीच कौन-सा वेन आरेख संबंध सबसे सही है?",
    optionsEn: [
      "Delhi inside India; Paris separate",
      "All three concentric inside each other",
      "All three completely separate",
      "India and Paris in one circle"
    ],
    optionsHi: [
      "दिल्ली भारत के अंदर, पेरिस अलग",
      "तीनों एक दूसरे के अंदर",
      "तीनों पूरी तरह अलग",
      "भारत और पेरिस एक गोले में"
    ],
    explanationEn: "Delhi is the capital city inside India, whereas Paris is in France, so its circle is separate.",
    explanationHi: "दिल्ली भारत के अंदर स्थित है, जबकि पेरिस फ्रांस में है इसलिए वह अलग होगा।"
  },
  s2q21: {
    questionEn: "What is the SI unit of Electric Current?",
    questionHi: "विद्युत धारा की SI इकाई क्या है?",
    explanationEn: "The SI unit of electric current is the Ampere.",
    explanationHi: "विद्युत धारा की SI इकाई एम्पियर (Ampere) होती है।"
  },
  s2q22: {
    questionEn: "What is the chemical name of Baking Soda?",
    questionHi: "खाने के सोडे का रासायनिक नाम क्या है?",
    explanationEn: "Baking Soda is Sodium Bicarbonate (NaHCO₃), while Sodium Carbonate is Washing Soda.",
    explanationHi: "खाने के सोडे का रासायनिक नाम सोडियम बाइकार्बोनेट (NaHCO₃) है।"
  },
  s2q23: {
    questionEn: "Which of the following vitamins is water-soluble?",
    questionHi: "निम्नलिखित में से कौन-सा विटामिन जल में घुलनशील है?",
    explanationEn: "Vitamins B and C are water-soluble, whereas Vitamins A, D, E, and K are fat-soluble.",
    explanationHi: "विटामिन B और C जल में घुलनशील हैं, जबकि A, D, E, K वसा में घुलनशील हैं।"
  },
  s2q24: {
    questionEn: "In which city was the 'Ghadar Party' founded in 1913?",
    questionHi: "1913 में 'गदर पार्टी' की स्थापना किस शहर में हुई थी?",
    explanationEn: "The Ghadar Party was founded in 1913 in San Francisco (USA) by Lala Har Dayal and Sohan Singh Bhakna.",
    explanationHi: "गदर पार्टी की स्थापना 1913 में लाला हरदयाल और सोहन सिंह भकना द्वारा सैन फ्रांसिस्को (USA) में की गई थी।"
  },
  s2q25: {
    questionEn: "Which river in India is known as 'Dakshin Ganga'?",
    questionHi: "भारत में किस नदी को 'दक्षिण गंगा' कहा जाता है?",
    optionsEn: ["Krishna", "Kaveri", "Godavari", "Narmada"],
    optionsHi: ["कृष्णा", "कावेरी", "गोदावरी", "नर्मदा"],
    explanationEn: "Godavari is the longest river of Peninsular India and is called 'Dakshin Ganga' or 'Vridha Ganga'.",
    explanationHi: "गोदावरी प्रायद्वीपीय भारत की सबसे लंबी नदी है, इसलिए इसे 'दक्षिण गंगा' कहा जाता है।"
  },
  s2q26: {
    questionEn: "In which year was the Reserve Bank of India (RBI) established?",
    questionHi: "भारतीय रिज़र्व बैंक (RBI) की स्थापना किस वर्ष हुई थी?",
    explanationEn: "RBI was established on 1 April 1935 under the RBI Act, 1934 and nationalized in 1949.",
    explanationHi: "RBI की स्थापना RBI Act 1934 के तहत 1 अप्रैल 1935 को हुई थी और 1949 में इसका राष्ट्रीयकरण हुआ।"
  },
  s2q27: {
    questionEn: "When was the Constitution of India adopted by the Constituent Assembly?",
    questionHi: "संविधान सभा द्वारा भारतीय संविधान को कब अपनाया गया था?",
    explanationEn: "The Indian Constitution was adopted on 26 November 1949 and came into effect on 26 January 1950.",
    explanationHi: "भारतीय संविधान को 26 नवंबर 1949 को अपनाया गया और यह 26 जनवरी 1950 को लागू हुआ।"
  },
  s2q28: {
    questionEn: "What is the full form of 'RAM' in computers?",
    questionHi: "कंप्यूटर में 'RAM' का पूरा नाम क्या है?",
    explanationEn: "RAM stands for Random Access Memory, which is the volatile primary memory of a computer.",
    explanationHi: "RAM का पूरा नाम Random Access Memory है, जो कंप्यूटर की अस्थायी प्राइमरी मेमोरी है।"
  },
  s2q29: {
    questionEn: "In 1526, the 'First Battle of Panipat' was fought between Babur and which ruler?",
    questionHi: "1526 में 'पानीपत का प्रथम युद्ध' बाबर और किस शासक के बीच लड़ा गया था?",
    optionsEn: ["Hemu", "Ibrahim Lodi", "Rana Sanga", "Sher Shah Suri"],
    optionsHi: ["हेमू", "इब्राहिम लोदी", "राणा सांगा", "शेरशाह सूरी"],
    explanationEn: "The First Battle of Panipat was fought on 21 April 1526 between Babur and Ibrahim Lodi of Delhi Sultanate.",
    explanationHi: "पानीपत का पहला युद्ध 21 अप्रैल 1526 को बाबर और इब्राहिम लोदी के बीच हुआ था, जिसमें बाबर विजयी रहा।"
  },
  s2q30: {
    questionEn: "In which state is Kaziranga National Park (famous for one-horned rhinoceros) located?",
    questionHi: "एक सींग वाले गैंडे के लिए प्रसिद्ध काजीरंगा राष्ट्रीय उद्यान किस राज्य में स्थित है?",
    optionsEn: ["West Bengal", "Assam", "Uttarakhand", "Madhya Pradesh"],
    optionsHi: ["पश्चिम बंगाल", "असम", "उत्तराखंड", "मध्य प्रदेश"],
    explanationEn: "Kaziranga National Park is located in Assam and is a UNESCO World Heritage Site.",
    explanationHi: "काजीरंगा राष्ट्रीय उद्यान असम में स्थित है और UNESCO विश्व धरोहर स्थल है।"
  },
  s3q1: {
    questionEn: "Which of the following numbers is completely divisible by 9?",
    questionHi: "निम्नलिखित में से कौन-सी संख्या 9 से पूर्णतः विभाजित है?",
    explanationEn: "Divisibility by 9: sum of digits must be divisible by 9. For 7326: 7+3+2+6 = 18 (divisible by 9).",
    explanationHi: "9 से विभाज्यता नियम: अंकों का योग 9 से कटना चाहिए। 7326 के अंकों का योग = 7+3+2+6 = 18 है।"
  },
  s3q2: {
    questionEn: "The Marked Price of an article is ₹1,200. After giving a 15% discount, what is its Selling Price?",
    questionHi: "एक वस्तु का अंकित मूल्य ₹1,200 है। 15% छूट देने के बाद उसका विक्रय मूल्य क्या होगा?",
    explanationEn: "Discount = 15% of 1200 = ₹180. Selling Price = 1200 - 180 = ₹1,020.",
    explanationHi: "छूट = 1200 का 15% = ₹180। विक्रय मूल्य = 1200 - 180 = ₹1,020।"
  },
  s3q3: {
    questionEn: "In a 40-litre mixture of milk and water, the ratio is 3 : 1. How much water should be added to make the ratio 2 : 1?",
    questionHi: "40 लीटर दूध और पानी के मिश्रण में अनुपात 3 : 1 है। इसमें कितना पानी और मिलाया जाए कि अनुपात 2 : 1 हो जाए?",
    optionsEn: ["4 litres", "5 litres", "6 litres", "8 litres"],
    optionsHi: ["4 लीटर", "5 लीटर", "6 लीटर", "8 लीटर"],
    explanationEn: "Milk = 30 L, Water = 10 L. Let x L water be added: 30 / (10 + x) = 2 / 1 ⇒ x = 5 litres.",
    explanationHi: "40 लीटर में दूध = 30 L और पानी = 10 L। 30 / (10 + x) = 2 / 1 ⇒ x = 5 लीटर।"
  },
  s3q4: {
    questionEn: "A boat moves at 12 km/h in still water. If stream speed is 3 km/h, how long will it take to travel 45 km downstream?",
    questionHi: "एक नाव शांत जल में 12 किमी/घंटा से चलती है। यदि धारा की चाल 3 किमी/घंटा हो, तो धारा के अनुकूल 45 किमी जाने में कितना समय लगेगा?",
    optionsEn: ["2.5 hours", "3 hours", "4 hours", "5 hours"],
    optionsHi: ["2.5 घंटे", "3 घंटे", "4 घंटे", "5 घंटे"],
    explanationEn: "Downstream speed = 12 + 3 = 15 km/h. Time = Distance / Speed = 45 / 15 = 3 hours.",
    explanationHi: "धारा के अनुकूल चाल = 12 + 3 = 15 किमी/घंटा। समय = 45 / 15 = 3 घंटे।"
  },
  s3q5: {
    questionEn: "15 workers can build a wall in 12 days. In how many days will 10 workers build the same wall?",
    questionHi: "15 मजदूर किसी दीवार को 12 दिनों में बना सकते हैं। उसी दीवार को 10 मजदूर कितने दिनों में बनाएंगे?",
    optionsEn: ["15 days", "16 days", "18 days", "20 days"],
    optionsHi: ["15 दिन", "16 दिन", "18 दिन", "20 दिन"],
    explanationEn: "M₁ × D₁ = M₂ × D₂ ⇒ 15 × 12 = 10 × D₂ ⇒ D₂ = 180 / 10 = 18 days.",
    explanationHi: "M₁ × D₁ = M₂ × D₂ ⇒ 15 × 12 = 10 × D₂ ⇒ D₂ = 18 दिन।"
  },
  s3q6: {
    questionEn: "A student scored 72, 68, 80, 75 and 85 marks in 5 subjects. What is the average score?",
    questionHi: "एक छात्र को 5 विषयों में 72, 68, 80, 75 और 85 अंक मिले। उसका औसत अंक क्या है?",
    explanationEn: "Total = 72 + 68 + 80 + 75 + 85 = 380. Average = 380 / 5 = 76.",
    explanationHi: "कुल अंक = 72 + 68 + 80 + 75 + 85 = 380। औसत = 380 / 5 = 76।"
  },
  s3q7: {
    questionEn: "The side of a cube is 5 cm. What will be its Total Surface Area?",
    questionHi: "एक घन की भुजा 5 सेमी है। इसका कुल पृष्ठीय क्षेत्रफल क्या होगा?",
    explanationEn: "Total Surface Area of a cube = 6a² = 6 × 5² = 6 × 25 = 150 cm².",
    explanationHi: "घन का कुल पृष्ठीय क्षेत्रफल = 6a² = 6 × 5² = 150 सेमी²।"
  },
  s3q8: {
    questionEn: "If x + 1/x = 5, what will be the value of x² + 1/x²?",
    questionHi: "यदि x + 1/x = 5 हो, तो x² + 1/x² का मान क्या होगा?",
    explanationEn: "If x + 1/x = a, then x² + 1/x² = a² - 2 = 5² - 2 = 25 - 2 = 23.",
    explanationHi: "यदि x + 1/x = a, तो x² + 1/x² = a² - 2 = 5² - 2 = 23।"
  },
  s3q9: {
    questionEn: "On increasing a number by 25%, it becomes 250. What was the original number?",
    questionHi: "किसी संख्या में 25% की वृद्धि करने पर वह 250 हो जाती है। मूल संख्या क्या थी?",
    explanationEn: "125% = 250 ⇒ 1% = 2 ⇒ 100% (original number) = 200.",
    explanationHi: "125% = 250 ⇒ 1% = 2 ⇒ 100% (मूल संख्या) = 200।"
  },
  s3q10: {
    questionEn: "What will be the difference between Compound Interest (CI) and Simple Interest (SI) on ₹4,000 at 10% p.a. for 2 years?",
    questionHi: "₹4,000 पर 10% वार्षिक दर से 2 वर्षों के चक्रवृद्धि ब्याज (CI) और साधारण ब्याज (SI) का अंतर कितना होगा?",
    explanationEn: "For 2 years: CI - SI = P × (R / 100)² = 4000 × (10 / 100)² = ₹40.",
    explanationHi: "2 वर्षों के लिए CI - SI = P × (R / 100)² = 4000 × (10 / 100)² = ₹40।"
  },
  s3q11: {
    questionEn: "Complete the number analogy: 7 : 56 :: 9 : ?",
    questionHi: "संख्या सादृश्य पूरा करें: 7 : 56 :: 9 : ?",
    explanationEn: "Rule: n : n × (n + 1). Since 7 × 8 = 56, 9 × 10 = 90.",
    explanationHi: "नियम: n : n × (n + 1)। 7 × 8 = 56, इसलिए 9 × 10 = 90 होगा।"
  },
  s3q12: {
    questionEn: "What will be the next term in the series: 3, 9, 27, 81, ?",
    questionHi: "श्रृंखला में अगला पद क्या होगा: 3, 9, 27, 81, ?",
    explanationEn: "Each term is multiplied by 3: 3×3=9, 9×3=27, 27×3=81, 81×3 = 243.",
    explanationHi: "प्रत्येक पद पिछले पद का 3 गुना है: 81 × 3 = 243।"
  },
  s3q13: {
    questionEn: "If DELHI is written as 4-5-12-8-9, how will PATNA be written?",
    questionHi: "यदि DELHI को 4-5-12-8-9 लिखा जाता है, तो PATNA को कैसे लिखा जाएगा?",
    explanationEn: "Alphabetical position: P=16, A=1, T=20, N=14, A=1 ⇒ PATNA = 16-1-20-14-1.",
    explanationHi: "अंग्रेजी वर्णमाला में स्थान: P=16, A=1, T=20, N=14, A=1 ⇒ 16-1-20-14-1।"
  },
  s3q14: {
    questionEn: "Amit walks 8 km East, then turns Right and walks 6 km. What is his shortest distance from the starting point?",
    questionHi: "अमित पूर्व की ओर 8 किमी चलता है, फिर दाएँ मुड़कर 6 किमी चलता है। वह शुरुआती बिंदु से सीधी दूरी पर कितनी दूर है?",
    explanationEn: "Shortest distance (Pythagoras) = √(8² + 6²) = √(64 + 36) = √100 = 10 km.",
    explanationHi: "सीधी दूरी = √(8² + 6²) = √100 = 10 किमी।"
  },
  s3q15: {
    questionEn: "Five friends P, Q, R, S, T are sitting in a row facing North. R is exactly in the middle. P and Q are not at the ends. T is at the right end. If Q is immediately left of R, who sits at the left end?",
    questionHi: "पाँच मित्र P, Q, R, S, T उत्तर की ओर मुँह करके एक पंक्ति में बैठे हैं। R ठीक बीच में है। P और Q किनारों पर नहीं हैं। T दाएँ छोर पर है। यदि Q, R के तुरंत बाएँ है, तो बाएँ छोर पर कौन बैठा है?",
    explanationEn: "Order is S, Q, R, P, T. T is at right end, R middle, Q left of R, P at 4th. Thus S sits at the left end.",
    explanationHi: "क्रम: S, Q, R, P, T। अतः बाएँ छोर पर S बैठा है।"
  },
  s3q16: {
    questionEn: "Choose the odd number-pair from the following:",
    questionHi: "निम्नलिखित में से विषम संख्या-युग्म चुनें:",
    explanationEn: "In the first three options the second number is the square of the first, whereas 7² = 49 (not 48).",
    explanationHi: "पहले तीन विकल्पों में दूसरी संख्या पहली का वर्ग है, लेकिन 7² = 49 होता है (48 नहीं)।"
  },
  s3q17: {
    questionEn: "If 'P' means '÷', 'Q' means '+', and 'R' means '-', what is the value of 36 P 6 Q 10 R 4?",
    questionHi: "यदि 'P' का अर्थ '÷', 'Q' का अर्थ '+', और 'R' का अर्थ '-' है, तो 36 P 6 Q 10 R 4 का मान क्या होगा?",
    explanationEn: "Substituting symbols: 36 ÷ 6 + 10 - 4 = 6 + 10 - 4 = 12.",
    explanationHi: "चिह्न रखने पर: 36 ÷ 6 + 10 - 4 = 6 + 10 - 4 = 12।"
  },
  s3q18: {
    questionEn: "Pointing to a photograph, Raj said, 'She is the daughter of my father's only brother.' How is the girl in the photograph related to Raj?",
    questionHi: "एक तस्वीर की ओर इशारा करते हुए राज ने कहा, 'वह मेरे पिता के इकलौते भाई की पुत्री है।' तस्वीर वाली लड़की राज की क्या लगती है?",
    optionsEn: ["Sister", "Cousin", "Aunt", "Niece"],
    optionsHi: ["बहन", "चचेरी बहन", "बुआ", "भतीजी"],
    explanationEn: "Raj's father's only brother = Raj's paternal uncle. Uncle's daughter = Raj's cousin.",
    explanationHi: "राज के पिता के इकलौते भाई = राज के चाचा। चाचा की पुत्री = राज की चचेरी बहन।"
  },
  s3q19: {
    questionEn: "Which of the following words CANNOT be formed using the letters of the word 'EDUCATION'?",
    questionHi: "'EDUCATION' शब्द के अक्षरों का प्रयोग करके इनमें से कौन-सा शब्द नहीं बनाया जा सकता?",
    explanationEn: "'EDUCATION' contains the letter 'N' only once, whereas forming 'NATION' requires two 'N's.",
    explanationHi: "'EDUCATION' में 'N' केवल एक बार आया है, जबकि 'NATION' के लिए दो 'N' चाहिए।"
  },
  s3q20: {
    questionEn: "Statements: 1. All Lions are Animals. 2. All Tigers are Animals. Conclusions: I. All Lions are Tigers. II. Some Animals are Lions.",
    questionHi: "कथन: 1. सभी शेर जानवर हैं। 2. सभी बाघ जानवर हैं। निष्कर्ष: I. सभी शेर बाघ हैं। II. कुछ जानवर शेर हैं।",
    optionsEn: [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither follows"
    ],
    optionsHi: [
      "केवल निष्कर्ष I सही है",
      "केवल निष्कर्ष II सही है",
      "दोनों I और II सही हैं",
      "कोई भी सही नहीं है"
    ],
    explanationEn: "Since all Lions are Animals, 'Some Animals are Lions' (II) definitely follows. All Lions being Tigers (I) cannot be deduced.",
    explanationHi: "सभी शेर जानवर हैं, इसलिए 'कुछ जानवर शेर हैं' (II) निश्चित रूप से सही है।"
  },
  s3q21: {
    questionEn: "Where is the headquarters of the Central Railway zone located?",
    questionHi: "मध्य रेलवे ज़ोन का मुख्यालय कहाँ स्थित है?",
    optionsEn: ["New Delhi", "Mumbai (CSMT)", "Kolkata", "Chennai"],
    optionsHi: ["नई दिल्ली", "मुंबई (CSMT)", "कोलकाता", "चेन्नई"],
    explanationEn: "The headquarters of Central Railway is located in Mumbai (Chhatrapati Shivaji Maharaj Terminus - CSMT).",
    explanationHi: "मध्य रेलवे का मुख्यालय मुंबई (छत्रपति शिवाजी महाराज टर्मिनस - CSMT) में स्थित है।"
  },
  s3q22: {
    questionEn: "Where are Red Blood Cells (RBC) mainly produced in the human body?",
    questionHi: "मानव शरीर में लाल रक्त कणिकाओं (RBC) का निर्माण मुख्य रूप से कहाँ होता है?",
    optionsEn: ["Heart", "Kidney", "Bone Marrow", "Spleen"],
    optionsHi: ["हृदय", "गुर्दा (Kidney)", "अस्थि मज्जा (Bone Marrow)", "प्लीहा (Spleen)"],
    explanationEn: "In adult humans, Red Blood Cells (RBCs) are produced in the bone marrow.",
    explanationHi: "वयस्क मानव में लाल रक्त कणिकाओं (RBC) का निर्माण अस्थि मज्जा (Bone Marrow) में होता है।"
  },
  s3q23: {
    questionEn: "Which Article of the Indian Constitution provides for the 'Organisation of Village Panchayats'?",
    questionHi: "भारतीय संविधान के किस अनुच्छेद में 'ग्राम पंचायतों का गठन' दिया गया है?",
    optionsEn: ["Article 32", "Article 40", "Article 44", "Article 51"],
    optionsHi: ["अनुच्छेद 32", "अनुच्छेद 40", "अनुच्छेद 44", "अनुच्छेद 51"],
    explanationEn: "Under Directive Principles of State Policy (DPSP), Article 40 relates to the organisation of Village Panchayats.",
    explanationHi: "संविधान के नीति निर्देशक तत्वों के अंतर्गत अनुच्छेद 40 ग्राम पंचायतों के गठन से संबंधित है।"
  },
  s3q24: {
    questionEn: "Which is the largest brackish water lagoon lake in India?",
    questionHi: "भारत की खारे पानी की सबसे बड़ी लैगून झील कौन-सी है?",
    optionsEn: ["Wular Lake", "Chilika Lake", "Dal Lake", "Sambhar Lake"],
    optionsHi: ["वुलर झील", "चिल्का झील", "डल झील", "सांभर झील"],
    explanationEn: "Chilika Lake in Odisha is the largest brackish water lagoon in India.",
    explanationHi: "ओडिशा में स्थित चिल्का झील भारत की सबसे बड़ी खारे पानी की लैगून झील है।"
  },
  s3q25: {
    questionEn: "During which movement did Mahatma Gandhi give the slogan 'Do or Die'?",
    questionHi: "'करो या मरो' का नारा महात्मा गांधी जी ने किस आंदोलन के दौरान दिया था?",
    optionsEn: ["Non-Cooperation Movement", "Civil Disobedience Movement", "Quit India Movement (1942)", "Swadeshi Movement"],
    optionsHi: ["असहयोग आंदोलन", "सविनय अवज्ञा आंदोलन", "भारत छोड़ो आंदोलन (1942)", "स्वदेशी आंदोलन"],
    explanationEn: "On 8 August 1942 during the Quit India Movement, Gandhiji gave the famous call 'Do or Die'.",
    explanationHi: "8 अगस्त 1942 को 'भारत छोड़ो आंदोलन' के समय गांधी जी ने 'करो या मरो' का नारा दिया था।"
  },
  s3q26: {
    questionEn: "In which year did ISRO launch India's first lunar mission 'Chandrayaan-1'?",
    questionHi: "ISRO ने भारत का पहला चंद्र मिशन 'चंद्रयान-1' किस वर्ष लॉन्च किया था?",
    explanationEn: "Chandrayaan-1 was launched on 22 October 2008 from Sriharikota aboard PSLV-C11.",
    explanationHi: "चंद्रयान-1 को 22 अक्टूबर 2008 को श्रीहरिकोटा से PSLV-C11 द्वारा लॉन्च किया गया था।"
  },
  s3q27: {
    questionEn: "From which date was the Goods and Services Tax (GST) implemented in India?",
    questionHi: "भारत में वस्तु एवं सेवा कर (GST) किस तारीख से लागू हुआ था?",
    explanationEn: "GST (Goods and Services Tax) was implemented across India on 1 July 2017.",
    explanationHi: "भारत में वस्तु एवं सेवा कर (GST) 1 जुलाई 2017 से लागू किया गया था।"
  },
  s3q28: {
    questionEn: "Brass is an alloy of which two metals?",
    questionHi: "पीतल किन दो धातुओं की मिश्रधातु है?",
    optionsEn: ["Copper and Tin", "Copper and Zinc", "Iron and Carbon", "Lead and Tin"],
    optionsHi: ["तांबा और टिन", "तांबा और जस्ता", "लोहा और कार्बन", "सीसा और टिन"],
    explanationEn: "Brass is an alloy of Copper and Zinc, whereas Bronze is made of Copper and Tin.",
    explanationHi: "पीतल तांबा और जस्ता की मिश्रधातु है, जबकि कांसा तांबा और टिन से बनता है।"
  },
  s3q29: {
    questionEn: "On which date is World Environment Day celebrated every year?",
    questionHi: "विश्व पर्यावरण दिवस प्रतिवर्ष किस तारीख को मनाया जाता है?",
    optionsEn: ["22 April", "5 June", "16 September", "11 July"],
    optionsHi: ["22 अप्रैल", "5 जून", "16 सितंबर", "11 जुलाई"],
    explanationEn: "World Environment Day is observed every year on 5 June (22 April is Earth Day).",
    explanationHi: "विश्व पर्यावरण दिवस हर साल 5 जून को मनाया जाता है (22 अप्रैल को पृथ्वी दिवस होता है)।"
  },
  s3q30: {
    questionEn: "Who wrote the famous book 'The Discovery of India'?",
    questionHi: "'द डिस्कवरी ऑफ इंडिया' पुस्तक के लेखक कौन हैं?",
    optionsEn: ["Mahatma Gandhi", "Jawaharlal Nehru", "Subhas Chandra Bose", "Dr. B.R. Ambedkar"],
    optionsHi: ["महात्मा गांधी", "जवाहरलाल नेहरू", "सुभाष चंद्र बोस", "डॉ. बी.आर. अंबेडकर"],
    explanationEn: "'The Discovery of India' was written by Pandit Jawaharlal Nehru during his imprisonment at Ahmednagar Fort (1942–1946).",
    explanationHi: "'द डिस्कवरी ऑफ इंडिया' पुस्तक पंडित जवाहरलाल नेहरू द्वारा अहमदनगर किले में कैद के दौरान लिखी गई थी।"
  }
};
