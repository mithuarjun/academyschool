import type { CSNote } from '../types/exam';

/**
 * Structured BPSC TRE General Studies (GK & GS) Encyclopedia Notes
 * Aligned directly with the user's Google Drive `BPSC/GK GS/` subfolders:
 * Polity | History | Geography | Science | Maths | Reasoning | GK
 */
export const GK_GS_NOTES: CSNote[] = [
  {
    id: 'gk_note_polity_rights',
    category: 'GK GS',
    subject: 'Polity',
    title: 'Indian Constitution: Preamble, Fundamental Rights & Amendments',
    sourceBook: 'BPSC / GK GS / Polity',
    summary:
      'High-yield constitutional provisions, key Articles, writs, and landmark amendments repeatedly tested in BPSC TRE General Studies papers.',
    keyPoints: [
      'Constitution adopted on 26 Nov 1949; came into force on 26 Jan 1950.',
      'Fundamental Rights (Part III, Articles 12–35): Equality (14–18), Freedom (19–22), Against Exploitation (23–24), Religion (25–28), Cultural/Educational (29–30), Constitutional Remedies (32).',
      'Article 32 was called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar (5 writs: Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari).',
      'DPSP (Part IV, Articles 36–51) are non-justiciable; Fundamental Duties (Part IV-A, Article 51A) were added by the 42nd Amendment (1976).',
      '73rd Amendment (1992): Panchayati Raj (Part IX, 11th Schedule). 74th Amendment (1992): Municipalities (Part IX-A, 12th Schedule).',
      '86th Amendment (2002): Right to Education (Article 21A) for ages 6–14.',
    ],
    table: {
      headers: ['Amendment', 'Year', 'Key Change'],
      rows: [
        ['42nd', '1976', 'Added Socialist, Secular, Integrity + Fundamental Duties'],
        ['44th', '1978', 'Right to Property moved from FR to legal right (Art. 300A)'],
        ['61st', '1988', 'Voting age reduced from 21 to 18 years'],
        ['73rd', '1992', 'Constitutional status to Panchayati Raj (11th Schedule)'],
        ['74th', '1992', 'Constitutional status to Municipalities (12th Schedule)'],
        ['86th', '2002', 'Free & compulsory education (Art. 21A)'],
      ],
    },
    examTraps: [
      'Preamble has been amended ONLY ONCE (42nd Amendment, 1976).',
      'Minimum ages: President/Vice-President/Governor = 35 yrs | Rajya Sabha = 30 yrs | Lok Sabha/Vidhan Sabha = 25 yrs | Panchayat = 21 yrs.',
    ],
    keywords: ['polity', 'constitution', 'article 32', 'article 21', 'fundamental rights', 'dpsp', 'preamble', '42nd', '73rd', '74th', 'panchayati raj', 'lok sabha', 'rajya sabha', 'writ', 'amendment'],
  },
  {
    id: 'gk_note_polity_bodies',
    category: 'GK GS',
    subject: 'Polity',
    title: 'Union & State Executive, Parliament & Constitutional Bodies',
    sourceBook: 'BPSC / GK GS / Polity',
    summary:
      'Quick reference on President, Prime Minister, Parliament, State Legislature, Election Commission, CAG, and PSCs including BPSC.',
    keyPoints: [
      'Article 52–62: President of India (First Citizen, Supreme Commander of Armed Forces).',
      'Article 110: Money Bill (introduced ONLY in Lok Sabha; Speaker decides if a bill is a Money Bill).',
      'Article 108: Joint Sitting of Parliament (called by President, presided over by Lok Sabha Speaker).',
      'Article 280: Finance Commission. Article 324: Election Commission of India. Article 148: CAG.',
      'Article 315: Union & State Public Service Commissions (UPSC & BPSC).',
      'Emergency Articles: National (352), President’s Rule/State (356), Financial (360).',
    ],
    examTraps: [
      'Rajya Sabha can detain a Money Bill for at most 14 days — it CANNOT reject it.',
      'Financial Emergency (Article 360) has never been proclaimed in India.',
    ],
    keywords: ['polity', 'president', 'parliament', 'money bill', 'article 110', 'article 315', 'bpsc', 'election commission', 'cag', 'emergency', '352', '356', '360'],
  },
  {
    id: 'gk_note_history_ancient_bihar',
    category: 'GK GS',
    subject: 'History',
    title: 'Ancient India & Bihar: Magadha, Maurya, Gupta, Buddhism & Jainism',
    sourceBook: 'BPSC / GK GS / History',
    summary:
      'Bihar was the political and intellectual center of ancient India — BPSC heavily tests dynasties, Buddhist councils, and ancient universities.',
    keyPoints: [
      'Indus Valley Civilization: Harappa (Ravi, 1921), Mohenjodaro (Indus, 1922), Lothal (dockyard).',
      'Buddhism: Siddhartha Gautama attained enlightenment at Bodh Gaya (Peepal/Bodhi tree); first sermon at Sarnath.',
      '4 Buddhist Councils: 1st Rajgir (Ajatashatru) → 2nd Vaishali (Kalashoka) → 3rd Pataliputra (Ashoka) → 4th Kashmir (Kanishka).',
      'Mauryan Empire (c. 321 BCE): Founded by Chandragupta Maurya with Chanakya/Kautilya (Arthashastra). Ashoka fought Kalinga War (261 BCE).',
      'Ancient Universities in Bihar: Nalanda (founded by Kumaragupta I), Vikramashila (founded by Pala king Dharmapala).',
    ],
    table: {
      headers: ['Council', 'Place', 'Patron King', 'Key Detail'],
      rows: [
        ['1st', 'Rajgir', 'Ajatashatru', 'Compiled Sutta & Vinaya Pitaka'],
        ['2nd', 'Vaishali', 'Kalashoka', 'Sthaviravadins vs Mahasanghikas'],
        ['3rd', 'Pataliputra', 'Ashoka', 'Presided by Moggaliputta Tissa'],
        ['4th', 'Kundalvana (Kashmir)', 'Kanishka', 'Split into Hinayana & Mahayana'],
      ],
    },
    examTraps: [
      'Bimbisara belonged to the Haryanka dynasty; Bindusara was Ashoka’s father (Maurya dynasty).',
      'Vikramashila was founded by Dharmapala (Pala dynasty), while Nalanda was founded by Kumaragupta I (Gupta dynasty).',
    ],
    keywords: ['history', 'ancient', 'maurya', 'chandragupta', 'ashoka', 'buddhism', 'buddhist council', 'nalanda', 'vikramashila', 'magadha', 'pataliputra', 'jainism', 'bihar'],
  },
  {
    id: 'gk_note_history_modern_bihar',
    category: 'GK GS',
    subject: 'History',
    title: 'Modern India & Bihar in the Freedom Struggle (1857–1947)',
    sourceBook: 'BPSC / GK GS / History',
    summary:
      'Essential timeline of modern Indian national movement with special focus on Bihar leaders, sessions, and peasant movements.',
    keyPoints: [
      '1857 Revolt in Bihar: Led heroically by Babu Kunwar Singh of Jagdishpur (Arrah).',
      '1912: Bankipur (Patna) INC Session — presided by R.N. Mudholkar.',
      '1917: Champaran Satyagraha — Gandhi’s first Satyagraha in India against the tinkathia indigo system (invited by Raj Kumar Shukla).',
      '1922: Gaya INC Session — presided by Chittaranjan Das (led to Swaraj Party in 1923).',
      '1940: Ramgarh INC Session (then Bihar) — presided by Maulana Abul Kalam Azad.',
      'Bihar Peasant Movement (Kisan Sabha): Founded by Swami Sahajanand Saraswati.',
      '1942 Quit India Movement: Azad Dasta formed by Jayaprakash Narayan; Dr. Rajendra Prasad later became India’s first President.',
    ],
    examTraps: [
      'BPSC frequently contrasts the 1912 Bankipur (Patna) session with the 1922 Gaya session (C.R. Das).',
      'Tinkathia required peasants to grow indigo on 3/20th of their land.',
    ],
    keywords: ['history', 'modern', '1857', 'kunwar singh', 'champaran', '1917', 'tinkathia', 'gaya', '1922', 'quit india', '1942', 'kisan sabha', 'sahajanand', 'rajendra prasad', 'bihar'],
  },
  {
    id: 'gk_note_geography_bihar_india',
    category: 'GK GS',
    subject: 'Geography',
    title: 'Geography of India & Bihar: Rivers, Latitudes, Soils & Parks',
    sourceBook: 'BPSC / GK GS / Geography',
    summary:
      'Core physical geography facts on India’s coordinates, river systems (especially North & South Bihar rivers), soils, and national parks.',
    keyPoints: [
      'Tropic of Cancer (23°30′ N) passes through 8 Indian states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram (NOT Bihar).',
      'Indian Standard Time (IST): 82°30′ E meridian (GMT + 5:30), passing through Mirzapur (UP).',
      'Ganga divides Bihar into North Bihar (flood-prone alluvial plains) and South Bihar.',
      'North Bihar rivers (Himalayan): Ghaghara, Gandak, Burhi Gandak, Bagmati, Kamla, Kosi ("Sorrow of Bihar"), Mahananda.',
      'South Bihar rivers (Peninsular): Son, Punpun, Falgu, Kiul, Ajay.',
      'Bihar’s ONLY National Park & Tiger Reserve: Valmiki National Park (West Champaran).',
      'Kanwar Lake (Begusarai) is Bihar’s first Ramsar Wetland site.',
    ],
    table: {
      headers: ['River / Landmark', 'Location / Origin', 'Exam Note'],
      rows: [
        ['Kosi', 'Nepal Himalayas → Kursela', 'Known as "Sorrow of Bihar"'],
        ['Son', 'Amarkantak (MP)', 'Largest southern tributary of Ganga in Bihar'],
        ['Valmiki NP', 'West Champaran', 'Only National Park in Bihar'],
        ['Kanwar Lake', 'Begusarai', 'Asia’s largest freshwater oxbow lake / Ramsar'],
        ['Damodar', 'Chota Nagpur Plateau', 'Known as "Sorrow of Bengal"'],
      ],
    },
    examTraps: [
      'Tropic of Cancer passes through JHARKHAND, NOT Bihar.',
      'West-flowing peninsular rivers into Arabian Sea: Narmada and Tapi (form estuaries, not deltas).',
    ],
    keywords: ['geography', 'bihar', 'ganga', 'kosi', 'gandak', 'son', 'punpun', 'tropic of cancer', 'ist', 'valmiki', 'kanwar lake', 'ramsar', 'narmada', 'tapi', 'damodar', 'rivers'],
  },
  {
    id: 'gk_note_science_core',
    category: 'GK GS',
    subject: 'Science',
    title: 'General Science: Physics, Chemistry & Biology Cheat Sheet',
    sourceBook: 'BPSC / GK GS / Science',
    summary:
      'Essential NCERT-level General Science facts covering optics, SI units, pH scale, chemical names, cell biology, and vitamins.',
    keyPoints: [
      'Physics — Sky appears blue due to Rayleigh Scattering (∝ 1/λ⁴). Optical fibers work on Total Internal Reflection (TIR).',
      'SI Units: Force (Newton), Power (Watt), Energy/Work (Joule), Frequency (Hertz), Pressure (Pascal), Electric Current (Ampere).',
      'Chemistry — pH < 7 is Acidic, pH = 7 is Neutral (pure water at 25°C), pH > 7 is Basic/Alkaline.',
      'Common names: Baking Soda (NaHCO₃), Washing Soda (Na₂CO₃·10H₂O), Bleaching Powder (CaOCl₂).',
      'Biology — Mitochondria = Powerhouse of cell (ATP). Ribosome = Protein synthesis. Lysosome = Suicidal bag.',
      'Fat-soluble vitamins: A, D, E, K. Water-soluble vitamins: B-complex and C.',
    ],
    examTraps: [
      'Universal Donor blood group = O−; Universal Recipient = AB+.',
      'Vitamin C deficiency causes Scurvy; Vitamin D deficiency causes Rickets; Vitamin A causes Night Blindness.',
    ],
    keywords: ['science', 'physics', 'chemistry', 'biology', 'scattering', 'tir', 'ph', 'acid', 'base', 'mitochondria', 'ribosome', 'lysosome', 'vitamin', 'blood group', 'si unit'],
  },
  {
    id: 'gk_note_maths_reasoning',
    category: 'GK GS',
    subject: 'Maths & Reasoning',
    title: 'Quantitative Aptitude & Reasoning Formula Sheet',
    sourceBook: 'BPSC / GK GS / Maths & Reasoning',
    summary:
      'Fast calculation shortcuts and pattern templates for the Maths & Reasoning questions in BPSC TRE Part II (General Studies).',
    keyPoints: [
      'Profit % = ((SP − CP) / CP) × 100 | Loss % = ((CP − SP) / CP) × 100.',
      'Product of two numbers: a × b = HCF(a, b) × LCM(a, b).',
      'Speed conversion: km/h → m/s multiply by 5/18 | m/s → km/h multiply by 18/5.',
      'Simple Interest = (P × R × T) / 100 | Compound Amount = P × (1 + R/100)^T.',
      'Number Series checks: constant difference, increasing difference (+4,+6,+8...), squares/cubes (n²±1), or n(n+1).',
      'Direction Sense: track Net North−South and Net East−West; distance = √(Δx² + Δy²).',
    ],
    formulaOrCode: 'a × b = HCF × LCM\nkm/h × (5/18) = m/s\nSeries 2, 6, 12, 20, 30, 42  →  n(n+1)',
    examTraps: [
      'Always divide Profit % / Loss % by Cost Price (CP), NEVER Selling Price (SP), unless explicitly stated.',
    ],
    keywords: ['maths', 'reasoning', 'profit', 'loss', 'percentage', 'hcf', 'lcm', 'speed', 'distance', 'km/h', 'm/s', 'series', 'coding', 'direction', 'simple interest'],
  },
  {
    id: 'gk_note_bihar_static',
    category: 'GK GS',
    subject: 'Bihar GK',
    title: 'Bihar Static GK & State Symbols Quick Reference',
    sourceBook: 'BPSC / GK GS / GK',
    summary:
      'Compact snapshot of Bihar’s official state symbols, administrative count, and foundational facts.',
    keyPoints: [
      'Capital: Patna (ancient Pataliputra). Statehood Day (Bihar Diwas): 22 March (separated from Bengal Presidency in 1912).',
      'State Tree: Peepal (Sacred Fig / Ficus religiosa). State Flower: Marigold.',
      'State Animal: Gaur (Indian Bison). State Bird: Sparrow (Gauraiya).',
      'Administrative Divisions: 9 Divisions | 38 Districts | 40 Lok Sabha seats | 16 Rajya Sabha seats | 243 Vidhan Sabha seats.',
      'Bicameral Legislature: Bihar has both Vidhan Sabha (243) and Vidhan Parishad (75).',
    ],
    examTraps: [
      'Bihar Diwas is 22 March (NOT 15 November, which is Jharkhand’s formation day in 2000).',
    ],
    keywords: ['gk', 'bihar', 'static', 'peepal', 'gaur', 'sparrow', 'marigold', 'bihar diwas', '22 march', 'districts', '38', '243', 'lok sabha', 'vidhan parishad'],
  },
];
