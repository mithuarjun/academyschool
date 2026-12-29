import type { MCQQuestion } from '../types/exam';

/**
 * Chapter-wise Bilingual (English + हिंदी) BPSC TRE General Studies (GK/GS) MCQs
 * Mapped to the 7 subfolders in Google Drive `BPSC/GK GS/`:
 * Geography | GK | History | Maths | Polity | Reasoning | Science
 */
export const GK_GS_QUESTIONS: MCQQuestion[] = [
  // History (3)
  {
    id: 'gkgs_hist_001',
    category: 'GK GS',
    topic: 'History / इतिहास — Bihar & Modern India',
    question:
      'In which year did Mahatma Gandhi launch the Champaran Satyagraha in Bihar against the tinkathia indigo cultivation system?\n(महात्मा गांधी ने बिहार में तिनकठिया नील प्रणाली के खिलाफ चंपारण सत्याग्रह किस वर्ष शुरू किया था?)',
    options: ['1915', '1917', '1919', '1920'],
    correctIndex: 1,
    explanation:
      'Mahatma Gandhi launched his first Satyagraha in India at Champaran, Bihar in April 1917 at the invitation of Raj Kumar Shukla.\n(महात्मा गांधी ने राजकुमार शुक्ल के निमंत्रण पर अप्रैल 1917 में बिहार के चंपारण में भारत का अपना पहला सत्याग्रह शुरू किया। असहयोग आंदोलन 1920 में शुरू हुआ था।)',
  },
  {
    id: 'gkgs_hist_002',
    category: 'GK GS',
    topic: 'History / इतिहास — Bihar & Modern India',
    question:
      'Which Indian National Congress session of 1922 was held in Bihar under the presidentship of Chittaranjan Das?\n(चित्तरंजन दास की अध्यक्षता में 1922 में भारतीय राष्ट्रीय कांग्रेस का अधिवेशन बिहार में कहाँ हुआ था?)',
    options: [
      'Patna Session (पटना)',
      'Gaya Session (गया)',
      'Bankipur Session (बांकीपुर)',
      'Bhagalpur Session (भागलपुर)',
    ],
    correctIndex: 1,
    explanation:
      'The 37th INC session was held at Gaya in December 1922 under C.R. Das, leading to the Swaraj Party.\n(दिसंबर 1922 में सी.आर. दास की अध्यक्षता में कांग्रेस का 37वां अधिवेशन गया में हुआ था, जिसके बाद स्वराज पार्टी बनी। बांकीपुर अधिवेशन 1912 में हुआ था।)',
  },
  {
    id: 'gkgs_hist_003',
    category: 'GK GS',
    topic: 'History / इतिहास — Ancient India',
    question:
      'Who was the founder of the Mauryan Empire who established Pataliputra (modern Patna) as a major imperial capital?\n(मौर्य साम्राज्य के संस्थापक कौन थे, जिन्होंने पाटलिपुत्र को राजधानी बनाया?)',
    options: [
      'Ashoka (अशोक)',
      'Bindusara (बिंदुसार)',
      'Chandragupta Maurya (चंद्रगुप्त मौर्य)',
      'Bimbisara (बिंबिसार)',
    ],
    correctIndex: 2,
    explanation:
      'Chandragupta Maurya founded the Mauryan Empire around 321 BCE with Chanakya (Kautilya).\n(चंद्रगुप्त मौर्य ने चाणक्य/कौटिल्य की सहायता से लगभग 321 ईसा पूर्व में नंद वंश को हराकर मौर्य साम्राज्य की स्थापना की थी। बिंबिसार हर्यक वंश से थे।)',
  },

  // Geography (3)
  {
    id: 'gkgs_geo_001',
    category: 'GK GS',
    topic: 'Geography / भूगोल — Bihar Rivers',
    question:
      'Which river flowing through Bihar is famously called the "Sorrow of Bihar"?\n(बिहार में बहने वाली किस नदी को "बिहार का शोक" कहा जाता है?)',
    options: ['Gandak (गंडक)', 'Son (सोन)', 'Kosi (कोसी)', 'Punpun (पुनपुन)'],
    correctIndex: 2,
    explanation:
      'The Kosi River frequently shifts its channel and brings devastating floods to North Bihar.\n(कोसी नदी हिमालय से भारी गाद लाकर अक्सर अपना मार्ग बदल लेती है और उत्तरी बिहार में भीषण बाढ़ लाती है, इसलिए इसे "बिहार का शोक" कहते हैं। दामोदर "बंगाल का शोक" है।)',
  },
  {
    id: 'gkgs_geo_002',
    category: 'GK GS',
    topic: 'Geography / भूगोल — Indian Geography',
    question:
      'Which latitude line passes almost through the middle of India across eight states including Jharkhand and West Bengal?\n(कौन-सी अक्षांश रेखा भारत के लगभग बीच से होकर झारखंड और पश्चिम बंगाल सहित 8 राज्यों से गुजरती है?)',
    options: [
      'Equator / भूमध्य रेखा (0°)',
      'Tropic of Cancer / कर्क रेखा (23.5° N)',
      'Tropic of Capricorn / मकर रेखा (23.5° S)',
      'Arctic Circle / आर्कटिक वृत्त (66.5° N)',
    ],
    correctIndex: 1,
    explanation:
      'The Tropic of Cancer (23°30′ N) passes through 8 states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram.\n(कर्क रेखा भारत के 8 राज्यों से गुजरती है; यह बिहार से नहीं, बल्कि झारखंड से होकर गुजरती है।)',
  },
  {
    id: 'gkgs_geo_003',
    category: 'GK GS',
    topic: 'Geography / भूगोल — Bihar Physical',
    question:
      'Which is the only National Park in Bihar, located in West Champaran district?\n(पश्चिमी चंपारण जिले में स्थित बिहार का एकमात्र राष्ट्रीय उद्यान कौन-सा है?)',
    options: [
      'Kaimur Wildlife Sanctuary (कैमूर अभयारण्य)',
      'Valmiki National Park (वाल्मीकि राष्ट्रीय उद्यान)',
      'Bhimbandh Sanctuary (भीमबांध अभयारण्य)',
      'Kanwar Lake Bird Sanctuary (कांवर झील)',
    ],
    correctIndex: 1,
    explanation:
      'Valmiki National Park & Tiger Reserve in West Champaran is Bihar’s only national park.\n(वाल्मीकि राष्ट्रीय उद्यान और टाइगर रिजर्व पश्चिमी चंपारण में भारत-नेपाल सीमा के पास स्थित बिहार का एकमात्र राष्ट्रीय उद्यान है।)',
  },

  // Polity (3)
  {
    id: 'gkgs_pol_001',
    category: 'GK GS',
    topic: 'Polity / राजव्यवस्था — Indian Constitution',
    question:
      'Which Article of the Indian Constitution was called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar?\n(डॉ. भीमराव अंबेडकर ने भारतीय संविधान के किस अनुच्छेद को "संविधान का हृदय और आत्मा" कहा था?)',
    options: [
      'Article 14 (अनुच्छेद 14)',
      'Article 19 (अनुच्छेद 19)',
      'Article 21 (अनुच्छेद 21)',
      'Article 32 (अनुच्छेद 32)',
    ],
    correctIndex: 3,
    explanation:
      'Article 32 (Right to Constitutional Remedies) lets citizens directly approach the Supreme Court via 5 writs.\n(अनुच्छेद 32 — संवैधानिक उपचारों का अधिकार नागरिकों को मौलिक अधिकारों की रक्षा के लिए सीधे सर्वोच्च न्यायालय जाने की शक्ति देता है।)',
  },
  {
    id: 'gkgs_pol_002',
    category: 'GK GS',
    topic: 'Polity / राजव्यवस्था — Panchayati Raj',
    question:
      'Which Constitutional Amendment Act gave constitutional status to Panchayati Raj Institutions by adding the Eleventh Schedule?\n(किस संविधान संशोधन द्वारा 11वीं अनुसूची जोड़कर पंचायती राज संस्थाओं को संवैधानिक दर्जा दिया गया?)',
    options: [
      '42nd Amendment (42वां संशोधन)',
      '61st Amendment (61वां संशोधन)',
      '73rd Amendment (73वां संशोधन)',
      '74th Amendment (74वां संशोधन)',
    ],
    correctIndex: 2,
    explanation:
      'The 73rd Amendment Act (1992) established the 3-tier Panchayati Raj system (11th Schedule).\n(73वें संविधान संशोधन 1992 से पंचायती राज को संवैधानिक दर्जा मिला। 74वां संशोधन नगरपालिकाओं से संबंधित है।)',
  },
  {
    id: 'gkgs_pol_003',
    category: 'GK GS',
    topic: 'Polity / राजव्यवस्था — Parliament',
    question:
      'What is the minimum age required to be eligible for election as a member of the Lok Sabha?\n(लोकसभा सदस्य बनने के लिए न्यूनतम आयु कितनी होनी चाहिए?)',
    options: ['18 years (18 वर्ष)', '21 years (21 वर्ष)', '25 years (25 वर्ष)', '30 years (30 वर्ष)'],
    correctIndex: 2,
    explanation:
      'Under Article 84, minimum age is 25 years for Lok Sabha / Vidhan Sabha and 30 years for Rajya Sabha.\n(लोकसभा और विधानसभा के लिए न्यूनतम आयु 25 वर्ष है, जबकि राज्यसभा के लिए 30 वर्ष और पंचायत चुनाव के लिए 21 वर्ष है।)',
  },

  // Science (3)
  {
    id: 'gkgs_sci_001',
    category: 'GK GS',
    topic: 'Science / विज्ञान — Physics',
    question:
      'Which phenomenon explains why the sky appears blue during daytime?\n(दिन के समय आकाश नीला दिखाई देने का कारण कौन-सी प्रकाशीय घटना है?)',
    options: [
      'Total Internal Reflection (पूर्ण आंतरिक परावर्तन)',
      'Dispersion (वर्ण विक्षेपण)',
      'Rayleigh Scattering (प्रकीर्णन)',
      'Interference (व्यतिकरण)',
    ],
    correctIndex: 2,
    explanation:
      'Atmospheric molecules scatter shorter-wavelength blue light much more strongly than red light.\n(वायुमंडल के कण कम तरंगदैर्घ्य वाले नीले प्रकाश का अधिक प्रकीर्णन करते हैं, इसलिए आकाश नीला दिखता है।)',
  },
  {
    id: 'gkgs_sci_002',
    category: 'GK GS',
    topic: 'Science / विज्ञान — Chemistry',
    question:
      'What is the pH value of a neutral aqueous solution at 25°C?\n(25°C पर उदासीन जलीय विलयन का pH मान कितना होता है?)',
    options: ['0', '5', '7', '14'],
    correctIndex: 2,
    explanation:
      'pH 7 is neutral (pure water). Below 7 is acidic, above 7 is basic/alkaline.\n(pH स्केल पर 7 उदासीन होता है। 7 से कम अम्लीय और 7 से अधिक क्षारीय होता है।)',
  },
  {
    id: 'gkgs_sci_003',
    category: 'GK GS',
    topic: 'Science / विज्ञान — Biology',
    question:
      'Which cell organelle is known as the "powerhouse of the cell"?\n(किस कोशिकांग को "कोशिका का पावरहाउस / ऊर्जा गृह" कहा जाता है?)',
    options: [
      'Ribosome (राइबोसोम)',
      'Golgi Apparatus (गॉल्जीकाय)',
      'Mitochondria (माइटोकॉन्ड्रिया)',
      'Lysosome (लाइसोसोम)',
    ],
    correctIndex: 2,
    explanation:
      'Mitochondria generate ATP energy via cellular respiration.\n(माइटोकॉन्ड्रिया कोशिकीय श्वसन द्वारा ATP ऊर्जा उत्पन्न करता है। राइबोसोम प्रोटीन संश्लेषण करता है और लाइसोसोम को आत्महत्या की थैली कहते हैं।)',
  },

  // Maths (3)
  {
    id: 'gkgs_math_001',
    category: 'GK GS',
    topic: 'Maths / गणित — Percentage & Profit',
    question:
      'A shopkeeper buys an article for ₹800 and sells it for ₹920. What is his profit percentage?\n(एक दुकानदार ₹800 में एक वस्तु खरीदकर ₹920 में बेचता है। उसका लाभ प्रतिशत क्या है?)',
    options: ['12%', '15%', '18%', '20%'],
    correctIndex: 1,
    explanation:
      'Profit = 920 − 800 = ₹120. Profit % = (120 / 800) × 100 = 15%.\n(लाभ = 920 − 800 = ₹120; लाभ% = (120 / 800) × 100 = 15%। हमेशा क्रय मूल्य CP से भाग दें।)',
  },
  {
    id: 'gkgs_math_002',
    category: 'GK GS',
    topic: 'Maths / गणित — HCF & LCM',
    question:
      'The HCF of two numbers is 12 and their LCM is 180. If one number is 36, what is the other number?\n(दो संख्याओं का म.स. (HCF) 12 और ल.स. (LCM) 180 है। यदि एक संख्या 36 है, तो दूसरी संख्या क्या होगी?)',
    options: ['48', '54', '60', '72'],
    correctIndex: 2,
    explanation:
      'a × b = HCF × LCM → 36 × b = 12 × 180 → b = 60.\n(सूत्र: पहली संख्या × दूसरी संख्या = HCF × LCM → 36 × b = 2160 → b = 60।)',
  },
  {
    id: 'gkgs_math_003',
    category: 'GK GS',
    topic: 'Maths / गणित — Speed & Distance',
    question:
      'A train covers 180 km in 3 hours. What is its speed in metres per second (m/s)?\n(एक ट्रेन 3 घंटे में 180 किमी की दूरी तय करती है। उसकी चाल m/s में क्या है?)',
    options: ['15 m/s', '16.67 m/s', '18 m/s', '20 m/s'],
    correctIndex: 1,
    explanation:
      'Speed = 180 / 3 = 60 km/h. Multiply by 5/18: 60 × 5/18 = 16.67 m/s.\n(चाल = 60 km/h; km/h को m/s में बदलने के लिए 5/18 से गुणा करें: 60 × 5/18 ≈ 16.67 m/s।)',
  },

  // Reasoning (3)
  {
    id: 'gkgs_reas_001',
    category: 'GK GS',
    topic: 'Reasoning / तर्कशक्ति — Number Series',
    question:
      'Find the next term in the series: 2, 6, 12, 20, 30, ?\n(श्रृंखला में अगला पद ज्ञात कीजिए: 2, 6, 12, 20, 30, ?)',
    options: ['38', '40', '42', '44'],
    correctIndex: 2,
    explanation:
      'Differences increase by 2: +4, +6, +8, +10, +12 → 30 + 12 = 42.\n(लगातार अंतर 2-2 बढ़ रहा है: +4, +6, +8, +10, इसलिए अगला अंतर +12 होगा → 30 + 12 = 42।)',
  },
  {
    id: 'gkgs_reas_002',
    category: 'GK GS',
    topic: 'Reasoning / तर्कशक्ति — Coding & Decoding',
    question:
      'If "BPSC" is coded as "CQTD" (+1 shift), how is "EXAM" coded?\n(यदि किसी कूट भाषा में "BPSC" को "CQTD" (+1 आगे) लिखा जाता है, तो "EXAM" को कैसे लिखा जाएगा?)',
    options: ['FYBN', 'DYZN', 'FZBN', 'EXBN'],
    correctIndex: 0,
    explanation:
      'Shift each letter +1: E→F, X→Y, A→B, M→N = FYBN.\n(प्रत्येक अक्षर को +1 आगे बढ़ाने पर: E→F, X→Y, A→B, M→N = "FYBN"।)',
  },
  {
    id: 'gkgs_reas_003',
    category: 'GK GS',
    topic: 'Reasoning / तर्कशक्ति — Direction Sense',
    question:
      'Ravi walks 10 m North, turns right and walks 6 m, then turns right again and walks 10 m. How far is he from his starting point?\n(रवि 10 मीटर उत्तर चलता है, फिर दाएँ मुड़कर 6 मीटर चलता है, फिर दाएँ मुड़कर 10 मीटर चलता है। वह प्रारंभिक बिंदु से कितनी दूर है?)',
    options: ['0 m', '6 m', '10 m', '16 m'],
    correctIndex: 1,
    explanation:
      '10 m North and 10 m South cancel out, leaving 6 m East of start.\n(10 मीटर उत्तर और 10 मीटर दक्षिण आपस में कट जाते हैं, इसलिए वह अपने शुरुआती बिंदु से 6 मीटर पूर्व में है।)',
  },

  // GK (2)
  {
    id: 'gkgs_gk_001',
    category: 'GK GS',
    topic: 'GK / सामान्य ज्ञान — Bihar Symbols',
    question:
      'Which is the official State Tree of Bihar?\n(बिहार का राजकीय वृक्ष कौन-सा है?)',
    options: [
      'Banyan (बरगद)',
      'Neem (नीम)',
      'Peepal / Sacred Fig (पीपल)',
      'Mango (आम)',
    ],
    correctIndex: 2,
    explanation:
      'Peepal (Ficus religiosa) is the official State Tree of Bihar, connected to Bodh Gaya.\n(पीपल बिहार का राजकीय वृक्ष है, जिसका संबंध बोधगया में महात्मा बुद्ध को प्राप्त ज्ञान (बोधि वृक्ष) से है।)',
  },
  {
    id: 'gkgs_gk_002',
    category: 'GK GS',
    topic: 'GK / सामान्य ज्ञान — Constitutional Bodies',
    question:
      'Which constitutional body conducts civil services and teacher recruitment (TRE) exams in Bihar?\n(बिहार में सिविल सेवा और शिक्षक भर्ती (TRE) परीक्षाएँ कौन-सा संवैधानिक आयोग कराता है?)',
    options: ['UPSC', 'BPSC', 'SSC', 'NTA'],
    correctIndex: 1,
    explanation:
      'BPSC (Bihar Public Service Commission) operates under Article 315 of the Constitution.\n(बिहार लोक सेवा आयोग — BPSC संविधान के अनुच्छेद 315 के अंतर्गत राज्य स्तरीय भर्ती परीक्षाएँ आयोजित करता है।)',
  },
];
