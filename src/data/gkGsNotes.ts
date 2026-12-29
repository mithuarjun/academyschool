import type { CSNote } from '../types/exam';

/**
 * Bilingual (English + हिंदी) Structured BPSC TRE GK & GS Encyclopedia Notes
 * Aligned with Google Drive `BPSC/GK GS/`:
 * Polity | History | Geography | Science | Maths | Reasoning | GK
 */
export const GK_GS_NOTES: CSNote[] = [
  {
    id: 'gk_note_polity_rights',
    category: 'GK GS',
    subject: 'Polity / राजव्यवस्था',
    title: 'Constitution: Preamble, Fundamental Rights & Amendments (संविधान, मौलिक अधिकार व संशोधन)',
    sourceBook: 'BPSC / GK GS / Polity',
    summary:
      'Essential Constitutional Articles, writs, and landmark amendments for BPSC TRE.\n(BPSC TRE के लिए संविधान के प्रमुख अनुच्छेद, रिट एवं महत्वपूर्ण संशोधन।)',
    keyPoints: [
      'Adopted on 26 Nov 1949; enforced on 26 Jan 1950. (26 नवंबर 1949 को अंगीकृत; 26 जनवरी 1950 को लागू।)',
      'Fundamental Rights (Part III, Art. 12–35): Equality (14–18), Freedom (19–22), Exploitation (23–24), Religion (25–28), Culture/Education (29–30), Constitutional Remedies (32). (भाग III, अनु. 12–35 मौलिक अधिकार।)',
      'Article 32 — "Heart & Soul of the Constitution" by Dr. Ambedkar; 5 writs (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari). (अनु. 32 को अंबेडकर ने "संविधान का हृदय व आत्मा" कहा।)',
      'DPSP (Part IV, Art. 36–51) are non-justiciable (वाद योग्य नहीं); Fundamental Duties (Art. 51A) added by 42nd Amendment (1976). (मौलिक कर्तव्य 42वें संशोधन से जोड़े गए।)',
      '73rd Amendment (1992): Panchayati Raj (11th Schedule) | 74th Amendment (1992): Municipalities (12th Schedule). (73वां: पंचायती राज; 74वां: नगरपालिका।)',
      '86th Amendment (2002): Right to Education (Art. 21A, ages 6–14). (6–14 वर्ष के बच्चों के लिए अनिवार्य शिक्षा।)',
    ],
    table: {
      headers: ['Amendment / संशोधन', 'Year', 'Key Change / मुख्य बदलाव'],
      rows: [
        ['42nd', '1976', 'Socialist, Secular, Integrity + Duties (मौलिक कर्तव्य)'],
        ['44th', '1978', 'Right to Property → Legal Right (Art. 300A)'],
        ['61st', '1988', 'Voting age 21 → 18 yrs (मतदान आयु)'],
        ['73rd', '1992', 'Panchayati Raj (11वीं अनुसूची)'],
        ['74th', '1992', 'Municipalities / नगरपालिका (12वीं अनुसूची)'],
        ['86th', '2002', 'Right to Education (Art. 21A)'],
      ],
    },
    examTraps: [
      'Preamble was amended ONLY ONCE (42nd Amendment, 1976). (प्रस्तावना में केवल एक बार संशोधन हुआ है।)',
      'Min Ages: President/Governor = 35 yrs | Rajya Sabha = 30 yrs | Lok Sabha/Vidhan Sabha = 25 yrs | Panchayat = 21 yrs.',
    ],
    keywords: ['polity', 'राजव्यवस्था', 'constitution', 'संविधान', 'article 32', 'fundamental rights', 'मौलिक अधिकार', 'dpsp', 'preamble', '42nd', '73rd', '74th', 'panchayati raj', 'lok sabha', 'amendment'],
  },
  {
    id: 'gk_note_polity_bodies',
    category: 'GK GS',
    subject: 'Polity / राजव्यवस्था',
    title: 'Parliament, Executive & Constitutional Bodies (संसद, कार्यपालिका व संवैधानिक आयोग)',
    sourceBook: 'BPSC / GK GS / Polity',
    summary:
      'Key Articles covering President, Money Bills, Joint Sitting, Election Commission, CAG, and PSCs.\n(राष्ट्रपति, धन विधेयक, संयुक्त बैठक, चुनाव आयोग, CAG एवं BPSC से जुड़े प्रमुख अनुच्छेद।)',
    keyPoints: [
      'Article 52–62: President of India (राष्ट्रपति — प्रथम नागरिक एवं तीनों सेनाओं के सर्वोच्च कमांडर)।',
      'Article 110: Money Bill — introduced ONLY in Lok Sabha (धन विधेयक केवल लोकसभा में पेश होता है)।',
      'Article 108: Joint Sitting — called by President, presided by Lok Sabha Speaker (संयुक्त बैठक राष्ट्रपति बुलाता है, अध्यक्षता लोकसभा अध्यक्ष करता है)।',
      'Article 280: Finance Commission (वित्त आयोग) | Article 324: Election Commission (निर्वाचन आयोग) | Article 148: CAG.',
      'Article 315: UPSC & State PSCs including BPSC (बिहार लोक सेवा आयोग)।',
      'Emergencies: National (Art. 352), State/President’s Rule (Art. 356), Financial (Art. 360 — कभी नहीं लगी)।',
    ],
    examTraps: [
      'Rajya Sabha can hold a Money Bill for at most 14 days (राज्यसभा धन विधेयक को अधिकतम 14 दिन रोक सकती है)।',
    ],
    keywords: ['polity', 'president', 'राष्ट्रपति', 'parliament', 'संसद', 'money bill', 'धन विधेयक', '110', '315', 'bpsc', 'cag', 'emergency', '352', '356', '360'],
  },
  {
    id: 'gk_note_history_ancient_bihar',
    category: 'GK GS',
    subject: 'History / इतिहास',
    title: 'Ancient India & Bihar: Maurya, Buddhism & Universities (प्राचीन भारत व बिहार)',
    sourceBook: 'BPSC / GK GS / History',
    summary:
      'Ancient dynasties, 4 Buddhist Councils, and world-famous universities of Bihar.\n(मगध, मौर्य, गुप्त वंश, चारों बौद्ध संगीतियाँ एवं नालंदा/विक्रमशिला विश्वविद्यालय।)',
    keyPoints: [
      'Buddha attained enlightenment at Bodh Gaya (Peepal/Bodhi tree); first sermon at Sarnath. (बुद्ध को बोधगया में ज्ञान और सारनाथ में प्रथम उपदेश मिला।)',
      'Mauryan Empire (c. 321 BCE): Founded by Chandragupta Maurya with Chanakya (Arthashastra). Ashoka fought Kalinga War (261 BCE).',
      'Nalanda University: founded by Kumaragupta I (गुप्त वंश) | Vikramashila University: founded by Dharmapala (पाल वंश).',
    ],
    table: {
      headers: ['Council / संगीति', 'Place / स्थान', 'Patron / शासक', 'Highlight / विशेषता'],
      rows: [
        ['1st', 'Rajgir (राजगीर)', 'Ajatashatru (अजातशत्रु)', 'Sutta & Vinaya Pitaka'],
        ['2nd', 'Vaishali (वैशाली)', 'Kalashoka (कालाशोक)', 'Two Buddhist sects split'],
        ['3rd', 'Pataliputra (पाटलिपुत्र)', 'Ashoka (अशोक)', 'Moggaliputta Tissa'],
        ['4th', 'Kashmir (कश्मीर)', 'Kanishka (कनिष्क)', 'Hinayana & Mahayana'],
      ],
    },
    examTraps: [
      'Bimbisara = Haryanka dynasty (हर्यक वंश) | Bindusara = Maurya dynasty (अशोक के पिता).',
      'Vikramashila was founded by Dharmapala, NOT Kumaragupta.',
    ],
    keywords: ['history', 'इतिहास', 'ancient', 'maurya', 'मौर्य', 'ashoka', 'अशोक', 'buddhism', 'बौद्ध संगीति', 'nalanda', 'नालंदा', 'vikramashila', 'विक्रमशिला', 'magadha', 'bihar'],
  },
  {
    id: 'gk_note_history_modern_bihar',
    category: 'GK GS',
    subject: 'History / इतिहास',
    title: 'Modern India & Bihar Freedom Movement (आधुनिक भारत व बिहार स्वतंत्रता संग्राम)',
    sourceBook: 'BPSC / GK GS / History',
    summary:
      'Key events from 1857 to 1947 focusing on Bihar leaders and INC sessions.\n(1857 से 1947 तक बिहार के प्रमुख क्रांतिकारी, किसान आंदोलन व कांग्रेस अधिवेशन।)',
    keyPoints: [
      '1857 Revolt in Bihar: Babu Kunwar Singh of Jagdishpur (Arrah). (जगदीशपुर के बाबू कुंवर सिंह।)',
      '1912: Bankipur (Patna) INC Session — President: R.N. Mudholkar.',
      '1917: Champaran Satyagraha — Gandhi’s 1st Satyagraha in India against tinkathia (3/20 indigo system); invited by Raj Kumar Shukla.',
      '1922: Gaya INC Session — President: C.R. Das (led to Swaraj Party 1923).',
      'Bihar Kisan Sabha: Founded by Swami Sahajanand Saraswati (स्वामी सहजानंद सरस्वती)।',
      '1942 Quit India Movement: Azad Dasta formed by Jayaprakash Narayan (जयप्रकाश नारायण).',
    ],
    examTraps: [
      'Tinkathia meant compulsory indigo farming on 3/20th of the land (बीघा में 3 कट्ठा नील की खेती).',
      'Compare 1912 Bankipur (Patna) vs 1922 Gaya (C.R. Das).',
    ],
    keywords: ['history', 'इतिहास', 'modern', '1857', 'kunwar singh', 'कुंवर सिंह', 'champaran', 'चंपारण', '1917', 'tinkathia', 'तिनकठिया', 'gaya', '1922', 'kisan sabha', '1942', 'quit india'],
  },
  {
    id: 'gk_note_geography_bihar_india',
    category: 'GK GS',
    subject: 'Geography / भूगोल',
    title: 'India & Bihar Geography: Rivers, Latitudes & Parks (भारत व बिहार का भूगोल)',
    sourceBook: 'BPSC / GK GS / Geography',
    summary:
      'Physical geography, Tropic of Cancer, Bihar’s northern & southern rivers, and protected sites.\n(कर्क रेखा, मानक समय, उत्तर व दक्षिण बिहार की नदियाँ, वाल्मीकि राष्ट्रीय उद्यान व कांवर झील।)',
    keyPoints: [
      'Tropic of Cancer (कर्क रेखा, 23°30′ N): 8 states — Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram (NOT Bihar!).',
      'IST (भारतीय मानक समय): 82°30′ E meridian (GMT + 5:30), Mirzapur (UP).',
      'North Bihar Himalayan rivers: Ghaghara, Gandak, Burhi Gandak, Bagmati, Kamla, Kosi ("बिहार का शोक"), Mahananda.',
      'South Bihar Peninsular rivers: Son (सोन), Punpun (पुनपुन), Falgu (फल्गु), Kiul, Ajay.',
      'Only National Park in Bihar: Valmiki National Park & Tiger Reserve (पश्चिमी चंपारण).',
      'Kanwar Lake (कांवर झील, बेगूसराय) — Bihar’s first Ramsar Wetland site.',
    ],
    table: {
      headers: ['River / Landmark', 'Location', 'Exam Fact / मुख्य तथ्य'],
      rows: [
        ['Kosi (कोसी)', 'Nepal → Kursela', 'Sorrow of Bihar (बिहार का शोक)'],
        ['Son (सोन)', 'Amarkantak (MP)', 'Largest southern tributary in Bihar'],
        ['Valmiki NP', 'West Champaran', 'Only National Park in Bihar'],
        ['Kanwar Lake', 'Begusarai', 'Ramsar wetland / गोखुर झील'],
        ['Damodar', 'Chota Nagpur', 'Sorrow of Bengal (बंगाल का शोक)'],
      ],
    },
    examTraps: [
      'Tropic of Cancer passes through JHARKHAND, NOT Bihar (कर्क रेखा बिहार से नहीं गुजरती)।',
      'Narmada & Tapi flow WEST into the Arabian Sea and form estuaries (ज्वारनदमुख), not deltas.',
    ],
    keywords: ['geography', 'भूगोल', 'bihar', 'ganga', 'गंगा', 'kosi', 'कोसी', 'gandak', 'son', 'tropic of cancer', 'कर्क रेखा', 'valmiki', 'वाल्मीकि', 'kanwar', 'ramsar', 'narmada', 'damodar'],
  },
  {
    id: 'gk_note_science_core',
    category: 'GK GS',
    subject: 'Science / विज्ञान',
    title: 'General Science: Physics, Chemistry & Biology (सामान्य विज्ञान)',
    sourceBook: 'BPSC / GK GS / Science',
    summary:
      'High-frequency NCERT science facts: optics, SI units, pH, common chemicals, organelles, and vitamins.\n(भौतिकी, रसायन और जीवविज्ञान के महत्वपूर्ण प्रश्नोत्तरी तथ्य।)',
    keyPoints: [
      'Sky looks blue due to Rayleigh Scattering (प्रकीर्णन). Optical fiber works on Total Internal Reflection (पूर्ण आंतरिक परावर्तन).',
      'SI Units: Force = Newton | Power = Watt | Energy = Joule | Frequency = Hertz | Pressure = Pascal | Current = Ampere.',
      'pH Scale: < 7 Acidic (अम्लीय) | = 7 Neutral (उदासीन) | > 7 Basic (क्षारीय).',
      'Baking Soda (खाने का सोडा) = NaHCO₃ | Washing Soda (धोवन सोडा) = Na₂CO₃·10H₂O | Bleaching Powder = CaOCl₂.',
      'Mitochondria = Powerhouse (ऊर्जा गृह, ATP) | Ribosome = Protein synthesis | Lysosome = Suicidal bag (आत्महत्या की थैली).',
      'Fat-soluble vitamins (वसा में घुलनशील): A, D, E, K | Water-soluble (जल में घुलनशील): B & C.',
    ],
    examTraps: [
      'Universal Donor (सर्वदाता) = O− | Universal Recipient (सर्वग्राही) = AB+.',
      'Vit A → Night Blindness (रतौंधी) | Vit C → Scurvy (स्कर्वी) | Vit D → Rickets (रिकेट्स).',
    ],
    keywords: ['science', 'विज्ञान', 'physics', 'chemistry', 'biology', 'scattering', 'प्रकीर्णन', 'ph', 'mitochondria', 'माइटोकॉन्ड्रिया', 'vitamin', 'विटामिन', 'si unit', 'blood group'],
  },
  {
    id: 'gk_note_maths_reasoning',
    category: 'GK GS',
    subject: 'Maths & Reasoning / गणित व तर्कशक्ति',
    title: 'Maths & Reasoning Shortcut Formulas (गणित और तर्कशक्ति सूत्र)',
    sourceBook: 'BPSC / GK GS / Maths & Reasoning',
    summary:
      'Quick mental-math shortcuts and reasoning patterns for BPSC TRE Part II.\n(तेज गणना के सूत्र और रीजनिंग ट्रिक्स।)',
    keyPoints: [
      'Profit % (लाभ%) = ((SP − CP) / CP) × 100 | Loss % (हानि%) = ((CP − SP) / CP) × 100.',
      'a × b = HCF × LCM (पहली संख्या × दूसरी संख्या = म.स. × ल.स.)।',
      'km/h → m/s: multiply by 5/18 | m/s → km/h: multiply by 18/5.',
      'Simple Interest (साधारण ब्याज) = (P × R × T) / 100.',
      'Direction Sense: Net (North−South) and Net (East−West); distance = √(Δx² + Δy²).',
    ],
    formulaOrCode: 'a × b = HCF × LCM\nkm/h × (5/18) = m/s\nSeries: 2, 6, 12, 20, 30, 42  →  n(n+1)',
    examTraps: [
      'Always divide Profit % / Loss % by Cost Price (CP / क्रय मूल्य), NOT SP.',
    ],
    keywords: ['maths', 'गणित', 'reasoning', 'तर्कशक्ति', 'profit', 'लाभ', 'hcf', 'lcm', 'speed', 'चाल', 'km/h', 'series', 'श्रृंखला', 'direction'],
  },
  {
    id: 'gk_note_bihar_static',
    category: 'GK GS',
    subject: 'Bihar GK / बिहार सामान्य ज्ञान',
    title: 'Bihar Static GK & State Symbols (बिहार के राजकीय प्रतीक व तथ्य)',
    sourceBook: 'BPSC / GK GS / GK',
    summary:
      'Quick snapshot of Bihar’s official symbols, seats, and administrative structure.\n(बिहार के राजकीय प्रतीक, जिले एवं विधानसभा/लोकसभा सीटें।)',
    keyPoints: [
      'Capital: Patna | Bihar Diwas (बिहार दिवस): 22 March (1912 में बंगाल से अलग हुआ)।',
      'State Tree (राजकीय वृक्ष): Peepal (पीपल) | State Flower (पुष्प): Marigold (गेंदा).',
      'State Animal (पशु): Gaur (गौर / बैल) | State Bird (पक्षी): Sparrow (गौरैया).',
      '9 Divisions (प्रमंडल) | 38 Districts (जिले) | 40 Lok Sabha | 16 Rajya Sabha | 243 Vidhan Sabha | 75 Vidhan Parishad.',
    ],
    examTraps: [
      'Bihar Diwas = 22 March | Jharkhand Formation Day = 15 November 2000.',
    ],
    keywords: ['gk', 'bihar', 'बिहार', 'static', 'peepal', 'पीपल', 'gaur', 'sparrow', 'गौरैया', '22 march', 'districts', '38', '243', 'lok sabha', 'vidhan parishad'],
  },
];
