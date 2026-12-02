-- Generated from js/questions.js. Existing source/year verification is absent, so these are not labelled PYQs.
PRAGMA foreign_keys = ON;

INSERT OR IGNORE INTO mock_tests (id, exam_id, slug, title, description, duration_seconds, positive_marks, negative_marks, question_count, selection_mode, status)
    VALUES ('ntpc-practice-set-1', 'rrb-ntpc', 'practice-set-1', 'Practice Set 1 - Starter Mock Test', 'Beginners ke liye best starter set: 5 Maths, 5 Reasoning, aur 5 General Awareness questions.', 900, 1, 0.3333333333333333, 15, 'fixed', 'published');
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q1', 'rrb-ntpc', 'ntpc-maths', 'यदि किसी संख्या का 20% बराबर 45 है, तो उस संख्या का 60% कितना होगा? (If 20% of a number is 45, what is 60% of that number?)', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q1', 0, '120');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q1', 1, '135');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q1', 2, '150');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q1', 3, '180');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q1', 1, '20% = 45 दिया है। 60%, 20% का 3 गुना है, इसलिए 60% = 45 × 3 = 135 होगा।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q1', 0);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q2', 'rrb-ntpc', 'ntpc-maths', 'एक ट्रेन 72 km/h की speed से 15 seconds में एक खंभे (pole) को पार करती है। ट्रेन की लंबाई (length) कितनी है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q2', 0, '250 m');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q2', 1, '280 m');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q2', 2, '300 m');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q2', 3, '360 m');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q2', 2, 'Speed को m/s में बदलें: 72 × (5/18) = 20 m/s। ट्रेन की लंबाई = Speed × Time = 20 × 15 = 300 m।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q2', 1);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q3', 'rrb-ntpc', 'ntpc-maths', 'A अकेला किसी काम को 12 दिनों में और B अकेला 15 दिनों में पूरा कर सकता है। दोनों मिलकर काम कितने दिन में पूरा करेंगे?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q3', 0, '6 2/3 days');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q3', 1, '7 days');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q3', 2, '6 1/3 days');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q3', 3, '5 2/3 days');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q3', 0, 'Total work (LCM of 12, 15) = 60 units। A = 5/day, B = 4/day। दोनों मिलकर 1 दिन में 9 units करेंगे। समय = 60/9 = 20/3 = 6 2/3 days।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q3', 2);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q4', 'rrb-ntpc', 'ntpc-maths', 'यदि ₹800 की एक वस्तु को ₹920 में बेचा जाए, तो लाभ प्रतिशत (Profit %) कितना होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q4', 0, '12%');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q4', 1, '14%');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q4', 2, '15%');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q4', 3, '18%');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q4', 2, 'Profit = 920 - 800 = ₹120। Profit % = (120 / 800) × 100 = 15%।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q4', 3);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q5', 'rrb-ntpc', 'ntpc-maths', 'दो संख्याओं का अनुपात (Ratio) 3 : 5 है और उनका योग (Sum) 96 है। बड़ी संख्या क्या होगी?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q5', 0, '36');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q5', 1, '48');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q5', 2, '60');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q5', 3, '72');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q5', 2, 'माना संख्याएँ 3x और 5x हैं। 3x + 5x = 8x = 96 ⇒ x = 12। बड़ी संख्या = 5 × 12 = 60।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q5', 4);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q6', 'rrb-ntpc', 'ntpc-reasoning', 'दी गई श्रृंखला (Number Series) को पूरा करें: 5, 11, 19, 29, 41, ?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q6', 0, '53');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q6', 1, '55');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q6', 2, '57');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q6', 3, '59');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q6', 1, 'अंतर (Difference) देखें: +6, +8, +10, +12। अगला अंतर +14 होगा, इसलिए 41 + 14 = 55।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q6', 5);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q7', 'rrb-ntpc', 'ntpc-reasoning', 'यदि किसी code भाषा में TRAIN को USBJO लिखा जाता है, तो BOARD को कैसे लिखा जाएगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q7', 0, 'CPBSE');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q7', 1, 'CPASE');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q7', 2, 'DPBSE');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q7', 3, 'CQBSF');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q7', 0, 'हर अक्षर में +1 जोड़ा गया है (T→U, R→S, A→B, I→J, N→O)। इसी तरह B→C, O→P, A→B, R→S, D→E यानी CPBSE बनेगा।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q7', 6);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q8', 'rrb-ntpc', 'ntpc-reasoning', 'सही विकल्प (Analogy) चुनें: Doctor : Hospital :: Teacher : ?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q8', 0, 'Court');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q8', 1, 'School');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q8', 2, 'Bank');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q8', 3, 'Office');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q8', 1, 'जैसे Doctor का कार्यस्थल Hospital होता है, वैसे ही Teacher का कार्यस्थल School होता है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q8', 7);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q9', 'rrb-ntpc', 'ntpc-reasoning', 'राहुल दक्षिण (South) की ओर 10 m चलता है, फिर बाएँ (Left) मुड़कर 6 m चलता है, और फिर बाएँ मुड़कर 10 m चलता है। वह शुरुआती बिंदु से किस दिशा और कितनी दूरी पर है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q9', 0, '6 m West');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q9', 1, '6 m East');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q9', 2, '10 m East');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q9', 3, '16 m North');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q9', 1, '10 m South जाकर Left मुड़ने पर वह East की ओर 6 m जाएगा, फिर Left (North) मुड़कर 10 m वापस आएगा। इसलिए वह शुरुआती बिंदु से 6 m East (पूर्व) में है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q9', 8);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q10', 'rrb-ntpc', 'ntpc-reasoning', 'A, B का भाई है। C, A की माता है। D, C का पिता है। D, A से किस प्रकार संबंधित है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q10', 0, 'दादा (Paternal Grandfather)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q10', 1, 'नाना (Maternal Grandfather)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q10', 2, 'चाचा (Uncle)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q10', 3, 'भाई (Brother)');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q10', 1, 'C, A की माता है और D, C के पिता हैं। माता के पिता ''नाना'' (Maternal Grandfather) होते हैं।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q10', 9);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q11', 'rrb-ntpc', 'ntpc-awareness', 'भारतीय रेलवे (Indian Railways) की पहली यात्री ट्रेन 1853 में किन दो स्टेशनों के बीच चली थी?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q11', 0, 'Delhi to Agra');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q11', 1, 'Bombay to Thane');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q11', 2, 'Howrah to Hooghly');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q11', 3, 'Madras to Arcot');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q11', 1, 'भारत की पहली passenger train 16 April 1853 को Bombay (बोरी बंदर) से Thane के बीच 34 km चली थी।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q11', 10);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q12', 'rrb-ntpc', 'ntpc-awareness', 'भारतीय संविधान का कौन-सा अनुच्छेद (Article) ''अस्पृश्यता का अंत'' (Abolition of Untouchability) से संबंधित है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q12', 0, 'Article 14');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q12', 1, 'Article 17');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q12', 2, 'Article 19');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q12', 3, 'Article 21');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q12', 1, 'संविधान के मौलिक अधिकारों (Fundamental Rights) में Article 17 अस्पृश्यता (Untouchability) को समाप्त करता है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q12', 11);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q13', 'rrb-ntpc', 'ntpc-awareness', 'मानव शरीर की सबसे बड़ी ग्रंथि (Largest gland in human body) कौन-सी है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q13', 0, 'Thyroid');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q13', 1, 'Pancreas');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q13', 2, 'Liver (यकृत)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q13', 3, 'Pituitary');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q13', 2, 'Liver (यकृत) मानव शरीर की सबसे बड़ी ग्रंथि है, जो पित्त (Bile) का निर्माण करती है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q13', 12);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q14', 'rrb-ntpc', 'ntpc-awareness', 'भारत और विश्व का सबसे लंबा रेलवे प्लेटफॉर्म वर्तमान में किस स्टेशन पर स्थित है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q14', 0, 'Gorakhpur');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q14', 1, 'Kharagpur');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q14', 2, 'Hubballi (Karnataka)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q14', 3, 'Kollam');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q14', 2, 'कर्नाटक के श्री सिद्धारूढ़ स्वामीजी हुब्बल्लि जंक्शन (Hubballi) पर 1,507 मीटर लंबा प्लेटफॉर्म सबसे लंबा रेलवे प्लेटफॉर्म है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q14', 13);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s1q15', 'rrb-ntpc', 'ntpc-awareness', 'महात्मा गांधी जी द्वारा ''असहयोग आंदोलन'' (Non-Cooperation Movement) किस वर्ष शुरू किया गया था?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q15', 0, '1917');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q15', 1, '1920');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q15', 2, '1930');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s1q15', 3, '1942');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s1q15', 1, 'असहयोग आंदोलन महात्मा गांधी जी के नेतृत्व में 1920 में शुरू किया गया था और 1922 में चौरी-चौरा घटना के बाद वापस लिया गया।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-1', 's1q15', 14);
INSERT OR IGNORE INTO mock_tests (id, exam_id, slug, title, description, duration_seconds, positive_marks, negative_marks, question_count, selection_mode, status)
    VALUES ('ntpc-practice-set-2', 'rrb-ntpc', 'practice-set-2', 'Practice Set 2 - Standard CBT-1 Mock', 'Full topic coverage: 10 Maths, 10 Reasoning, aur 10 General Awareness exam-level questions.', 1800, 1, 0.3333333333333333, 30, 'fixed', 'published');
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q1', 'rrb-ntpc', 'ntpc-maths', 'सरल करें (Simplify): 48 ÷ 6 × 2 + 18 - 4 = ?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q1', 0, '24');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q1', 1, '30');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q1', 2, '32');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q1', 3, '18');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q1', 1, 'BODMAS नियम से: पहले भाग 48 ÷ 6 = 8, फिर गुणा 8 × 2 = 16, फिर 16 + 18 - 4 = 30।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q1', 0);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q2', 'rrb-ntpc', 'ntpc-maths', 'दो संख्याओं का HCF 12 और LCM 144 है। यदि एक संख्या 36 है, तो दूसरी संख्या क्या होगी?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q2', 0, '36');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q2', 1, '48');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q2', 2, '60');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q2', 3, '72');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q2', 1, 'सूत्र: पहली संख्या × दूसरी संख्या = HCF × LCM ⇒ दूसरी संख्या = (12 × 144) / 36 = 48।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q2', 1);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q3', 'rrb-ntpc', 'ntpc-maths', '5 क्रमागत सम संख्याओं (consecutive even numbers) का औसत (Average) 24 है। सबसे बड़ी संख्या क्या होगी?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q3', 0, '26');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q3', 1, '28');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q3', 2, '30');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q3', 3, '32');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q3', 1, 'लगातार संख्याओं का औसत बीच वाली संख्या होती है, इसलिए बीच की संख्या 24 है। संख्याएँ 20, 22, 24, 26, 28 होंगी। सबसे बड़ी = 28।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q3', 2);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q4', 'rrb-ntpc', 'ntpc-maths', '₹5,000 पर 8% वार्षिक दर से 3 वर्षों का साधारण ब्याज (Simple Interest) कितना होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q4', 0, '₹1,000');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q4', 1, '₹1,150');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q4', 2, '₹1,200');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q4', 3, '₹1,500');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q4', 2, 'SI = (P × R × T) / 100 = (5000 × 8 × 3) / 100 = ₹1,200।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q4', 3);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q5', 'rrb-ntpc', 'ntpc-maths', '₹10,000 पर 10% वार्षिक दर से 2 वर्षों का चक्रवृद्धि ब्याज (Compound Interest) कितना होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q5', 0, '₹2,000');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q5', 1, '₹2,100');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q5', 2, '₹2,200');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q5', 3, '₹2,400');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q5', 1, 'मिश्रधन = 10000 × (110/100)² = 12,100। चक्रवृद्धि ब्याज = 12,100 - 10,000 = ₹2,100।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q5', 4);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q6', 'rrb-ntpc', 'ntpc-maths', 'एक आयत (Rectangle) की लंबाई 18 cm और चौड़ाई 12 cm है। इसका परिमाप (Perimeter) कितना होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q6', 0, '30 cm');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q6', 1, '54 cm');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q6', 2, '60 cm');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q6', 3, '216 cm');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q6', 2, 'आयत का परिमाप = 2 × (लंबाई + चौड़ाई) = 2 × (18 + 12) = 2 × 30 = 60 cm।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q6', 5);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q7', 'rrb-ntpc', 'ntpc-maths', 'A और B ने क्रमशः ₹12,000 और ₹18,000 लगाकर एक व्यापार शुरू किया। वर्ष के अंत में ₹7,500 के कुल लाभ में A का हिस्सा कितना होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q7', 0, '₹2,500');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q7', 1, '₹3,000');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q7', 2, '₹4,000');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q7', 3, '₹4,500');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q7', 1, 'निवेश का अनुपात = 12000 : 18000 = 2 : 3। A का हिस्सा = (2 / 5) × 7500 = ₹3,000।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q7', 6);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q8', 'rrb-ntpc', 'ntpc-maths', 'एक नल किसी टंकी को 10 घंटे में भरता है और दूसरा नल भरी टंकी को 15 घंटे में खाली करता है। दोनों को एक साथ खोलने पर टंकी कितने घंटे में भरेगी?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q8', 0, '20 hours');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q8', 1, '25 hours');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q8', 2, '30 hours');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q8', 3, '35 hours');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q8', 2, '1 घंटे का कुल काम = 1/10 - 1/15 = (3 - 2)/30 = 1/30। इसलिए पूरी टंकी 30 घंटे में भरेगी।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q8', 7);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q9', 'rrb-ntpc', 'ntpc-maths', 'पिता और पुत्र की वर्तमान आयु का अनुपात 5 : 2 है। यदि उनकी आयु का अंतर 27 वर्ष है, तो पुत्र की वर्तमान आयु क्या है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q9', 0, '15 years');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q9', 1, '18 years');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q9', 2, '21 years');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q9', 3, '24 years');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q9', 1, 'अनुपात में अंतर = 5x - 2x = 3x = 27 ⇒ x = 9। पुत्र की आयु = 2 × 9 = 18 वर्ष।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q9', 8);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q10', 'rrb-ntpc', 'ntpc-maths', 'एक समकोण त्रिभुज (Right-angled triangle) का आधार 6 cm और लंब 8 cm है, तो कर्ण (Hypotenuse) की लंबाई क्या होगी?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q10', 0, '9 cm');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q10', 1, '10 cm');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q10', 2, '12 cm');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q10', 3, '14 cm');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q10', 1, 'पाइथागोरस प्रमेय से: कर्ण = √(6² + 8²) = √(36 + 64) = √100 = 10 cm।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q10', 9);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q11', 'rrb-ntpc', 'ntpc-reasoning', 'अक्षर श्रृंखला (Letter Series) को पूरा करें: B, E, H, K, N, ?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q11', 0, 'P');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q11', 1, 'Q');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q11', 2, 'R');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q11', 3, 'S');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q11', 1, 'हर अक्षर में +3 जोड़ा गया है: B(2), E(5), H(8), K(11), N(14), अगला 14 + 3 = 17 यानी Q होगा।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q11', 10);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q12', 'rrb-ntpc', 'ntpc-reasoning', 'निम्नलिखित में से विषम (Odd one out) चुनें:', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q12', 0, 'Jaipur');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q12', 1, 'Bhopal');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q12', 2, 'Lucknow');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q12', 3, 'Kanpur');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q12', 3, 'Jaipur (राजस्थान), Bhopal (मध्य प्रदेश) और Lucknow (उत्तर प्रदेश) राज्यों की राजधानियाँ हैं, जबकि Kanpur राजधानी नहीं है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q12', 11);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q13', 'rrb-ntpc', 'ntpc-reasoning', 'यदि ''+'' का अर्थ ''×'', ''×'' का अर्थ ''-'', और ''-'' का अर्थ ''+'' है, तो 8 + 4 × 10 - 5 का मान क्या होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q13', 0, '22');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q13', 1, '27');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q13', 2, '30');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q13', 3, '37');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q13', 1, 'चिह्न बदलने पर: 8 × 4 - 10 + 5 = 32 - 10 + 5 = 27।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q13', 12);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q14', 'rrb-ntpc', 'ntpc-reasoning', 'कथन: 1. सभी किताबें (Books) पेन हैं। 2. कुछ पेन पेंसिल हैं। निष्कर्ष: I. कुछ किताबें पेंसिल हैं। II. कुछ पेन किताबें हैं।', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q14', 0, 'केवल निष्कर्ष I सही है');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q14', 1, 'केवल निष्कर्ष II सही है');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q14', 2, 'I और II दोनों सही हैं');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q14', 3, 'न तो I और न ही II सही है');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q14', 1, 'सभी किताबें पेन हैं, इसलिए ''कुछ पेन किताबें हैं'' (II) निश्चित रूप से सही है। किताबें और पेंसिल में कोई सीधा संबंध तय नहीं है, इसलिए केवल II सही है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q14', 13);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q15', 'rrb-ntpc', 'ntpc-reasoning', 'एक पंक्ति में मोहन बाएँ से 14वें और दाएँ से 17वें स्थान पर है। पंक्ति में कुल कितने छात्र हैं?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q15', 0, '29');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q15', 1, '30');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q15', 2, '31');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q15', 3, '32');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q15', 1, 'कुल छात्र = (बाएँ से स्थान + दाएँ से स्थान) - 1 = 14 + 17 - 1 = 30।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q15', 14);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q16', 'rrb-ntpc', 'ntpc-reasoning', 'यदि 15 August 2024 को गुरुवार (Thursday) था, तो 15 August 2025 को कौन-सा दिन होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q16', 0, 'Wednesday');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q16', 1, 'Friday');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q16', 2, 'Saturday');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q16', 3, 'Sunday');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q16', 1, '15 August 2024 से 15 August 2025 के बीच 365 दिन (सामान्य वर्ष) हैं, जिसमें 1 विषम दिन (odd day) होता है। Thursday + 1 = Friday।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q16', 15);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q17', 'rrb-ntpc', 'ntpc-reasoning', 'निम्न शब्दों को सार्थक क्रम (Logical order) में व्यवस्थित करें: 1. Seed (बीज)  2. Fruit (फल)  3. Plant (पौधा)  4. Flower (फूल)', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q17', 0, '1, 3, 4, 2');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q17', 1, '1, 4, 3, 2');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q17', 2, '3, 1, 4, 2');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q17', 3, '1, 3, 2, 4');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q17', 0, 'सही प्राकृतिक क्रम है: बीज (1) → पौधा (3) → फूल (4) → फल (2), यानी 1, 3, 4, 2।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q17', 16);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q18', 'rrb-ntpc', 'ntpc-reasoning', 'लुप्त संख्या (Missing Number) ज्ञात करें: [4, 9 → 25], [9, 16 → 49], [16, 25 → ?]', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q18', 0, '64');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q18', 1, '81');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q18', 2, '100');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q18', 3, '49');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q18', 1, 'नियम: (√4 + √9)² = (2 + 3)² = 25; (√9 + √16)² = (3 + 4)² = 49; इसलिए (√16 + √25)² = (4 + 5)² = 81।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q18', 17);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q19', 'rrb-ntpc', 'ntpc-reasoning', 'यदि CLOCK को DMPDL लिखा जाता है, तो WATCH को उसी code में कैसे लिखा जाएगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q19', 0, 'XBUDI');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q19', 1, 'XBUCI');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q19', 2, 'YBUDI');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q19', 3, 'XAVDI');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q19', 0, 'प्रत्येक अक्षर में +1 किया गया है: W→X, A→B, T→U, C→D, H→I, यानी XBUDI।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q19', 18);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q20', 'rrb-ntpc', 'ntpc-reasoning', '''भारत, दिल्ली, पेरिस'' के बीच कौन-सा वेन आरेख (Venn Diagram) संबंध सबसे सही है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q20', 0, 'दिल्ली भारत के अंदर, पेरिस अलग');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q20', 1, 'तीनों एक दूसरे के अंदर');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q20', 2, 'तीनों पूरी तरह अलग');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q20', 3, 'भारत और पेरिस एक गोले में');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q20', 0, 'दिल्ली भारत की राजधानी है (भारत के अंदर), जबकि पेरिस फ्रांस में है इसलिए वह अलग होगा।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q20', 19);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q21', 'rrb-ntpc', 'ntpc-awareness', 'विद्युत धारा (Electric Current) की SI इकाई (Unit) क्या है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q21', 0, 'Volt');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q21', 1, 'Watt');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q21', 2, 'Ampere');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q21', 3, 'Ohm');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q21', 2, 'विद्युत धारा (Electric Current) की SI इकाई Ampere (एम्पियर) होती है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q21', 20);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q22', 'rrb-ntpc', 'ntpc-awareness', 'खाने के सोडे (Baking Soda) का रासायनिक नाम (Chemical Name) क्या है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q22', 0, 'Sodium Carbonate');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q22', 1, 'Sodium Bicarbonate');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q22', 2, 'Sodium Chloride');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q22', 3, 'Calcium Carbonate');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q22', 1, 'Baking Soda का रासायनिक नाम Sodium Bicarbonate (NaHCO₃) है। Sodium Carbonate को Washing Soda कहते हैं।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q22', 21);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q23', 'rrb-ntpc', 'ntpc-awareness', 'निम्नलिखित में से कौन-सा विटामिन जल में घुलनशील (Water-soluble vitamin) है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q23', 0, 'Vitamin A');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q23', 1, 'Vitamin D');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q23', 2, 'Vitamin C');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q23', 3, 'Vitamin K');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q23', 2, 'Vitamin B और Vitamin C जल में घुलनशील (water-soluble) हैं, जबकि A, D, E, K वसा (fat) में घुलनशील हैं।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q23', 22);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q24', 'rrb-ntpc', 'ntpc-awareness', '1913 में ''गदर पार्टी'' (Ghadar Party) की स्थापना किस शहर में हुई थी?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q24', 0, 'London');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q24', 1, 'San Francisco');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q24', 2, 'Berlin');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q24', 3, 'Tokyo');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q24', 1, 'गदर पार्टी की स्थापना 1913 में लाला हरदयाल और सोहन सिंह भकना द्वारा San Francisco (USA) में की गई थी।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q24', 23);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q25', 'rrb-ntpc', 'ntpc-awareness', 'भारत में किस नदी को ''दक्षिण गंगा'' (Dakshin Ganga) कहा जाता है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q25', 0, 'Krishna');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q25', 1, 'Kaveri');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q25', 2, 'Godavari');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q25', 3, 'Narmada');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q25', 2, 'गोदावरी प्रायद्वीपीय भारत की सबसे लंबी नदी है, इसलिए इसे ''दक्षिण गंगा'' या ''वृद्ध गंगा'' कहा जाता है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q25', 24);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q26', 'rrb-ntpc', 'ntpc-awareness', 'भारतीय रिज़र्व बैंक (RBI) की स्थापना किस वर्ष हुई थी?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q26', 0, '1935');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q26', 1, '1947');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q26', 2, '1949');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q26', 3, '1955');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q26', 0, 'RBI की स्थापना RBI Act 1934 के तहत 1 April 1935 को हुई थी और 1949 में इसका राष्ट्रीयकरण हुआ।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q26', 25);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q27', 'rrb-ntpc', 'ntpc-awareness', 'संविधान सभा द्वारा भारतीय संविधान को कब अपनाया (Adopt) गया था?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q27', 0, '15 August 1947');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q27', 1, '26 November 1949');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q27', 2, '26 January 1950');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q27', 3, '9 December 1946');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q27', 1, 'भारतीय संविधान को 26 November 1949 को अपनाया गया और यह 26 January 1950 को लागू हुआ।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q27', 26);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q28', 'rrb-ntpc', 'ntpc-awareness', 'कंप्यूटर में ''RAM'' का पूरा नाम (Full form) क्या है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q28', 0, 'Read Access Memory');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q28', 1, 'Random Access Memory');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q28', 2, 'Rapid Action Memory');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q28', 3, 'Run All Memory');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q28', 1, 'RAM का पूरा नाम Random Access Memory है, जो कंप्यूटर की अस्थायी (volatile) प्राइमरी मेमोरी है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q28', 27);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q29', 'rrb-ntpc', 'ntpc-awareness', '1526 में ''पानीपत का प्रथम युद्ध'' बाबर और किस शासक के बीच लड़ा गया था?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q29', 0, 'Hemu');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q29', 1, 'Ibrahim Lodi');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q29', 2, 'Rana Sanga');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q29', 3, 'Sher Shah Suri');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q29', 1, 'पानीपत का पहला युद्ध 21 April 1526 को बाबर और दिल्ली सल्तनत के इब्राहिम लोदी के बीच हुआ था, जिसमें बाबर विजयी रहा।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q29', 28);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s2q30', 'rrb-ntpc', 'ntpc-awareness', 'एक सींग वाले गैंडे के लिए प्रसिद्ध काजीरंगा राष्ट्रीय उद्यान (Kaziranga National Park) किस राज्य में स्थित है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q30', 0, 'West Bengal');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q30', 1, 'Assam');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q30', 2, 'Uttarakhand');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s2q30', 3, 'Madhya Pradesh');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s2q30', 1, 'काजीरंगा राष्ट्रीय उद्यान असम (Assam) में स्थित है और UNESCO World Heritage Site है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-2', 's2q30', 29);
INSERT OR IGNORE INTO mock_tests (id, exam_id, slug, title, description, duration_seconds, positive_marks, negative_marks, question_count, selection_mode, status)
    VALUES ('ntpc-practice-set-3', 'rrb-ntpc', 'practice-set-3', 'Practice Set 3 - Speed & Accuracy Mock', 'Score booster practice set: Divisibility, CI-SI, Syllogism, Seating, Science, Railway & Static GK.', 1800, 1, 0.3333333333333333, 30, 'fixed', 'published');
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q1', 'rrb-ntpc', 'ntpc-maths', 'निम्नलिखित में से कौन-सी संख्या 9 से पूर्णतः विभाजित (divisible by 9) है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q1', 0, '4512');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q1', 1, '7326');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q1', 2, '5413');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q1', 3, '8142');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q1', 1, '9 से विभाज्यता नियम: अंकों का योग 9 से कटना चाहिए। 7326 के अंकों का योग = 7+3+2+6 = 18, जो 9 से विभाजित है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q1', 0);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q2', 'rrb-ntpc', 'ntpc-maths', 'एक वस्तु का अंकित मूल्य (Marked Price) ₹1,200 है। 15% छूट (Discount) देने के बाद उसका विक्रय मूल्य (Selling Price) क्या होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q2', 0, '₹980');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q2', 1, '₹1,020');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q2', 2, '₹1,050');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q2', 3, '₹1,080');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q2', 1, 'छूट = 1200 का 15% = ₹180। विक्रय मूल्य = 1200 - 180 = ₹1,020।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q2', 1);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q3', 'rrb-ntpc', 'ntpc-maths', '40 लीटर दूध और पानी के मिश्रण में दूध और पानी का अनुपात 3 : 1 है। इसमें कितना पानी और मिलाया जाए कि अनुपात 2 : 1 हो जाए?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q3', 0, '4 litres');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q3', 1, '5 litres');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q3', 2, '6 litres');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q3', 3, '8 litres');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q3', 1, '40 लीटर में दूध = 30 L और पानी = 10 L। माना x लीटर पानी मिलाया गया: 30 / (10 + x) = 2 / 1 ⇒ 20 + 2x = 30 ⇒ x = 5 litres।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q3', 2);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q4', 'rrb-ntpc', 'ntpc-maths', 'एक नाव शांत जल में 12 km/h की चाल से चलती है। यदि धारा की चाल 3 km/h हो, तो धारा के अनुकूल (Downstream) 45 km जाने में कितना समय लगेगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q4', 0, '2.5 hours');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q4', 1, '3 hours');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q4', 2, '4 hours');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q4', 3, '5 hours');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q4', 1, 'धारा के अनुकूल चाल = 12 + 3 = 15 km/h। समय = दूरी / चाल = 45 / 15 = 3 hours।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q4', 3);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q5', 'rrb-ntpc', 'ntpc-maths', '15 मजदूर किसी दीवार को 12 दिनों में बना सकते हैं। उसी दीवार को 10 मजदूर कितने दिनों में बनाएंगे?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q5', 0, '15 days');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q5', 1, '16 days');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q5', 2, '18 days');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q5', 3, '20 days');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q5', 2, 'M₁ × D₁ = M₂ × D₂ ⇒ 15 × 12 = 10 × D₂ ⇒ D₂ = 180 / 10 = 18 days।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q5', 4);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q6', 'rrb-ntpc', 'ntpc-maths', 'एक छात्र को 5 विषयों में 72, 68, 80, 75 और 85 अंक मिले। उसका औसत (Average) अंक क्या है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q6', 0, '74');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q6', 1, '75');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q6', 2, '76');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q6', 3, '78');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q6', 2, 'कुल अंक = 72 + 68 + 80 + 75 + 85 = 380। औसत = 380 / 5 = 76।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q6', 5);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q7', 'rrb-ntpc', 'ntpc-maths', 'एक घन (Cube) की भुजा 5 cm है। इसका कुल पृष्ठीय क्षेत्रफल (Total Surface Area) क्या होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q7', 0, '100 cm²');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q7', 1, '125 cm²');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q7', 2, '150 cm²');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q7', 3, '180 cm²');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q7', 2, 'घन का कुल पृष्ठीय क्षेत्रफल = 6a² = 6 × 5² = 6 × 25 = 150 cm²।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q7', 6);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q8', 'rrb-ntpc', 'ntpc-maths', 'यदि x + 1/x = 5 हो, तो x² + 1/x² का मान क्या होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q8', 0, '21');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q8', 1, '23');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q8', 2, '25');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q8', 3, '27');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q8', 1, 'सूत्र: यदि x + 1/x = a, तो x² + 1/x² = a² - 2। इसलिए 5² - 2 = 25 - 2 = 23।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q8', 7);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q9', 'rrb-ntpc', 'ntpc-maths', 'किसी संख्या में 25% की वृद्धि करने पर वह 250 हो जाती है। मूल संख्या (Original number) क्या थी?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q9', 0, '180');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q9', 1, '190');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q9', 2, '200');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q9', 3, '225');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q9', 2, '125% = 250 ⇒ 1% = 2 ⇒ 100% (मूल संख्या) = 200।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q9', 8);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q10', 'rrb-ntpc', 'ntpc-maths', '₹4,000 पर 10% वार्षिक दर से 2 वर्षों के चक्रवृद्धि ब्याज (CI) और साधारण ब्याज (SI) का अंतर कितना होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q10', 0, '₹30');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q10', 1, '₹40');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q10', 2, '₹50');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q10', 3, '₹80');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q10', 1, '2 वर्षों के लिए CI - SI = P × (R / 100)² = 4000 × (10 / 100)² = 4000 × (1 / 100) = ₹40।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q10', 9);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q11', 'rrb-ntpc', 'ntpc-reasoning', 'संख्या सादृश्य (Number Analogy) पूरा करें: 7 : 56 :: 9 : ?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q11', 0, '72');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q11', 1, '81');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q11', 2, '90');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q11', 3, '99');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q11', 2, 'यहाँ नियम है n : n × (n + 1)। 7 × 8 = 56, इसी प्रकार 9 × 10 = 90 होगा।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q11', 10);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q12', 'rrb-ntpc', 'ntpc-reasoning', 'श्रृंखला (Series) में अगला पद क्या होगा: 3, 9, 27, 81, ?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q12', 0, '162');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q12', 1, '216');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q12', 2, '243');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q12', 3, '324');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q12', 2, 'प्रत्येक पद पिछले पद का 3 गुना है: 3×3=9, 9×3=27, 27×3=81, अगला 81×3 = 243।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q12', 11);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q13', 'rrb-ntpc', 'ntpc-reasoning', 'यदि DELHI को 4-5-12-8-9 लिखा जाता है, तो PATNA को कैसे लिखा जाएगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q13', 0, '16-1-20-14-1');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q13', 1, '15-1-20-14-1');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q13', 2, '16-2-20-13-1');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q13', 3, '16-1-19-14-1');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q13', 0, 'अंग्रेजी वर्णमाला में स्थान (Position): P=16, A=1, T=20, N=14, A=1। इसलिए PATNA = 16-1-20-14-1।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q13', 12);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q14', 'rrb-ntpc', 'ntpc-reasoning', 'अमित पूर्व (East) की ओर 8 km चलता है, फिर दाएँ (Right) मुड़कर 6 km चलता है। वह शुरुआती बिंदु से सीधी दूरी (Shortest distance) पर कितनी दूर है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q14', 0, '10 km');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q14', 1, '12 km');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q14', 2, '14 km');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q14', 3, '2 km');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q14', 0, 'सीधी दूरी (पाइथागोरस प्रमेय) = √(8² + 6²) = √(64 + 36) = √100 = 10 km।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q14', 13);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q15', 'rrb-ntpc', 'ntpc-reasoning', 'पाँच मित्र P, Q, R, S, T उत्तर की ओर मुँह करके एक पंक्ति में बैठे हैं। R ठीक बीच में है। P और Q किनारों पर नहीं हैं। T दाएँ छोर पर है। यदि Q, R के तुरंत बाएँ है, तो बाएँ छोर पर कौन बैठा है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q15', 0, 'P');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q15', 1, 'Q');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q15', 2, 'S');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q15', 3, 'T');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q15', 2, 'क्रम: _ , Q , R , P , T। (T दाएँ छोर पर, R बीच में, Q, R के बाएँ और P चौथे स्थान पर)। बचा हुआ S बाएँ छोर पर होगा: S, Q, R, P, T।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q15', 14);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q16', 'rrb-ntpc', 'ntpc-reasoning', 'निम्नलिखित में से विषम संख्या-युग्म (Odd pair) चुनें:', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q16', 0, '4 - 16');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q16', 1, '5 - 25');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q16', 2, '6 - 36');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q16', 3, '7 - 48');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q16', 3, 'पहले तीन विकल्पों में दूसरी संख्या पहली संख्या का वर्ग (Square) है, लेकिन 7² = 49 होता है (48 नहीं)।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q16', 15);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q17', 'rrb-ntpc', 'ntpc-reasoning', 'यदि ''P'' का अर्थ ''÷'', ''Q'' का अर्थ ''+'', और ''R'' का अर्थ ''-'' है, तो 36 P 6 Q 10 R 4 का मान क्या होगा?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q17', 0, '10');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q17', 1, '12');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q17', 2, '14');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q17', 3, '16');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q17', 1, 'चिह्न रखने पर: 36 ÷ 6 + 10 - 4 = 6 + 10 - 4 = 12।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q17', 16);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q18', 'rrb-ntpc', 'ntpc-reasoning', 'एक तस्वीर की ओर इशारा करते हुए राज ने कहा, ''वह मेरे पिता के इकलौते भाई की पुत्री है।'' तस्वीर वाली लड़की राज की क्या लगती है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q18', 0, 'बहन (Sister)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q18', 1, 'चचेरी बहन (Cousin)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q18', 2, 'बुआ (Aunt)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q18', 3, 'भतीजी (Niece)');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q18', 1, 'राज के पिता के इकलौते भाई = राज के चाचा। चाचा की पुत्री = राज की चचेरी बहन (Cousin)।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q18', 17);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q19', 'rrb-ntpc', 'ntpc-reasoning', '''EDUCATION'' शब्द के अक्षरों का प्रयोग करके इनमें से कौन-सा शब्द नहीं बनाया जा सकता?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q19', 0, 'ACTION');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q19', 1, 'NATION');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q19', 2, 'CAUTION');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q19', 3, 'DATE');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q19', 1, '''EDUCATION'' में ''N'' अक्षर केवल एक बार आया है, जबकि ''NATION'' बनाने के लिए दो ''N'' की जरूरत है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q19', 18);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q20', 'rrb-ntpc', 'ntpc-reasoning', 'कथन: 1. सभी शेर (Lions) जानवर हैं। 2. सभी बाघ (Tigers) जानवर हैं। निष्कर्ष: I. सभी शेर बाघ हैं। II. कुछ जानवर शेर हैं।', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q20', 0, 'केवल निष्कर्ष I सही है');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q20', 1, 'केवल निष्कर्ष II सही है');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q20', 2, 'दोनों I और II सही हैं');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q20', 3, 'कोई भी सही नहीं है');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q20', 1, 'सभी शेर जानवर हैं, इसलिए कुछ जानवर शेर जरूर होंगे (II सही है)। लेकिन सभी शेर बाघ हैं (I), यह कथन से सिद्ध नहीं होता।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q20', 19);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q21', 'rrb-ntpc', 'ntpc-awareness', 'मध्य रेलवे (Central Railway) ज़ोन का मुख्यालय (Headquarters) कहाँ स्थित है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q21', 0, 'New Delhi');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q21', 1, 'Mumbai (CSMT)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q21', 2, 'Kolkata');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q21', 3, 'Chennai');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q21', 1, 'Central Railway का मुख्यालय मुंबई (छत्रपति शिवाजी महाराज टर्मिनस - CSMT) में स्थित है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q21', 20);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q22', 'rrb-ntpc', 'ntpc-awareness', 'मानव शरीर में लाल रक्त कणिकाओं (RBC) का निर्माण मुख्य रूप से कहाँ होता है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q22', 0, 'Heart');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q22', 1, 'Kidney');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q22', 2, 'Bone Marrow (अस्थि मज्जा)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q22', 3, 'Spleen');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q22', 2, 'वयस्क मानव में RBC (Red Blood Cells) का निर्माण Bone Marrow (अस्थि मज्जा) में होता है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q22', 21);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q23', 'rrb-ntpc', 'ntpc-awareness', 'भारतीय संविधान के किस अनुच्छेद (Article) में ''ग्राम पंचायतों का गठन'' (Organisation of Village Panchayats) दिया गया है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q23', 0, 'Article 32');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q23', 1, 'Article 40');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q23', 2, 'Article 44');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q23', 3, 'Article 51');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q23', 1, 'संविधान के नीति निर्देशक तत्वों (DPSP) के अंतर्गत Article 40 ग्राम पंचायतों के गठन से संबंधित है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q23', 22);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q24', 'rrb-ntpc', 'ntpc-awareness', 'भारत की खारे पानी की सबसे बड़ी लैगून झील (Largest brackish water lagoon) कौन-सी है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q24', 0, 'Wular Lake');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q24', 1, 'Chilika Lake');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q24', 2, 'Dal Lake');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q24', 3, 'Sambhar Lake');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q24', 1, 'ओडिशा में स्थित चिल्का झील (Chilika Lake) भारत की सबसे बड़ी खारे पानी की लैगून झील है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q24', 23);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q25', 'rrb-ntpc', 'ntpc-awareness', '''करो या मरो'' (Do or Die) का नारा महात्मा गांधी जी ने किस आंदोलन के दौरान दिया था?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q25', 0, 'Non-Cooperation Movement');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q25', 1, 'Civil Disobedience Movement');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q25', 2, 'Quit India Movement (1942)');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q25', 3, 'Swadeshi Movement');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q25', 2, '8 August 1942 को ''भारत छोड़ो आंदोलन'' (Quit India Movement) के समय गांधी जी ने ''करो या मरो'' का नारा दिया था।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q25', 24);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q26', 'rrb-ntpc', 'ntpc-awareness', 'ISRO ने भारत का पहला चंद्र मिशन ''चंद्रयान-1'' (Chandrayaan-1) किस वर्ष लॉन्च किया था?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q26', 0, '2006');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q26', 1, '2008');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q26', 2, '2011');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q26', 3, '2014');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q26', 1, 'चंद्रयान-1 को 22 October 2008 को श्रीहरिकोटा से PSLV-C11 द्वारा लॉन्च किया गया था।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q26', 25);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q27', 'rrb-ntpc', 'ntpc-awareness', 'भारत में वस्तु एवं सेवा कर (GST) किस तारीख से लागू हुआ था?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q27', 0, '1 April 2016');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q27', 1, '1 July 2017');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q27', 2, '1 January 2018');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q27', 3, '8 November 2016');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q27', 1, 'भारत में GST (Goods and Services Tax) 1 July 2017 से लागू किया गया था।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q27', 26);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q28', 'rrb-ntpc', 'ntpc-awareness', 'पीतल (Brass) किन दो धातुओं की मिश्रधातु (Alloy) है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q28', 0, 'Copper and Tin');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q28', 1, 'Copper and Zinc');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q28', 2, 'Iron and Carbon');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q28', 3, 'Lead and Tin');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q28', 1, 'पीतल (Brass) तांबा (Copper) और जस्ता (Zinc) से बनता है, जबकि कांसा (Bronze) तांबा और टिन से बनता है।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q28', 27);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q29', 'rrb-ntpc', 'ntpc-awareness', 'विश्व पर्यावरण दिवस (World Environment Day) प्रतिवर्ष किस तारीख को मनाया जाता है?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q29', 0, '22 April');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q29', 1, '5 June');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q29', 2, '16 September');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q29', 3, '11 July');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q29', 1, 'विश्व पर्यावरण दिवस हर साल 5 June को मनाया जाता है (22 April को Earth Day होता है)।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q29', 28);
INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES ('s3q30', 'rrb-ntpc', 'ntpc-awareness', '''द डिस्कवरी ऑफ इंडिया'' (The Discovery of India) पुस्तक के लेखक कौन हैं?', 'legacy_mixed', 'unclassified', 0, 0, 'published');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q30', 0, 'Mahatma Gandhi');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q30', 1, 'Jawaharlal Nehru');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q30', 2, 'Rabindranath Tagore');
INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES ('s3q30', 3, 'B. R. Ambedkar');
INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES ('s3q30', 1, 'पंडित जवाहरलाल नेहरू ने यह प्रसिद्ध पुस्तक 1942-46 के दौरान अहमदनगर किले की जेल में लिखी थी।');
INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES ('ntpc-practice-set-3', 's3q30', 29);
