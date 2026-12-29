import type { MCQQuestion } from '../types/exam';

/**
 * Chapter-wise BPSC TRE General Studies (GK/GS) MCQs mapped directly to the
 * 7 subfolders discovered in the user's Google Drive `BPSC/GK GS/`:
 * Geography | GK | History | Maths | Polity | Reasoning | Science
 */
export const GK_GS_QUESTIONS: MCQQuestion[] = [
  // History (3)
  {
    id: 'gkgs_hist_001',
    category: 'GK GS',
    topic: 'History — Bihar & Modern India',
    question:
      'In which year did Mahatma Gandhi launch the Champaran Satyagraha in Bihar against the tinkathia indigo cultivation system?',
    options: ['1915', '1917', '1919', '1920'],
    correctIndex: 1,
    explanation:
      'Mahatma Gandhi launched his first successful Satyagraha in India at Champaran, Bihar in April 1917 at the invitation of Raj Kumar Shukla. The Non-Cooperation Movement came later in 1920.',
  },
  {
    id: 'gkgs_hist_002',
    category: 'GK GS',
    topic: 'History — Bihar & Modern India',
    question:
      'Which Indian National Congress session of 1922 was held in Bihar under the presidentship of Chittaranjan Das?',
    options: ['Patna Session', 'Gaya Session', 'Bankipur Session', 'Bhagalpur Session'],
    correctIndex: 1,
    explanation:
      'The 37th session of the Indian National Congress was held at Gaya in December 1922, presided over by C.R. Das, leading shortly afterward to the formation of the Swaraj Party. Bankipur (1912) was presided over by R.N. Mudholkar.',
  },
  {
    id: 'gkgs_hist_003',
    category: 'GK GS',
    topic: 'History — Ancient India',
    question:
      'Who was the founder of the Mauryan Empire who established Pataliputra (modern Patna) as a major imperial capital?',
    options: ['Ashoka', 'Bindusara', 'Chandragupta Maurya', 'Bimbisara'],
    correctIndex: 2,
    explanation:
      'Chandragupta Maurya founded the Mauryan Empire around 321 BCE with Chanakya (Kautilya) as his chief advisor, defeating the Nanda dynasty. Bimbisara belonged to the earlier Haryanka dynasty.',
  },

  // Geography (3)
  {
    id: 'gkgs_geo_001',
    category: 'GK GS',
    topic: 'Geography — Bihar Rivers',
    question:
      'Which river flowing through Bihar is famously called the "Sorrow of Bihar" due to its frequent shifting course and devastating annual floods?',
    options: ['Gandak', 'Son', 'Kosi', 'Punpun'],
    correctIndex: 2,
    explanation:
      'The Kosi River carries enormous Himalayan silt load and shifts its channel frequently across North Bihar, causing severe recurring floods. The Damodar River is similarly known as the "Sorrow of Bengal."',
  },
  {
    id: 'gkgs_geo_002',
    category: 'GK GS',
    topic: 'Geography — Indian Geography',
    question:
      'Which latitude line passes almost through the middle of India across eight states including Jharkhand and West Bengal?',
    options: [
      'Equator (0°)',
      'Tropic of Cancer (23.5° N)',
      'Tropic of Capricorn (23.5° S)',
      'Arctic Circle (66.5° N)',
    ],
    correctIndex: 1,
    explanation:
      'The Tropic of Cancer (23°30′ N) passes through 8 Indian states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram. It does not pass through Bihar.',
  },
  {
    id: 'gkgs_geo_003',
    category: 'GK GS',
    topic: 'Geography — Bihar Physical',
    question:
      'Which is the largest wildlife sanctuary / national park in Bihar, located in West Champaran district?',
    options: [
      'Kaimur Wildlife Sanctuary',
      'Valmiki National Park',
      'Bhimbandh Sanctuary',
      'Kanwar Lake Bird Sanctuary',
    ],
    correctIndex: 1,
    explanation:
      'Valmiki National Park and Tiger Reserve in West Champaran is Bihar’s only national park, situated in the Himalayan Terai foothills along the Indo-Nepal border.',
  },

  // Polity (3)
  {
    id: 'gkgs_pol_001',
    category: 'GK GS',
    topic: 'Polity — Indian Constitution',
    question:
      'Which Article of the Indian Constitution provides for the Right to Constitutional Remedies, called the "heart and soul" of the Constitution by Dr. B.R. Ambedkar?',
    options: ['Article 14', 'Article 19', 'Article 21', 'Article 32'],
    correctIndex: 3,
    explanation:
      'Article 32 empowers citizens to directly approach the Supreme Court via writs (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari) to enforce Fundamental Rights. Article 21 protects life and personal liberty.',
  },
  {
    id: 'gkgs_pol_002',
    category: 'GK GS',
    topic: 'Polity — Panchayati Raj',
    question:
      'Which Constitutional Amendment Act gave constitutional status to Panchayati Raj Institutions (PRIs) in India by adding the Eleventh Schedule?',
    options: [
      '42nd Amendment Act',
      '61st Amendment Act',
      '73rd Amendment Act',
      '74th Amendment Act',
    ],
    correctIndex: 2,
    explanation:
      'The 73rd Constitutional Amendment Act (1992) established the three-tier Panchayati Raj system under Part IX and the 11th Schedule. The 74th Amendment Act covered urban local bodies (Municipalities).',
  },
  {
    id: 'gkgs_pol_003',
    category: 'GK GS',
    topic: 'Polity — Union & State Executive',
    question:
      'What is the minimum age required for a citizen of India to be eligible for election as a member of the Lok Sabha?',
    options: ['18 years', '21 years', '25 years', '30 years'],
    correctIndex: 2,
    explanation:
      'Under Article 84 of the Constitution, a candidate must be at least 25 years old for the Lok Sabha (and State Legislative Assembly), and at least 30 years old for the Rajya Sabha.',
  },

  // Science (3)
  {
    id: 'gkgs_sci_001',
    category: 'GK GS',
    topic: 'Science — Physics',
    question:
      'Which phenomenon explains why the sky appears blue to an observer on Earth during daytime?',
    options: [
      'Total Internal Reflection',
      'Dispersion',
      'Rayleigh Scattering of light',
      'Interference',
    ],
    correctIndex: 2,
    explanation:
      'Atmospheric gas molecules scatter shorter-wavelength blue light far more strongly than longer-wavelength red light (scattering ∝ 1/λ⁴), making the clear daytime sky appear blue.',
  },
  {
    id: 'gkgs_sci_002',
    category: 'GK GS',
    topic: 'Science — Chemistry',
    question:
      'What is the pH value of a neutral aqueous solution at 25°C?',
    options: ['0', '5', '7', '14'],
    correctIndex: 2,
    explanation:
      'On the pH scale (0–14), 7 is neutral (like pure water at 25°C). Values below 7 indicate acidic solutions and values above 7 indicate basic/alkaline solutions.',
  },
  {
    id: 'gkgs_sci_003',
    category: 'GK GS',
    topic: 'Science — Biology',
    question:
      'Which organelle is universally known as the "powerhouse of the cell" because it generates ATP through cellular respiration?',
    options: ['Ribosome', 'Golgi Apparatus', 'Mitochondria', 'Lysosome'],
    correctIndex: 2,
    explanation:
      'Mitochondria carry out oxidative phosphorylation to produce ATP, the cell’s primary energy currency. Ribosomes synthesize proteins, and lysosomes break down waste.',
  },

  // Maths (3)
  {
    id: 'gkgs_math_001',
    category: 'GK GS',
    topic: 'Maths — Percentage & Profit',
    question:
      'A shopkeeper buys an article for ₹800 and sells it for ₹920. What is his profit percentage?',
    options: ['12%', '15%', '18%', '20%'],
    correctIndex: 1,
    explanation:
      'Profit = Selling Price − Cost Price = 920 − 800 = ₹120. Profit % = (120 / 800) × 100 = 15%.',
  },
  {
    id: 'gkgs_math_002',
    category: 'GK GS',
    topic: 'Maths — Number Series & LCM/HCF',
    question:
      'The HCF of two numbers is 12 and their LCM is 180. If one of the numbers is 36, what is the other number?',
    options: ['48', '54', '60', '72'],
    correctIndex: 2,
    explanation:
      'For any two positive integers a and b, a × b = HCF × LCM. Thus 36 × b = 12 × 180 = 2160, so b = 2160 / 36 = 60.',
  },
  {
    id: 'gkgs_math_003',
    category: 'GK GS',
    topic: 'Maths — Average & Speed',
    question:
      'A train covers 180 km in 3 hours. What is its speed in metres per second (m/s)?',
    options: ['15 m/s', '16.67 m/s', '18 m/s', '20 m/s'],
    correctIndex: 1,
    explanation:
      'Speed in km/h = 180 / 3 = 60 km/h. To convert km/h to m/s, multiply by 5/18: 60 × 5/18 = 300/18 ≈ 16.67 m/s.',
  },

  // Reasoning (3)
  {
    id: 'gkgs_reas_001',
    category: 'GK GS',
    topic: 'Reasoning — Number Series',
    question:
      'Find the next term in the number series: 2, 6, 12, 20, 30, ?',
    options: ['38', '40', '42', '44'],
    correctIndex: 2,
    explanation:
      'The differences between consecutive terms increase by 2 each step: +4, +6, +8, +10, so the next difference is +12 → 30 + 12 = 42 (equivalently n(n+1) for n = 1..6).',
  },
  {
    id: 'gkgs_reas_002',
    category: 'GK GS',
    topic: 'Reasoning — Coding & Decoding',
    question:
      'If "BPSC" is coded as "CQTD" by shifting each letter forward by +1 in the alphabet, how is "EXAM" coded?',
    options: ['FYBN', 'DYZN', 'FZBN', 'EXBN'],
    correctIndex: 0,
    explanation:
      'Shifting each letter forward by 1: E → F, X → Y, A → B, M → N, yielding "FYBN".',
  },
  {
    id: 'gkgs_reas_003',
    category: 'GK GS',
    topic: 'Reasoning — Direction Sense',
    question:
      'Ravi walks 10 m North, then turns right and walks 6 m, then turns right again and walks 10 m. How far is he from his starting point?',
    options: ['0 m', '6 m', '10 m', '16 m'],
    correctIndex: 1,
    explanation:
      'The 10 m North and 10 m South segments cancel each other out completely, leaving Ravi exactly 6 m East of his starting point.',
  },

  // GK (2)
  {
    id: 'gkgs_gk_001',
    category: 'GK GS',
    topic: 'GK — Bihar Static & Symbols',
    question:
      'Which is the official State Tree of Bihar?',
    options: ['Banyan', 'Neem', 'Peepal (Sacred Fig)', 'Mango'],
    correctIndex: 2,
    explanation:
      'The Peepal tree (Ficus religiosa) is the official State Tree of Bihar, deeply linked with Bodh Gaya where Siddhartha Gautama attained enlightenment under the Bodhi tree.',
  },
  {
    id: 'gkgs_gk_002',
    category: 'GK GS',
    topic: 'GK — India Static',
    question:
      'Which constitutional body conducts recruitment examinations for civil services and teachers (TRE) in the state of Bihar?',
    options: ['UPSC', 'BPSC', 'SSC', 'NTA'],
    correctIndex: 1,
    explanation:
      'The Bihar Public Service Commission (BPSC) is established under Article 315 of the Constitution to conduct state-level recruitment exams including BPSC TRE for school teachers.',
  },
];
