export interface Phrase {
  id: string;
  kn: string;
  rom: string;
  en: string;
  formal: string;
  tip: string;
}

export interface DialogueLine {
  speaker: string;
  kn: string;
  rom: string;
  en: string;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  ans: number;
}

export interface ReadingSection {
  topic: string;
  items: { kn: string; rom: string; en: string }[];
}

export interface DayLesson {
  day: number;
  week: number;
  phase: string;
  cefr: string;
  title: string;
  goal: string;
  identityBadge: string;
  grammarTip: string;
  phrases: Phrase[];
  dialogue: DialogueLine[];
  speakTarget: { kn: string; rom: string; en: string };
  reading?: ReadingSection;
  quiz: QuizQuestion[];
}

export interface SciencePillar {
  title: string;
  research: string;
  summary: string;
}

export const SCIENCE_FRAMEWORK: SciencePillar[] = [
  {
    "title": "1. Diglossia First: Spoken Bengaluru vs. Bookish Kannada",
    "research": "Ferguson (1959) Diglossia & Modern Dravidian Pedagogy",
    "summary": "Written Kannada (Granthika) differs sharply from everyday spoken Kannada (Vyavaharika). Textbooks teach 'Naanu maaduttene' (I do), but Bengaluru speakers say 'Naanu maadtini'. Learning spoken contractions first prevents sounding robotic and lets you understand real street speech immediately."
  },
  {
    "title": "2. German CEFR A1->A2 Communicative Sequence",
    "research": "Goethe-Institut / CEFR Action-Oriented Approach",
    "summary": "Like modern German A1 courses (e.g., Nicos Weg), you skip alphabet rote memorization at the start and immediately master high-frequency survival acts: Days 1-7 (Greetings, Polite Requests, Numbers, Autos), Days 8-14 (Food, Shopping, Time, Routine), Days 15-21 (Verb Engine: Present/Past/Future/Negation + Reading Unlock), Days 22-30 (Office, Landlord, Health, Storytelling, Fast Speech)."
  },
  {
    "title": "3. Krashen's Comprehensible Input (i+1) & Chunking",
    "research": "Stephen Krashen (1982) Input Hypothesis",
    "summary": "Your brain acquires grammar subconsciously from meaningful phrases just slightly above your level. Every day delivers 6-8 high-frequency sentence chunks plus a realistic Bengaluru dialogue—never isolated vocabulary lists."
  },
  {
    "title": "4. Shadowing + Pushed Output (Speak from Day 1)",
    "research": "Merrill Swain (1985) Output Hypothesis & Kadota Shadowing Research",
    "summary": "Passive tapping builds recognition, not speech. Every day requires listening at 0.72x slow speed, shadowing at 1.0x natural speed, and passing an active Speaking Gate before the day can be marked complete."
  },
  {
    "title": "5. Spaced Repetition (SM-2) + Atomic Habits 4 Laws",
    "research": "Ebbinghaus Forgetting Curve / Woźniak SM-2 / James Clear (2018)",
    "summary": "Cards reappear right before you forget (1d -> 3d -> 7d -> 14d). Visual 30-day mastery grids, a '2-Minute Minimum' streak-saver mode, and Identity Badges ('Day 7: Auto Pro') make showing up daily automatic."
  },
  {
    "title": "6. SOV Mental Bridge (Hindi / Gujarati Advantage)",
    "research": "Cross-Linguistic Transfer in Adult SLA",
    "summary": "Like Hindi and Gujarati, Kannada uses Subject-Object-Verb order ('I office-to go-will') and attaches postpositions to the end of nouns ('Mane-alli' = Ghar-mein / Ghar-ma). Using this structural bridge cuts grammar learning time in half."
  }
];

export const CURRICULUM: DayLesson[] = [
  {
    "day": 1,
    "week": 1,
    "phase": "Survival & Rapport",
    "cefr": "A1.1",
    "title": "Warm Greetings & Instant Rapport",
    "goal": "Greet anyone respectfully and introduce yourself as a Kannada learner.",
    "identityBadge": "Icebreaker",
    "grammarTip": "Default to 'Neevu' (polite You, like Hindi 'Aap' / Gujarati 'Tame'). Saying 'Kannada kalita idini' (I am learning Kannada) wins instant warmth everywhere in Bengaluru.",
    "phrases": [
      {
        "id": "d1p1",
        "kn": "ನಮಸ್ಕಾರ",
        "rom": "Na-mas-kā-ra",
        "en": "Hello / Respectful greetings",
        "formal": "ನಮಸ್ಕಾರ",
        "tip": "Universal polite greeting for any time of day."
      },
      {
        "id": "d1p2",
        "kn": "ಚೆನ್ನಾಗಿದ್ದೀರಾ?",
        "rom": "Chen-nā-gid-dī-rā?",
        "en": "Are you doing well? (How are you?)",
        "formal": "ನೀವು ಹೇಗಿದ್ದೀರಿ?",
        "tip": "The most natural everyday Bengaluru greeting."
      },
      {
        "id": "d1p3",
        "kn": "ಚೆನ್ನಾಗಿದ್ದೀನಿ, ನೀವು?",
        "rom": "Chen-nā-gid-dī-ni, nī-vu?",
        "en": "I'm doing well, and you?",
        "formal": "ಚೆನ್ನಾಗಿದ್ದೇನೆ",
        "tip": "Notice '-ini' replaces formal '-ene' in spoken Kannada."
      },
      {
        "id": "d1p4",
        "kn": "ನನ್ನ ಹೆಸರು ___",
        "rom": "Nan-na he-sa-ru ___",
        "en": "My name is ___",
        "formal": "ನನ್ನ ಹೆಸರು ___",
        "tip": "Nanna = My, Hesaru = Name."
      },
      {
        "id": "d1p5",
        "kn": "ನಾನು ಕನ್ನಡ ಕಲಿತಾ ಇದ್ದೀನಿ",
        "rom": "Nā-nu Kan-na-ḍa ka-li-tā id-dī-ni",
        "en": "I am learning Kannada",
        "formal": "ನಾನು ಕನ್ನಡ ಕಲಿಯುತ್ತಿದ್ದೇನೆ",
        "tip": "Way better than 'Kannada gottilla'! Locals love this."
      },
      {
        "id": "d1p6",
        "kn": "ತುಂಬಾ ಥ್ಯಾಂಕ್ಸ್ / ಧನ್ಯವಾದ",
        "rom": "Tum-bā thanks / Dhan-ya-vā-da",
        "en": "Thank you very much",
        "formal": "ಧನ್ಯವಾದಗಳು",
        "tip": "Tumba = very/a lot. Everyday speech often pairs 'Tumba thanks'."
      }
    ],
    "dialogue": [
      {
        "speaker": "Neighbor",
        "kn": "ನಮಸ್ಕಾರ! ಚೆನ್ನಾಗಿದ್ದೀರಾ?",
        "rom": "Namaskāra! Chennāgiddīrā?",
        "en": "Hello! Are you doing well?"
      },
      {
        "speaker": "You",
        "kn": "ನಮಸ್ಕಾರ! ಚೆನ್ನಾಗಿದ್ದೀನಿ, ನೀವು?",
        "rom": "Namaskāra! Chennāgiddīni, nīvu?",
        "en": "Hello! I'm well, and you?"
      },
      {
        "speaker": "Neighbor",
        "kn": "ನಾನು ಚೆನ್ನಾಗಿದ್ದೀನಿ. ಕನ್ನಡ ಚೆನ್ನಾಗಿ ಮಾತಾಡ್ತೀರಾ!",
        "rom": "Nānu chennāgiddīni. Kannaḍa chennāgi mātāḍtīrā!",
        "en": "I'm good. You speak Kannada well!"
      },
      {
        "speaker": "You",
        "kn": "ತುಂಬಾ ಥ್ಯಾಂಕ್ಸ್! ನಾನು ಕನ್ನಡ ಕಲಿತಾ ಇದ್ದೀನಿ.",
        "rom": "Tumbā thanks! Nānu Kannaḍa kalitā iddīni.",
        "en": "Thanks a lot! I am learning Kannada."
      }
    ],
    "speakTarget": {
      "kn": "ನಮಸ್ಕಾರ, ನಾನು ಕನ್ನಡ ಕಲಿತಾ ಇದ್ದೀನಿ",
      "rom": "Namaskāra, nānu Kannaḍa kalitā iddīni",
      "en": "Hello, I am learning Kannada"
    },
    "quiz": [
      {
        "q": "What is the most natural spoken way to say 'I am doing well' in Bengaluru?",
        "options": [
          "Chennāgiddīni",
          "Chennāgiddīrā",
          "Nanage gottilla",
          "Nanna hesaru"
        ],
        "ans": 0
      },
      {
        "q": "Which phrase earns instant goodwill instead of saying 'Kannada gottilla'?",
        "options": [
          "Nānu Kannaḍa kalitā iddīni",
          "Nīvu hōgi",
          "Eṣṭu āgutte",
          "Sakkare bēḍa"
        ],
        "ans": 0
      },
      {
        "q": "What does 'Tumbā' mean?",
        "options": [
          "A little",
          "Very / A lot",
          "Where",
          "Tomorrow"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 2,
    "week": 1,
    "phase": "Survival & Rapport",
    "cefr": "A1.1",
    "title": "Magic Polite Verbs (The '-i' Power Rule)",
    "goal": "Make polite requests instantly using 8 high-frequency imperative verbs.",
    "identityBadge": "Polite Speaker",
    "grammarTip": "Adding '-i' or '-ri' to a verb root creates an instant polite command ('Please do X'). Pair with 'Swalpa' (a little) to sound super courteous.",
    "phrases": [
      {
        "id": "d2p1",
        "kn": "ಬನ್ನಿ / ಕೂತ್ಕೊಳ್ಳಿ",
        "rom": "Ban-ni / Kūt-koḷ-ḷi",
        "en": "Please come / Please sit down",
        "formal": "ಬನ್ನಿ / ಕುಳಿತುಕೊಳ್ಳಿ",
        "tip": "Essential when welcoming guests or delivery folks."
      },
      {
        "id": "d2p2",
        "kn": "ಕೊಡಿ / ತಗೊಳ್ಳಿ",
        "rom": "Ko-ḍi / Ta-goḷ-ḷi",
        "en": "Please give / Please take",
        "formal": "ಕೊಡಿ / ತೆಗೆದುಕೊಳ್ಳಿ",
        "tip": "Use at every shop, darshini, and counter."
      },
      {
        "id": "d2p3",
        "kn": "ಹೇಳಿ / ಕೇಳಿ",
        "rom": "Hē-ḷi / Kē-ḷi",
        "en": "Please tell / Please ask (or listen)",
        "formal": "ಹೇಳಿ / ಕೇಳಿ",
        "tip": "Answering a phone call? Just say 'Hēḷi!' (Yes, tell me!)."
      },
      {
        "id": "d2p4",
        "kn": "ಸ್ವಲ್ಪ ವೈಟ್ ಮಾಡಿ",
        "rom": "Swal-pa wait mā-ḍi",
        "en": "Please wait a little",
        "formal": "ಸ್ವಲ್ಪ ಕಾಯಿರಿ",
        "tip": "Māḍi = please do. Works with almost any English verb!"
      },
      {
        "id": "d2p5",
        "kn": "ನೋಡಿ / ನಿಲ್ಲಿಸಿ",
        "rom": "Nō-ḍi / Nil-li-si",
        "en": "Please look / Please stop",
        "formal": "ನೋಡಿ / ನಿಲ್ಲಿಸಿ",
        "tip": "Use 'Illē nillisi' to stop an auto or cab."
      },
      {
        "id": "d2p6",
        "kn": "ಸ್ವಲ್ಪ ಸಹಾಯ ಮಾಡಿ",
        "rom": "Swal-pa sa-hā-ya mā-ḍi",
        "en": "Please help a little",
        "formal": "ದಯವಿಟ್ಟು ಸಹಾಯ ಮಾಡಿ",
        "tip": "Sahāya = help (or 'Swalpa help māḍi')."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ಸ್ವಲ್ಪ ಇಲ್ಲಿ ನೋಡಿ.",
        "rom": "Aṇṇā, swalpa illi nōḍi.",
        "en": "Brother, please look here a moment."
      },
      {
        "speaker": "Shopkeeper",
        "kn": "ಹೇಳಿ ಸರ್, ಏನು ಬೇಕು?",
        "rom": "Hēḷi sir, ēnu bēku?",
        "en": "Tell me sir, what do you need?"
      },
      {
        "speaker": "You",
        "kn": "ಒಂದು ನೀರು ಬಾಟಲ್ ಕೊಡಿ.",
        "rom": "Ondu nīru bāṭal koḍi.",
        "en": "Please give one water bottle."
      },
      {
        "speaker": "Shopkeeper",
        "kn": "ತಗೊಳ್ಳಿ, ಇಪ್ಪತ್ತು ರೂಪಾಯಿ.",
        "rom": "Tagoḷḷi, ippattu rūpāyi.",
        "en": "Please take it, twenty rupees."
      }
    ],
    "speakTarget": {
      "kn": "ಅಣ್ಣಾ, ಸ್ವಲ್ಪ ವೈಟ್ ಮಾಡಿ",
      "rom": "Aṇṇā, swalpa wait māḍi",
      "en": "Brother, please wait a little"
    },
    "quiz": [
      {
        "q": "How do you politely say 'Please take'?",
        "options": [
          "Koḍi",
          "Tagoḷḷi",
          "Hōgi",
          "Nillisi"
        ],
        "ans": 1
      },
      {
        "q": "What is the natural Kannada way to answer a phone call ('Yes, go ahead/tell me')?",
        "options": [
          "Hēḷi",
          "Banni",
          "Tinni",
          "Māḍi"
        ],
        "ans": 0
      },
      {
        "q": "What does 'Swalpa' mean?",
        "options": [
          "Fast",
          "A little / Please soften request",
          "Never",
          "Big"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 3,
    "week": 1,
    "phase": "Survival & Rapport",
    "cefr": "A1.1",
    "title": "Beku, Beda, Gottu, Illa (The Power 4)",
    "goal": "Express wants, refusals, knowledge, and confirmation in 90% of daily situations.",
    "identityBadge": "Decision Maker",
    "grammarTip": "Kannada uses the Dative subject 'Nanage' (To me) with Beku (want), Beda (don't want), and Gottu (know). Literally: 'To-me coffee is-wanted' (just like Hindi 'Mujhe coffee chahiye' / Gujarati 'Mane coffee joiye').",
    "phrases": [
      {
        "id": "d3p1",
        "kn": "ನನಗೆ ___ ಬೇಕು",
        "rom": "Na-na-ge ___ bē-ku",
        "en": "I want / need ___",
        "formal": "ನನಗೆ ___ ಬೇಕು",
        "tip": "Plug in any item: Nanage bill bēku, Nanage nīru bēku."
      },
      {
        "id": "d3p2",
        "kn": "ನನಗೆ ___ ಬೇಡ",
        "rom": "Na-na-ge ___ bē-ḍa",
        "en": "I don't want ___",
        "formal": "ನನಗೆ ___ ಬೇಡ",
        "tip": "Polite refusal: 'Sakkare bēḍa' (No sugar), 'Bag bēḍa' (No bag)."
      },
      {
        "id": "d3p3",
        "kn": "ನನಗೆ ಗೊತ್ತು / ಗೊತ್ತಿಲ್ಲ",
        "rom": "Na-na-ge got-tu / got-til-la",
        "en": "I know / I don't know",
        "formal": "ನನಗೆ ತಿಳಿದಿದೆ / ತಿಳಿದಿಲ್ಲ",
        "tip": "Add '-a' for a question: 'Nimage gottā?' (Do you know?)."
      },
      {
        "id": "d3p4",
        "kn": "ಗೊತ್ತಾಯ್ತು",
        "rom": "Got-tāy-tu",
        "en": "Got it / Understood!",
        "formal": "ತಿಳಿಯಿತು",
        "tip": "Use constantly to confirm directions or instructions."
      },
      {
        "id": "d3p5",
        "kn": "ಹೌದು / ಇಲ್ಲ / ಅಲ್ಲ",
        "rom": "Hau-du / Il-la / Al-la",
        "en": "Yes / No (not there) / No (is not)",
        "formal": "ಹೌದು / ಇಲ್ಲ / ಅಲ್ಲ",
        "tip": "Key rule: 'Illa' = doesn't exist/didn't happen. 'Alla' = wrong identity ('Idu nannadu alla' = This isn't mine)."
      },
      {
        "id": "d3p6",
        "kn": "ಪರವಾಗಿಲ್ಲ",
        "rom": "Pa-ra-vā-gil-la",
        "en": "No problem / It's okay",
        "formal": "ಪರವಾಗಿಲ್ಲ",
        "tip": "Warm, reassuring reply when someone apologizes."
      }
    ],
    "dialogue": [
      {
        "speaker": "Server",
        "kn": "ಸರ್, ಕಾಫಿ ಬೇಕಾ ಟೀ ಬೇಕಾ?",
        "rom": "Sir, kāfi bēkā ṭī bēkā?",
        "en": "Sir, do you want coffee or tea?"
      },
      {
        "speaker": "You",
        "kn": "ನನಗೆ ಫಿಲ್ಟರ್ ಕಾಫಿ ಬೇಕು. ಸಕ್ಕರೆ ಬೇಡ.",
        "rom": "Nanage filṭar kāfi bēku. Sakkare bēḍa.",
        "en": "I want filter coffee. No sugar."
      },
      {
        "speaker": "Server",
        "kn": "ಸ್ವಲ್ಪ ಲೇಟ್ ಆಗುತ್ತೆ, ಐದು ನಿಮಿಷ.",
        "rom": "Swalpa lēṭ āgutte, aidu nimiṣa.",
        "en": "It'll be a little late, five minutes."
      },
      {
        "speaker": "You",
        "kn": "ಪರವಾಗಿಲ್ಲ, ಗೊತ್ತಾಯ್ತು.",
        "rom": "Paravāgilla, gottāytu.",
        "en": "No problem, got it."
      }
    ],
    "speakTarget": {
      "kn": "ನನಗೆ ಕಾಫಿ ಬೇಕು, ಸಕ್ಕರೆ ಬೇಡ",
      "rom": "Nanage kāfi bēku, sakkare bēḍa",
      "en": "I want coffee, no sugar"
    },
    "quiz": [
      {
        "q": "Which word means 'Understood / Got it'?",
        "options": [
          "Gottilla",
          "Gottāytu",
          "Paravāgilla",
          "Bēḍa"
        ],
        "ans": 1
      },
      {
        "q": "When should you use 'Alla' instead of 'Illa'?",
        "options": [
          "To say an item is out of stock",
          "To deny an identity ('That is NOT my bag')",
          "To say 'Yes'",
          "To say 'No problem'"
        ],
        "ans": 1
      },
      {
        "q": "How do you say 'It's okay / No problem'?",
        "options": [
          "Paravāgilla",
          "Gottu",
          "Bēku",
          "Haudu"
        ],
        "ans": 0
      }
    ]
  },
  {
    "day": 4,
    "week": 1,
    "phase": "Survival & Rapport",
    "cefr": "A1.1",
    "title": "Numbers 0–20 & OTP Mastery",
    "goal": "Read out Uber/Namma Yatri OTPs, quantities, and small prices effortlessly.",
    "identityBadge": "OTP Ninja",
    "grammarTip": "Saying your 4-digit ride OTP in Kannada immediately builds trust with Bengaluru drivers. Focus on holding doubled consonants like 'tt' in 'hattu' (10) and 'ippattu' (20).",
    "phrases": [
      {
        "id": "d4p1",
        "kn": "ಸೊನ್ನೆ, ಒಂದು, ಎರಡು, ಮೂರು",
        "rom": "Son-ne (0), On-du (1), E-ra-ḍu (2), Mū-ru (3)",
        "en": "0, 1, 2, 3",
        "formal": "೦, ೧, ೨, ೩",
        "tip": "In fast speech 'Eradu' often sounds like 'Yeraḍu'."
      },
      {
        "id": "d4p2",
        "kn": "ನಾಲ್ಕು, ಐದು, ಆರು",
        "rom": "Nāl-ku (4), Ai-du (5), Ā-ru (6)",
        "en": "4, 5, 6",
        "formal": "೪, ೫, ೬",
        "tip": "Don't confuse Āru (6) with Yāru (Who?)."
      },
      {
        "id": "d4p3",
        "kn": "ಏಳು, ಎಂಟು, ಒಂಬತ್ತು, ಹತ್ತು",
        "rom": "Ē-ḷu (7), En-ṭu (8), Om-bat-tu (9), Hat-tu (10)",
        "en": "7, 8, 9, 10",
        "formal": "೭, ೮, ೯, ೧೦",
        "tip": "Ēḷu (7) is pronounced 'Yēḷu' in speech."
      },
      {
        "id": "d4p4",
        "kn": "ಹನ್ನೊಂದು, ಹನ್ನೆರಡು, ಹದಿನೈದು",
        "rom": "Han-non-du (11), Han-ne-ra-ḍu (12), Ha-di-nai-du (15)",
        "en": "11, 12, 15",
        "formal": "೧೧, ೧೨, ೧೫",
        "tip": "Teens start with 'Han-' (11-12) or 'Hadi-' (13-18)."
      },
      {
        "id": "d4p5",
        "kn": "ಇಪ್ಪತ್ತು / ಅರ್ಧ / ಇನ್ನೊಂದು",
        "rom": "Ip-pat-tu (20) / Ar-dha (half) / In-non-du (one more)",
        "en": "20 / Half / One more",
        "formal": "೨೦ / ಅರ್ಧ / ಇನ್ನೊಂದು",
        "tip": "'Innondu coffee kodi' = Give one more coffee!"
      },
      {
        "id": "d4p6",
        "kn": "ಓಟಿಪಿ ನಾಲ್ಕು ಎರಡು ಏಳು ಸೊನ್ನೆ",
        "rom": "OTP nāl-ku e-ra-ḍu ē-ḷu son-ne",
        "en": "OTP is 4-2-7-0",
        "formal": "OTP ೪೨೭೦",
        "tip": "Practice saying your own phone's last 4 digits aloud!"
      }
    ],
    "dialogue": [
      {
        "speaker": "Driver",
        "kn": "ಸರ್, ಓಟಿಪಿ ಹೇಳಿ.",
        "rom": "Sir, OTP hēḷi.",
        "en": "Sir, tell me the OTP."
      },
      {
        "speaker": "You",
        "kn": "ಐದು, ಮೂರು, ಒಂಬತ್ತು, ಎರಡು.",
        "rom": "Aidu, mūru, ombattu, eraḍu.",
        "en": "5, 3, 9, 2."
      },
      {
        "speaker": "Driver",
        "kn": "ಓಕೆ ಸರ್, ಕರೆಕ್ಟ್. ಹೊರಡೋಣ.",
        "rom": "Okay sir, correct. Horaḍōṇa.",
        "en": "Okay sir, correct. Let's leave."
      },
      {
        "speaker": "You",
        "kn": "ಸರಿ ಅಣ್ಣಾ, ಥ್ಯಾಂಕ್ಸ್.",
        "rom": "Sari aṇṇā, thanks.",
        "en": "Alright brother, thanks."
      }
    ],
    "speakTarget": {
      "kn": "ಒಂದು ಎರಡು ಮೂರು ನಾಲ್ಕು ಐದು",
      "rom": "Ondu eraḍu mūru nālku aidu",
      "en": "1, 2, 3, 4, 5"
    },
    "quiz": [
      {
        "q": "Which digits correspond to 'Aidu, Ēḷu, Ombattu, Sonne'?",
        "options": [
          "5-7-9-0",
          "4-6-8-0",
          "5-8-9-1",
          "6-7-9-0"
        ],
        "ans": 0
      },
      {
        "q": "How do you ask for 'One more'?",
        "options": [
          "Ardha",
          "Innondu",
          "Ippattu",
          "Hattu"
        ],
        "ans": 1
      },
      {
        "q": "What number is 'Hanneraḍu'?",
        "options": [
          "11",
          "12",
          "15",
          "20"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 5,
    "week": 1,
    "phase": "Survival & Rapport",
    "cefr": "A1.1",
    "title": "Numbers 30–1000 & Money/Prices",
    "goal": "Understand prices, negotiate politely, and handle UPI/cash payments.",
    "identityBadge": "Smart Buyer",
    "grammarTip": "Kannada tens follow a clean pattern ending in '-vattu' or '-battu': 30 Mūvattu, 40 Nalavattu, 50 Aivattu, 60 Aravattu, 70 Eppattu, 80 Embattu, 90 Tombattu, 100 Nūru.",
    "phrases": [
      {
        "id": "d5p1",
        "kn": "ಮೂವತ್ತು (30), ನಲವತ್ತು (40), ಐವತ್ತು (50)",
        "rom": "Mū-vat-tu, Na-la-vat-tu, Ai-vat-tu",
        "en": "30, 40, 50",
        "formal": "೩೦, ೪೦, ೫೦",
        "tip": "Aivattu (50) is the most common vegetable/auto note!"
      },
      {
        "id": "d5p2",
        "kn": "ಅರವತ್ತು (60), ಎಪ್ಪತ್ತು (70), ಎಂಬತ್ತು (80), ತೊಂಬತ್ತು (90)",
        "rom": "A-ra-vat-tu, Ep-pat-tu, Em-bat-tu, Tom-bat-tu",
        "en": "60, 70, 80, 90",
        "formal": "೬೦, ೭೦, ೮೦, ೯೦",
        "tip": "Notice 90 is Tombattu (9 = Ombattu)."
      },
      {
        "id": "d5p3",
        "kn": "ನೂರು (100), ಇನ್ನೂರು (200), ಐನೂರು (500), ಸಾವಿರ (1000)",
        "rom": "Nū-ru, In-nū-ru, Ai-nū-ru, Sā-vi-ra",
        "en": "100, 200, 500, 1000",
        "formal": "೧೦೦, ೨೦೦, ೫೦೦, ೧೦೦೦",
        "tip": "Nūru (100) + Aivattu (50) = Nūra aivattu (150)."
      },
      {
        "id": "d5p4",
        "kn": "ಎಷ್ಟು ಆಯ್ತು?",
        "rom": "Eṣ-ṭu āy-tu? (fast: Eṣ-ṭāy-tu?)",
        "en": "How much did it come to?",
        "formal": "ಎಷ್ಟು ಹಣ ಆಯಿತು?",
        "tip": "The #1 phrase at bakeries, shops, and autos."
      },
      {
        "id": "d5p5",
        "kn": "ಸ್ವಲ್ಪ ಕಮ್ಮಿ ಮಾಡಿ",
        "rom": "Swal-pa kam-mi mā-ḍi",
        "en": "Please reduce the price a little",
        "formal": "ಬೆಲೆ ಸ್ವಲ್ಪ ಕಡಿಮೆ ಮಾಡಿ",
        "tip": "Kammi = less; Jāsti = more/too much ('Tumbā jāsti āytu!')."
      },
      {
        "id": "d5p6",
        "kn": "ಸ್ಕ್ಯಾನರ್ ತೋರಿಸ್ತೀರಾ? / ಚೇಂಜ್ ಇದೆಯಾ?",
        "rom": "Scanner tō-ris-tī-rā? / Change i-de-yā?",
        "en": "Will you show the QR scanner? / Do you have change?",
        "formal": "ಚಿಲ್ಲರೆ ಇದೆಯೇ?",
        "tip": "Chillare = loose change. 'Ideyā?' = Is it there?"
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ಟೊಮೆಟೊ ಕೆಜಿ ಎಷ್ಟು?",
        "rom": "Aṇṇā, tomato KG eṣṭu?",
        "en": "Brother, how much is a kg of tomatoes?"
      },
      {
        "speaker": "Vendor",
        "kn": "ಅರವತ್ತು ರೂಪಾಯಿ ಸರ್.",
        "rom": "Aravattu rūpāyi sir.",
        "en": "Sixty rupees sir."
      },
      {
        "speaker": "You",
        "kn": "ತುಂಬಾ ಜಾಸ್ತಿ ಆಯ್ತು! ಐವತ್ತು ಮಾಡಿ.",
        "rom": "Tumbā jāsti āytu! Aivattu māḍi.",
        "en": "That's too much! Make it fifty."
      },
      {
        "speaker": "Vendor",
        "kn": "ಸರಿ ಸರ್, ತಗೊಳ್ಳಿ. ಸ್ಕ್ಯಾನರ್ ಇಲ್ಲೇ ಇದೆ.",
        "rom": "Sari sir, tagoḷḷi. Scanner illē ide.",
        "en": "Okay sir, take it. The QR scanner is right here."
      }
    ],
    "speakTarget": {
      "kn": "ಎಷ್ಟು ಆಯ್ತು? ಸ್ವಲ್ಪ ಕಮ್ಮಿ ಮಾಡಿ",
      "rom": "Eṣṭu āytu? Swalpa kammi māḍi",
      "en": "How much is it? Please reduce a bit"
    },
    "quiz": [
      {
        "q": "What price is 'Nūra aivattu rūpāyi'?",
        "options": [
          "₹140",
          "₹150",
          "₹250",
          "₹500"
        ],
        "ans": 1
      },
      {
        "q": "How do you say 'Too expensive / Too much'?",
        "options": [
          "Tumbā kammi",
          "Tumbā jāsti āytu",
          "Paravāgilla",
          "Chillare illa"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Aivattu' mean?",
        "options": [
          "40",
          "50",
          "60",
          "80"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 6,
    "week": 1,
    "phase": "Survival & Rapport",
    "cefr": "A1.1",
    "title": "Question Words & Instant Curiosity",
    "goal": "Ask What, Where, When, Who, Why, How, and How Much naturally.",
    "identityBadge": "Curious Explorer",
    "grammarTip": "Kannada question words start with 'Ē-' or 'Yā-'. Just like Hindi/Gujarati, the question word stays right before the verb ('Idu ēnu?' = Yeh kya hai? / Aa shu chhe?).",
    "phrases": [
      {
        "id": "d6p1",
        "kn": "ಇದು ಏನು? / ಏನು ವಿಷಯ?",
        "rom": "I-du ē-nu? / Ē-nu vi-ṣa-ya?",
        "en": "What is this? / What's the matter (what's up)?",
        "formal": "ಇದು ಏನು?",
        "tip": "Idu = this, Adu = that."
      },
      {
        "id": "d6p2",
        "kn": "___ ಎಲ್ಲಿ ಇದೆ?",
        "rom": "___ el-li i-de?",
        "en": "Where is ___?",
        "formal": "___ ಎಲ್ಲಿ ಇದೆ?",
        "tip": "Example: 'Metro station elli ide?'"
      },
      {
        "id": "d6p3",
        "kn": "ಯಾವಾಗ ಬರ್ತೀರಾ?",
        "rom": "Yā-vā-ga bar-tī-rā?",
        "en": "When will you come?",
        "formal": "ಯಾವಾಗ ಬರುತ್ತೀರಿ?",
        "tip": "Yāvāga = when."
      },
      {
        "id": "d6p4",
        "kn": "ಅವರು ಯಾರು?",
        "rom": "A-va-ru yā-ru?",
        "en": "Who is that (respectful)?",
        "formal": "ಅವರು ಯಾರು?",
        "tip": "Yāru = who. Avaru = polite he/she/they."
      },
      {
        "id": "d6p5",
        "kn": "ಯಾಕೆ? ಏನಾಯ್ತು?",
        "rom": "Yā-ke? Ē-nāy-tu?",
        "en": "Why? What happened?",
        "formal": "ಏಕೆ? ಏನಾಯಿತು?",
        "tip": "Ēnu + āytu merges into 'Ēnāytu?' in natural speech!"
      },
      {
        "id": "d6p6",
        "kn": "ಹೇಗೆ ಹೋಗ್ಬೇಕು?",
        "rom": "Hē-ge hōg-bē-ku?",
        "en": "How should I go?",
        "formal": "ಹೇಗೆ ಹೋಗಬೇಕು?",
        "tip": "Hēge = how. Verb + bēku = should/need to."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ಇಲ್ಲಿ ಹತ್ತಿರ ಮೆಡಿಕಲ್ ಶಾಪ್ ಎಲ್ಲಿ ಇದೆ?",
        "rom": "Aṇṇā, illi hattira medical shop elli ide?",
        "en": "Brother, where is a medical shop nearby?"
      },
      {
        "speaker": "Local",
        "kn": "ಮುಂದೆ ಹೋಗಿ, ಬಲಕ್ಕೆ ಇದೆ.",
        "rom": "Munde hōgi, balakke ide.",
        "en": "Go ahead, it's on the right."
      },
      {
        "speaker": "You",
        "kn": "ಯಾವಾಗ ಓಪನ್ ಆಗುತ್ತೆ?",
        "rom": "Yāvāga open āgutte?",
        "en": "When does it open?"
      },
      {
        "speaker": "Local",
        "kn": "ಈಗ ಓಪನ್ ಇದೆ, ಹೋಗಿ.",
        "rom": "Īga open ide, hōgi.",
        "en": "It's open now, go ahead."
      }
    ],
    "speakTarget": {
      "kn": "ಮೆಟ್ರೋ ಸ್ಟೇಷನ್ ಎಲ್ಲಿ ಇದೆ?",
      "rom": "Meṭrō sṭēṣan elli ide?",
      "en": "Where is the Metro station?"
    },
    "quiz": [
      {
        "q": "What does 'Ēnāytu?' mean?",
        "options": [
          "Where is it?",
          "What happened?",
          "When are you coming?",
          "Who is there?"
        ],
        "ans": 1
      },
      {
        "q": "Match 'Where' and 'When' in Kannada:",
        "options": [
          "Elli / Yāvāga",
          "Yāke / Hēge",
          "Yāru / Ēnu",
          "Eṣṭu / Elli"
        ],
        "ans": 0
      },
      {
        "q": "How do you ask 'How should I go?'",
        "options": [
          "Elli hōgbēku?",
          "Hēge hōgbēku?",
          "Yāke hōgbēku?",
          "Yāru hōgbēku?"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 7,
    "week": 1,
    "phase": "Survival & Rapport",
    "cefr": "A1.1",
    "title": "Bengaluru Auto & Directions Mastery",
    "goal": "Book, direct, negotiate, and finish any auto/cab ride completely in Kannada.",
    "identityBadge": "Auto & Directions Pro",
    "grammarTip": "Attach '-ge' (to) directly to any place name with NO space: 'Indiranagar-ge', 'Airport-ge', 'Mane-ge' (to home). Never separate postpositions!",
    "phrases": [
      {
        "id": "d7p1",
        "kn": "___-ಗೆ ಹೋಗ್ಬೇಕು, ಬರ್ತೀರಾ?",
        "rom": "___-ge hōg-bē-ku, bar-tī-rā?",
        "en": "I need to go to ___, will you come?",
        "formal": "___-ಗೆ ಹೋಗಬೇಕು, ಬರುತ್ತೀರಾ?",
        "tip": "Attach '-ge' directly to the destination."
      },
      {
        "id": "d7p2",
        "kn": "ನೇರವಾಗಿ ಹೋಗಿ",
        "rom": "Nē-ra-vā-gi hō-gi",
        "en": "Go straight",
        "formal": "ನೇರವಾಗಿ ಹೋಗಿ",
        "tip": "Short spoken form: 'Nēra hōgi'."
      },
      {
        "id": "d7p3",
        "kn": "ಬಲಕ್ಕೆ ತಿರುಗಿ / ಎಡಕ್ಕೆ ತಿರುಗಿ",
        "rom": "Ba-lak-ke ti-ru-gi / E-ḍak-ke ti-ru-gi",
        "en": "Turn right / Turn left",
        "formal": "ಬಲಕ್ಕೆ / ಎಡಕ್ಕೆ ತಿರುಗಿ",
        "tip": "Memory trick: Bala = power/right hand; Eḍa = left."
      },
      {
        "id": "d7p4",
        "kn": "ಮುಂದೆ ಯು-ಟರ್ನ್ ಮಾಡಿ, ಇಲ್ಲೇ ನಿಲ್ಲಿಸಿ",
        "rom": "Mun-de U-turn mā-ḍi, il-lē nil-li-si",
        "en": "Take a U-turn ahead, stop right here",
        "formal": "ಮುಂದೆ ತಿರುಗಿ ಇಲ್ಲಿ ನಿಲ್ಲಿಸಿ",
        "tip": "'Illē' (with long ē) = right here!"
      },
      {
        "id": "d7p5",
        "kn": "ಸ್ವಲ್ಪ ನಿಧಾನವಾಗಿ ಓಡಿಸಿ",
        "rom": "Swal-pa ni-dhā-na-vā-gi ō-ḍi-si",
        "en": "Please drive a little slowly",
        "formal": "ನಿಧಾನವಾಗಿ ಚಲಾಯಿಸಿ",
        "tip": "Spoken alternative: 'Swalpa mellage hōgi'."
      },
      {
        "id": "d7p6",
        "kn": "ಎಷ್ಟು ಟೈಮ್ ಆಗುತ್ತೆ?",
        "rom": "Eṣ-ṭu time ā-gut-te?",
        "en": "How much time will it take?",
        "formal": "ಎಷ್ಟು ಸಮಯ ಆಗುತ್ತದೆ?",
        "tip": "Works for traffic, food prep, or deliveries."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ಕೋರಮಂಗಲಗೆ ಹೋಗ್ಬೇಕು. ಬರ್ತೀರಾ?",
        "rom": "Aṇṇā, Kōramangalage hōgbēku. Bartīrā?",
        "en": "Brother, I need to go to Koramangala. Will you come?"
      },
      {
        "speaker": "Driver",
        "kn": "ಬರ್ತೀನಿ ಸರ್, ಮೀಟರ್ ಮೇಲೆ ಇಪ್ಪತ್ತು ಎಕ್ಸ್ಟ್ರಾ.",
        "rom": "Bartīni sir, meter mēle ippattu extra.",
        "en": "I'll come sir, twenty extra over the meter."
      },
      {
        "speaker": "You",
        "kn": "ಸರಿ, ನೇರವಾಗಿ ಹೋಗಿ, ಮುಂದೆ ಬಲಕ್ಕೆ ತಿರುಗಿ.",
        "rom": "Sari, nēravāgi hōgi, munde balakke tirugi.",
        "en": "Okay, go straight, then turn right ahead."
      },
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ಆ ಗೇಟ್ ಹತ್ತಿರ ಇಲ್ಲೇ ನಿಲ್ಲಿಸಿ!",
        "rom": "Aṇṇā, ā gate hattira illē nillisi!",
        "en": "Brother, stop right here near that gate!"
      }
    ],
    "speakTarget": {
      "kn": "ನೇರವಾಗಿ ಹೋಗಿ, ಮುಂದೆ ಬಲಕ್ಕೆ ತಿರುಗಿ, ಇಲ್ಲೇ ನಿಲ್ಲಿಸಿ",
      "rom": "Nēravāgi hōgi, munde balakke tirugi, illē nillisi",
      "en": "Go straight, turn right ahead, stop right here"
    },
    "quiz": [
      {
        "q": "Which phrase means 'Turn left'?",
        "options": [
          "Balakke tirugi",
          "Eḍakke tirugi",
          "Nēravāgi hōgi",
          "Illē nillisi"
        ],
        "ans": 1
      },
      {
        "q": "How do you say 'I need to go to Whitefield'?",
        "options": [
          "Whitefield-alli hōgbēku",
          "Whitefield-ge hōgbēku",
          "Whitefield-inda hōgbēku",
          "Whitefield bēḍa"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Swalpa mellage hōgi' ask the driver to do?",
        "options": [
          "Go faster",
          "Drive slowly",
          "Turn on AC",
          "Stop immediately"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 8,
    "week": 2,
    "phase": "Daily Bengaluru Life",
    "cefr": "A1.2",
    "title": "Darshinis, Coffee & Ordering Food",
    "goal": "Order breakfast, filter coffee, customize spice/sugar, and compliment the food.",
    "identityBadge": "Darshini Regular",
    "grammarTip": "'Ūṭa āytā?' (Did you have your meal?) is Bengaluru's warm equivalent of 'How are you?'. Reply 'Āytu, nimdu?' (Done, and yours?).",
    "phrases": [
      {
        "id": "d8p1",
        "kn": "ಊಟ ಆಯ್ತಾ? / ತಿಂಡಿ ಆಯ್ತಾ?",
        "rom": "Ū-ṭa āy-tā? / Tin-ḍi āy-tā?",
        "en": "Had lunch/dinner? / Had breakfast/snacks?",
        "formal": "ಊಟ ಆಯಿತೇ?",
        "tip": "Ūṭa = full meal; Tinḍi = breakfast/tiffin."
      },
      {
        "id": "d8p2",
        "kn": "ಒಂದು ಮಸಾಲೆ ದೋಸೆ, ಒಂದು ಕಾಫಿ ಕೊಡಿ",
        "rom": "On-du ma-sā-le dō-se, on-du kā-fi ko-ḍi",
        "en": "Give one masala dosa and one coffee",
        "formal": "ದಯವಿಟ್ಟು ಕೊಡಿ",
        "tip": "Swap 'ondu' with 'eraḍu' (2) or 'mūru' (3)."
      },
      {
        "id": "d8p3",
        "kn": "ಖಾರ ಕಮ್ಮಿ ಮಾಡಿ / ಬಿಸಿ ಬಿಸಿ ಕೊಡಿ",
        "rom": "Khā-ra kam-mi mā-ḍi / Bi-si bi-si ko-ḍi",
        "en": "Make it less spicy / Give it piping hot",
        "formal": "ಖಾರ ಕಡಿಮೆ ಇರಲಿ",
        "tip": "Bisi = hot, Taṇṇage = cold, Sihi = sweet, Uppu = salt."
      },
      {
        "id": "d8p4",
        "kn": "ಇಲ್ಲೇ ತಿನ್ನೋದು / ಪಾರ್ಸೆಲ್ ಕೊಡಿ",
        "rom": "Il-lē tin-nō-du / Parcel ko-ḍi",
        "en": "Dine-in (eating right here) / Give takeaway",
        "formal": "ಇಲ್ಲೇ ತಿನ್ನುತ್ತೇನೆ",
        "tip": "Essential at every Bengaluru counter!"
      },
      {
        "id": "d8p5",
        "kn": "ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ / ರುಚಿಯಾಗಿದೆ",
        "rom": "Tum-bā chen-nā-gi-de / Ru-chi-yā-gi-de",
        "en": "It's very good / It's delicious",
        "formal": "ತುಂಬಾ ರುಚಿಯಾಗಿದೆ",
        "tip": "Chennāgide works for food, weather, clothes, and movies."
      },
      {
        "id": "d8p6",
        "kn": "ಕುಡಿಯೋಕೆ ನೀರು ಕೊಡಿ / ಬಿಲ್ ಕೊಡಿ",
        "rom": "Ku-ḍi-yō-ke nī-ru ko-ḍi / Bill ko-ḍi",
        "en": "Give drinking water / Give the bill",
        "formal": "ಕುಡಿಯಲು ನೀರು ಕೊಡಿ",
        "tip": "Kuḍiyōke = for drinking (spoken form of kuḍiyalu)."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ಎರಡು ಇಡ್ಲಿ ವಡೆ, ಒಂದು ಫಿಲ್ಟರ್ ಕಾಫಿ ಕೊಡಿ.",
        "rom": "Aṇṇā, eraḍu iḍli vaḍe, ondu filṭar kāfi koḍi.",
        "en": "Brother, give two idli vada and one filter coffee."
      },
      {
        "speaker": "Counter",
        "kn": "ಇಲ್ಲೇ ತಿನ್ನೋದಾ ಪಾರ್ಸೆಲ್ ಆ?",
        "rom": "Illē tinnōdā parcel ā?",
        "en": "Eating here or parcel?"
      },
      {
        "speaker": "You",
        "kn": "ಇಲ್ಲೇ ತಿನ್ನೋದು. ಚಟ್ನಿ ಸ್ವಲ್ಪ ಜಾಸ್ತಿ ಹಾಕಿ, ಖಾರ ಕಮ್ಮಿ.",
        "rom": "Illē tinnōdu. Chaṭni swalpa jāsti hāki, khāra kammi.",
        "en": "Eating here. Put a little extra chutney, less spicy."
      },
      {
        "speaker": "You",
        "kn": "ಕಾಫಿ ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ! ಎಷ್ಟು ಆಯ್ತು?",
        "rom": "Kāfi tumbā chennāgide! Eṣṭu āytu?",
        "en": "The coffee is super good! How much?"
      }
    ],
    "speakTarget": {
      "kn": "ಖಾರ ಕಮ್ಮಿ ಮಾಡಿ, ಬಿಸಿ ಬಿಸಿ ಕೊಡಿ",
      "rom": "Khāra kammi māḍi, bisi bisi koḍi",
      "en": "Make it less spicy, give it hot"
    },
    "quiz": [
      {
        "q": "What is the difference between 'Tinḍi' and 'Ūṭa'?",
        "options": [
          "Tinḍi is breakfast/snacks, Ūṭa is a full meal",
          "Tinḍi is spicy, Ūṭa is sweet",
          "Tinḍi is water, Ūṭa is coffee",
          "They are opposites of hot and cold"
        ],
        "ans": 0
      },
      {
        "q": "How do you compliment delicious food?",
        "options": [
          "Khāra jāsti",
          "Tumbā ruchiyāgide",
          "Taṇṇage ide",
          "Parcel bēḍa"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Bisi' mean?",
        "options": [
          "Cold",
          "Hot",
          "Sweet",
          "Salty"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 9,
    "week": 2,
    "phase": "Daily Bengaluru Life",
    "cefr": "A1.2",
    "title": "Groceries, Markets & Freshness",
    "goal": "Shop at local vegetable carts, kirana stores, and fruit stalls confidently.",
    "identityBadge": "Market Negotiator",
    "grammarTip": "Use 'Idu' (this) and 'Adu' (that) + 'Olleyadu' (good one) or 'Fresh idiyā?' (is it fresh?) to pick produce cleanly.",
    "phrases": [
      {
        "id": "d9p1",
        "kn": "ಅರ್ಧ ಕೆಜಿ / ಕಾಲು ಕೆಜಿ ಕೊಡಿ",
        "rom": "Ar-dha KG / Kā-lu KG ko-ḍi",
        "en": "Give half a kg / quarter kg (250g)",
        "formal": "ಅರ್ಧ / ಕಾಲು ಕೆಜಿ ಕೊಡಿ",
        "tip": "Kālu = 1/4, Ardha = 1/2, Mukkālu = 3/4."
      },
      {
        "id": "d9p2",
        "kn": "ಈರುಳ್ಳಿ, ಆಲೂಗಡ್ಡೆ, ಹಸಿಮೆಣಸಿನಕಾಯಿ",
        "rom": "Ī-ruḷ-ḷi, Ā-lū-gaḍ-ḍe, Ha-si-me-ṇa-si-na-kā-yi",
        "en": "Onion, Potato, Green Chili",
        "formal": "ತರಕಾರಿಗಳು",
        "tip": "Tarkāri = vegetables; Haṇṇu = fruit."
      },
      {
        "id": "d9p3",
        "kn": "ಫ್ರೆಶ್ ಇದೆಯಾ? ಒಳ್ಳೇದು ನೋಡಿ ಹಾಕಿ",
        "rom": "Fresh i-de-yā? Oḷ-ḷē-du nō-ḍi hā-ki",
        "en": "Is it fresh? Please pick good ones and put them in",
        "formal": "ತಾಜಾ ಇದೆಯೇ? ಒಳ್ಳೆಯದು ಹಾಕಿ",
        "tip": "Hāki = put/pour (polite)."
      },
      {
        "id": "d9p4",
        "kn": "ಕೊತ್ತಂಬರಿ ಸೊಪ್ಪು ಸ್ವಲ್ಪ ಹಾಕಿ",
        "rom": "Kot-tam-ba-ri sop-pu swal-pa hā-ki",
        "en": "Put a little coriander leaves",
        "formal": "ಕೊತ್ತಂಬರಿ ಸೊಪ್ಪು ಕೊಡಿ",
        "tip": "Soppu = leafy greens; Karibēvu = curry leaves."
      },
      {
        "id": "d9p5",
        "kn": "ಇದು ಹಣ್ಣಾಗಿದೆಯಾ?",
        "rom": "I-du haṇ-ṇā-gi-de-yā?",
        "en": "Is this ripe?",
        "formal": "ಇದು ಹಣ್ಣಾಗಿದೆಯೇ?",
        "tip": "Kāyi = raw/unripe; Haṇṇu = ripe fruit."
      },
      {
        "id": "d9p6",
        "kn": "ಬೇರೆ ತೋರಿಸಿ / ಇಷ್ಟು ಸಾಕು",
        "rom": "Bē-re tō-ri-si / Iṣ-ṭu sā-ku",
        "en": "Show another one / This much is enough",
        "formal": "ಬೇರೆ ತೋರಿಸಿ / ಇಷ್ಟು ಸಾಕು",
        "tip": "Sāku = enough! Super useful at meals & shops."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಕ್ಕಾ, ಅರ್ಧ ಕೆಜಿ ಈರುಳ್ಳಿ, ಕಾಲು ಕೆಜಿ ಬೀನ್ಸ್ ಕೊಡಿ.",
        "rom": "Akkā, ardha KG īruḷḷi, kālu KG beans koḍi.",
        "en": "Sister, give half kg onion and quarter kg beans."
      },
      {
        "speaker": "Vendor",
        "kn": "ತಗೊಳ್ಳಿ, ಬೇರೆ ಏನು ಬೇಕು?",
        "rom": "Tagoḷḷi, bēre ēnu bēku?",
        "en": "Take it, what else do you need?"
      },
      {
        "speaker": "You",
        "kn": "ಸ್ವಲ್ಪ ಕೊತ್ತಂಬರಿ ಸೊಪ್ಪು ಹಾಕಿ. ಇಷ್ಟು ಸಾಕು.",
        "rom": "Swalpa kottambari soppu hāki. Iṣṭu sāku.",
        "en": "Put some coriander leaves. This much is enough."
      },
      {
        "speaker": "You",
        "kn": "ಒಟ್ಟು ಎಷ್ಟು ಆಯ್ತು?",
        "rom": "Oṭṭu eṣṭu āytu?",
        "en": "How much is the total?"
      }
    ],
    "speakTarget": {
      "kn": "ಒಳ್ಳೇದು ನೋಡಿ ಹಾಕಿ, ಇಷ್ಟು ಸಾಕು",
      "rom": "Oḷḷēdu nōḍi hāki, iṣṭu sāku",
      "en": "Pick good ones and put them, this much is enough"
    },
    "quiz": [
      {
        "q": "What weight is 'Kālu KG'?",
        "options": [
          "100g",
          "250g (quarter kg)",
          "500g (half kg)",
          "750g"
        ],
        "ans": 1
      },
      {
        "q": "How do you say 'This much is enough'?",
        "options": [
          "Iṣṭu sāku",
          "Innondu bēku",
          "Bēre tōrisi",
          "Tumbā jāsti"
        ],
        "ans": 0
      },
      {
        "q": "What is 'Īruḷḷi'?",
        "options": [
          "Potato",
          "Tomato",
          "Onion",
          "Coriander"
        ],
        "ans": 2
      }
    ]
  },
  {
    "day": 10,
    "week": 2,
    "phase": "Daily Bengaluru Life",
    "cefr": "A1.2",
    "title": "Time, Days & Scheduling",
    "goal": "Tell time, talk about today/tomorrow/yesterday, and schedule plans.",
    "identityBadge": "Timekeeper",
    "grammarTip": "Kannada clock time uses 'Gaṇṭe' (hour/o'clock) + '-ge' (at): 'Eṇṭu gaṇṭege' = At 8 o'clock. 'Hattu-vare' = 10:30 ('-vare' = half past!).",
    "phrases": [
      {
        "id": "d10p1",
        "kn": "ಈಗ ಟೈಮ್ ಎಷ್ಟು ಆಯ್ತು?",
        "rom": "Ī-ga time eṣ-ṭu āy-tu?",
        "en": "What time is it right now?",
        "formal": "ಈಗ ಸಮಯ ಎಷ್ಟು?",
        "tip": "Īga = now; Āmēle = later/afterwards."
      },
      {
        "id": "d10p2",
        "kn": "ಬೆಳಿಗ್ಗೆ, ಮಧ್ಯಾಹ್ನ, ಸಂಜೆ, ರಾತ್ರಿ",
        "rom": "Be-ḷig-ge, Ma-dhyāh-na, San-je, Rā-tri",
        "en": "Morning, Afternoon, Evening, Night",
        "formal": "ಬೆಳಿಗ್ಗೆ / ರಾತ್ರಿ",
        "tip": "Morning 9 = 'Beḷigge ombattu gaṇṭe'."
      },
      {
        "id": "d10p3",
        "kn": "ಇವತ್ತು, ನಾಳೆ, ನೆನ್ನೆ",
        "rom": "I-vat-tu (today), Nā-ḷe (tomorrow), Nen-ne (yesterday)",
        "en": "Today, Tomorrow, Yesterday",
        "formal": "ಇಂದು, ನಾಳೆ, ನಿನ್ನೆ",
        "tip": "Nāḍiddu = day after tomorrow; Monne = day before yesterday."
      },
      {
        "id": "d10p4",
        "kn": "ಒಂಬತ್ತುವರೆ ಗಂಟೆಗೆ ಸಿಗೋಣ",
        "rom": "Om-bat-tu-va-re gaṇ-ṭe-ge si-gō-ṇa",
        "en": "Let's meet at 9:30",
        "formal": "ಒಂಬತ್ತುವರೆ ಗಂಟೆಗೆ ಭೇಟಿಯಾಗೋಣ",
        "tip": "'-ōṇa' on any verb means 'Let's...!' (Hōgōṇa = Let's go!)."
      },
      {
        "id": "d10p5",
        "kn": "ಹತ್ತು ನಿಮಿಷದಲ್ಲಿ ಬರ್ತೀನಿ",
        "rom": "Hat-tu ni-mi-ṣa-dal-li bar-tī-ni",
        "en": "I will come in ten minutes",
        "formal": "ಹತ್ತು ನಿಮಿಷದಲ್ಲಿ ಬರುತ್ತೇನೆ",
        "tip": "'-alli' = in/at. Nimiṣa = minute."
      },
      {
        "id": "d10p6",
        "kn": "ನಾಳೆ ಬೇಗ ಬನ್ನಿ",
        "rom": "Nā-ḷe bē-ga ban-ni",
        "en": "Please come early tomorrow",
        "formal": "ನಾಳೆ ಬೇಗ ಬನ್ನಿ",
        "tip": "Bēga = early/fast; Taḍa = late."
      }
    ],
    "dialogue": [
      {
        "speaker": "Friend",
        "kn": "ಇವತ್ತು ಸಂಜೆ ಫ್ರೀ ಇದ್ದೀರಾ?",
        "rom": "Ivattu sanje free iddīrā?",
        "en": "Are you free this evening?"
      },
      {
        "speaker": "You",
        "kn": "ಇವತ್ತು ಸ್ವಲ್ಪ ಬ್ಯುಸಿ. ನಾಳೆ ಬೆಳಿಗ್ಗೆ ಸಿಗೋಣವಾ?",
        "rom": "Ivattu swalpa busy. Nāḷe beḷigge sigōṇavā?",
        "en": "Today I'm a bit busy. Shall we meet tomorrow morning?"
      },
      {
        "speaker": "Friend",
        "kn": "ಸರಿ, ಹತ್ತುವರೆ ಗಂಟೆಗೆ ಕಾಫಿಗೆ ಸಿಗೋಣ.",
        "rom": "Sari, hattuvare gaṇṭege kāfige sigōṇa.",
        "en": "Okay, let's meet at 10:30 for coffee."
      },
      {
        "speaker": "You",
        "kn": "ಪಕ್ಕಾ! ನಾನು ಟೈಮ್‌ಗೆ ಬರ್ತೀನಿ.",
        "rom": "Pakkā! Nānu time-ge bartīni.",
        "en": "Confirmed! I'll come on time."
      }
    ],
    "speakTarget": {
      "kn": "ನಾಳೆ ಸಂಜೆ ಆರು ಗಂಟೆಗೆ ಸಿಗೋಣ",
      "rom": "Nāḷe sanje āru gaṇṭege sigōṇa",
      "en": "Let's meet tomorrow evening at 6 o'clock"
    },
    "quiz": [
      {
        "q": "What time is 'Ēḷuvare gaṇṭe'?",
        "options": [
          "7:00",
          "7:15",
          "7:30",
          "8:30"
        ],
        "ans": 2
      },
      {
        "q": "Match Today / Tomorrow / Yesterday:",
        "options": [
          "Ivattu / Nāḷe / Nenne",
          "Nenne / Ivattu / Nāḷe",
          "Īga / Āmēle / Bēga",
          "Beḷigge / Sanje / Rātri"
        ],
        "ans": 0
      },
      {
        "q": "What does adding '-ōṇa' to a verb mean (e.g., 'Hōgōṇa')?",
        "options": [
          "I went",
          "Don't go",
          "Let's go!",
          "Please go"
        ],
        "ans": 2
      }
    ]
  },
  {
    "day": 11,
    "week": 2,
    "phase": "Daily Bengaluru Life",
    "cefr": "A1.2",
    "title": "Pronouns, Family & Respectful Titles",
    "goal": "Address people warmly (Anna, Akka, Sir, Aunty) and talk about family & friends.",
    "identityBadge": "Community Member",
    "grammarTip": "Kannada has 3rd-person respect built in: 'Avanu' (he, casual), 'Avaḷu' (she, casual), and 'Avaru' (respectful he/she OR plural they). When in doubt, use 'Avaru'!",
    "phrases": [
      {
        "id": "d11p1",
        "kn": "ನಾನು, ನಾವು, ನೀವು, ಅವರು",
        "rom": "Nā-nu (I), Nā-vu (We), Nī-vu (You-polite), A-va-ru (They/Respected)",
        "en": "I, We, You (polite), They/He/She (polite)",
        "formal": "ನಾನು, ನಾವು, ನೀವು, ಅವರು",
        "tip": "Possessives: Nanna (my), Namma (our), Nimma (your), Avara (their)."
      },
      {
        "id": "d11p2",
        "kn": "ಅಣ್ಣಾ / ಅಕ್ಕಾ",
        "rom": "Aṇ-ṇā (elder brother) / Ak-kā (elder sister)",
        "en": "Brother / Sister (warm everyday address)",
        "formal": "ಅಣ್ಣ / ಅಕ್ಕ",
        "tip": "The warmest way to address drivers, shopkeepers, and helpers."
      },
      {
        "id": "d11p3",
        "kn": "ನಮ್ಮ ಮನೆ ಇಲ್ಲೇ ಹತ್ತಿರ ಇದೆ",
        "rom": "Nam-ma ma-ne il-lē hat-ti-ra i-de",
        "en": "Our house is right nearby",
        "formal": "ನಮ್ಮ ಮನೆ ಇಲ್ಲಿಯೇ ಹತ್ತಿರದಲ್ಲಿದೆ",
        "tip": "Namma = our (as in 'Namma Bengaluru'!)."
      },
      {
        "id": "d11p4",
        "kn": "ಅವರು ನನ್ನ ಫ್ರೆಂಡ್ / ಕಲೀಗ್",
        "rom": "A-va-ru nan-na friend / colleague",
        "en": "He/She is my friend / colleague",
        "formal": "ಅವರು ನನ್ನ ಸ್ನೇಹಿತರು",
        "tip": "Notice no 'is' verb is needed for noun-to-noun identity!"
      },
      {
        "id": "d11p5",
        "kn": "ನಿಮ್ಮ ಊರು ಯಾವುದು?",
        "rom": "Nim-ma ū-ru yā-vu-du?",
        "en": "Which is your hometown?",
        "formal": "ನಿಮ್ಮ ಊರು ಯಾವುದು?",
        "tip": "Classic Bengaluru small-talk icebreaker!"
      },
      {
        "id": "d11p6",
        "kn": "ಅಮ್ಮ, ಅಪ್ಪ, ಹೆಂಡತಿ, ಗಂಡ, ಮಕ್ಕಳು",
        "rom": "Am-ma, Ap-pa, Heṇ-ḍa-ti, Gaṇ-ḍa, Mak-ka-ḷu",
        "en": "Mom, Dad, Wife, Husband, Kids",
        "formal": "ಕುಟುಂಬ",
        "tip": "Kuṭumba = family."
      }
    ],
    "dialogue": [
      {
        "speaker": "Colleague",
        "kn": "ನಿಮ್ಮ ಊರು ಯಾವುದು?",
        "rom": "Nimma ūru yāvudu?",
        "en": "Which is your hometown?"
      },
      {
        "speaker": "You",
        "kn": "ನನ್ನ ಊರು ಅಹಮದಾಬಾದ್. ಈಗ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಇದ್ದೀನಿ.",
        "rom": "Nanna ūru Ahmadābād. Īga Beṅgaḷūrinalli iddīni.",
        "en": "My hometown is Ahmedabad. Now I live in Bengaluru."
      },
      {
        "speaker": "Colleague",
        "kn": "ನಿಮ್ಮ ಮನೆ ಎಲ್ಲಿ ಇದೆ?",
        "rom": "Nimma mane elli ide?",
        "en": "Where is your house?"
      },
      {
        "speaker": "You",
        "kn": "ನಮ್ಮ ಮನೆ ಎಚ್‌ಎಸ್‌ಆರ್ ಲೇಔಟ್‌ನಲ್ಲಿ ಇದೆ.",
        "rom": "Namma mane HSR Layout-nalli ide.",
        "en": "Our house is in HSR Layout."
      }
    ],
    "speakTarget": {
      "kn": "ನಮ್ಮ ಮನೆ ಇಲ್ಲೇ ಹತ್ತಿರ ಇದೆ",
      "rom": "Namma mane illē hattira ide",
      "en": "Our house is right nearby"
    },
    "quiz": [
      {
        "q": "Which pronoun is respectful for both 'He/She' (elder/boss) and 'They'?",
        "options": [
          "Avanu",
          "Avaḷu",
          "Avaru",
          "Nīnu"
        ],
        "ans": 2
      },
      {
        "q": "What does 'Nimma ūru yāvudu?' ask?",
        "options": [
          "What is your name?",
          "Which is your hometown?",
          "Where do you work?",
          "How old are you?"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Namma' mean in 'Namma Metro'?",
        "options": [
          "My",
          "Your",
          "Our",
          "Their"
        ],
        "ans": 2
      }
    ]
  },
  {
    "day": 12,
    "week": 2,
    "phase": "Daily Bengaluru Life",
    "cefr": "A1.2",
    "title": "Postpositions: The Glue of Kannada",
    "goal": "Connect places, people, and objects using -alli, -ge, -inda, -hattira, -mēle, -keḷage.",
    "identityBadge": "Sentence Architect",
    "grammarTip": "Remember: Kannada attaches postpositions directly to the end of the noun! 'Mane-alli' (in the house), 'Mane-ge' (to the house), 'Mane-inda' (from the house). Identical logic to Hindi 'mein/ko/se'!",
    "phrases": [
      {
        "id": "d12p1",
        "kn": "ಮನೆಯಲ್ಲಿ / ಆಫೀಸ್‌ನಲ್ಲಿ",
        "rom": "Ma-ne-yal-li / Office-nal-li",
        "en": "At home / In the office",
        "formal": "ಮನೆಯಲ್ಲಿ",
        "tip": "'-alli' = in / at / inside."
      },
      {
        "id": "d12p2",
        "kn": "ಮನೆಯಿಂದ / ಆಫೀಸ್‌ನಿಂದ",
        "rom": "Ma-ne-yin-da / Office-nin-da",
        "en": "From home / From the office",
        "formal": "ಮನೆಯಿಂದ",
        "tip": "'-inda' = from / since / by."
      },
      {
        "id": "d12p3",
        "kn": "ನನ್ನ ಹತ್ತಿರ ಚೇಂಜ್ ಇಲ್ಲ",
        "rom": "Nan-na hat-ti-ra change il-la",
        "en": "I don't have change on me",
        "formal": "ನನ್ನ ಬಳಿ ಚಿಲ್ಲರೆ ಇಲ್ಲ",
        "tip": "Use 'Nanna hattira' (near/with me) for possessing objects!"
      },
      {
        "id": "d12p4",
        "kn": "ಟೇಬಲ್ ಮೇಲೆ / ಕೆಳಗೆ",
        "rom": "Table mē-le / ke-ḷa-ge",
        "en": "On top of the table / Underneath",
        "formal": "ಮೇಲೆ / ಕೆಳಗೆ",
        "tip": "Also: Oḷage (inside), Horage (outside)."
      },
      {
        "id": "d12p5",
        "kn": "ನಿಮ್ಮ ಜೊತೆ ಬರ್ತೀನಿ",
        "rom": "Nim-ma jo-te bar-tī-ni",
        "en": "I will come with you",
        "formal": "ನಿಮ್ಮೊಂದಿಗೆ ಬರುತ್ತೇನೆ",
        "tip": "Jote = with / together."
      },
      {
        "id": "d12p6",
        "kn": "ನನಗೋಸ್ಕರ / ಇದಕ್ಕೋಸ್ಕರ",
        "rom": "Na-na-gōs-ka-ra / I-dak-kōs-ka-ra",
        "en": "For me / For this",
        "formal": "ನನಗಾಗಿ",
        "tip": "'-ōskara' = for the sake of (very common in speech)."
      }
    ],
    "dialogue": [
      {
        "speaker": "Delivery",
        "kn": "ಸರ್, ನಾನು ಗೇಟ್ ಹೊರಗೆ ಇದ್ದೀನಿ.",
        "rom": "Sir, nānu gate horage iddīni.",
        "en": "Sir, I am outside the gate."
      },
      {
        "speaker": "You",
        "kn": "ಒಳಗೆ ಬನ್ನಿ, ಸೆಕ್ಯೂರಿಟಿ ಹತ್ತಿರ ಕೊಡಿ.",
        "rom": "Oḷage banni, security hattira koḍi.",
        "en": "Come inside, give it to the security guard."
      },
      {
        "speaker": "Delivery",
        "kn": "ಸರ್, ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ ಇದೆ.",
        "rom": "Sir, cash on delivery ide.",
        "en": "Sir, it's cash on delivery."
      },
      {
        "speaker": "You",
        "kn": "ಒಂದು ನಿಮಿಷ, ನಾನು ಮೇಲಿಂದ ಕೆಳಗೆ ಬರ್ತೀನಿ.",
        "rom": "Ondu nimiṣa, nānu mēlinda keḷage bartīni.",
        "en": "One minute, I'm coming down from upstairs."
      }
    ],
    "speakTarget": {
      "kn": "ಒಳಗೆ ಬನ್ನಿ, ಸೆಕ್ಯೂರಿಟಿ ಹತ್ತಿರ ಕೊಡಿ",
      "rom": "Oḷage banni, security hattira koḍi",
      "en": "Come inside, give it to the security"
    },
    "quiz": [
      {
        "q": "Which suffix means 'From' (e.g., from the office)?",
        "options": [
          "-ge",
          "-alli",
          "-inda",
          "-jote"
        ],
        "ans": 2
      },
      {
        "q": "How do you say 'I don't have cash on me'?",
        "options": [
          "Nanna hattira cash illa",
          "Nanage cash alla",
          "Cash mēle ide",
          "Cash horage ide"
        ],
        "ans": 0
      },
      {
        "q": "What is the opposite of 'Oḷage' (inside)?",
        "options": [
          "Keḷage",
          "Mēle",
          "Horage",
          "Hattira"
        ],
        "ans": 2
      }
    ]
  },
  {
    "day": 13,
    "week": 2,
    "phase": "Daily Bengaluru Life",
    "cefr": "A1.2",
    "title": "Present Continuous: Happening Right Now",
    "goal": "Describe what you and others are doing right now using the '-tā iddīni' pattern.",
    "identityBadge": "Live Narrator",
    "grammarTip": "Spoken Present Continuous is super regular! Take ANY verb root + '-tā' + 'iddīni' (I am) / 'iddīrā' (You are) / 'iddāre' (They/He/She polite) / 'ide' (It is).",
    "phrases": [
      {
        "id": "d13p1",
        "kn": "ನಾನು ಬರ್ತಾ ಇದ್ದೀನಿ",
        "rom": "Nā-nu bar-tā id-dī-ni",
        "en": "I am coming (on my way)",
        "formal": "ನಾನು ಬರುತ್ತಿದ್ದೇನೆ",
        "tip": "Literally 'coming am-I'."
      },
      {
        "id": "d13p2",
        "kn": "ನಾನು ಆಫೀಸ್‌ಗೆ ಹೋಗ್ತಾ ಇದ್ದೀನಿ",
        "rom": "Nā-nu office-ge hōg-tā id-dī-ni",
        "en": "I am going to the office",
        "formal": "ನಾನು ಆಫೀಸಿಗೆ ಹೋಗುತ್ತಿದ್ದೇನೆ",
        "tip": "Swap 'hōg-' with 'māḍ-' (doing), 'tin-' (eating), 'nōḍ-' (watching)."
      },
      {
        "id": "d13p3",
        "kn": "ನೀವು ಏನು ಮಾಡ್ತಾ ಇದ್ದೀರಾ?",
        "rom": "Nī-vu ē-nu māḍ-tā id-dī-rā?",
        "en": "What are you doing?",
        "formal": "ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?",
        "tip": "Notice '-iddīrā' for polite 'you'."
      },
      {
        "id": "d13p4",
        "kn": "ನಾನು ಊಟ ಮಾಡ್ತಾ ಇದ್ದೀನಿ",
        "rom": "Nā-nu ū-ṭa māḍ-tā id-dī-ni",
        "en": "I am having my meal",
        "formal": "ನಾನು ಊಟ ಮಾಡುತ್ತಿದ್ದೇನೆ",
        "tip": "Great for answering phone calls during lunch!"
      },
      {
        "id": "d13p5",
        "kn": "ಮಳೆ ಬರ್ತಾ ಇದೆ",
        "rom": "Ma-ḷe bar-tā i-de",
        "en": "It is raining",
        "formal": "ಮಳೆ ಬರುತ್ತಿದೆ",
        "tip": "Essential Bengaluru weather phrase!"
      },
      {
        "id": "d13p6",
        "kn": "ಅವರು ಮೀಟಿಂಗ್‌ನಲ್ಲಿ ಮಾತಾಡ್ತಾ ಇದ್ದಾರೆ",
        "rom": "A-va-ru meeting-nalli mā-tāḍ-tā id-dā-re",
        "en": "They/He/She is speaking in a meeting",
        "formal": "ಅವರು ಮಾತನಾಡುತ್ತಿದ್ದಾರೆ",
        "tip": "'-iddāre' = polite 3rd person."
      }
    ],
    "dialogue": [
      {
        "speaker": "Friend",
        "kn": "ಹಲೋ, ಎಲ್ಲಿದ್ದೀರಾ? ಏನು ಮಾಡ್ತಾ ಇದ್ದೀರಾ?",
        "rom": "Hello, elliddīrā? Ēnu māḍtā iddīrā?",
        "en": "Hello, where are you? What are you doing?"
      },
      {
        "speaker": "You",
        "kn": "ನಾನು ಈಗ ಮೆಟ್ರೋದಲ್ಲಿ ಬರ್ತಾ ಇದ್ದೀನಿ.",
        "rom": "Nānu īga metro-dalli bartā iddīni.",
        "en": "I am coming in the metro right now."
      },
      {
        "speaker": "Friend",
        "kn": "ಹೊರಗೆ ತುಂಬಾ ಮಳೆ ಬರ್ತಾ ಇದೆ!",
        "rom": "Horage tumbā maḷe bartā ide!",
        "en": "It's raining heavily outside!"
      },
      {
        "speaker": "You",
        "kn": "ಹೌದಾ? ನಾನು ಛತ್ರಿ ತಂದಿದ್ದೀನಿ, ಪರವಾಗಿಲ್ಲ.",
        "rom": "Haudā? Nānu chatri tandiddīni, paravāgilla.",
        "en": "Really? I brought an umbrella, no problem."
      }
    ],
    "speakTarget": {
      "kn": "ನಾನು ಈಗ ಬರ್ತಾ ಇದ್ದೀನಿ, ಮಳೆ ಬರ್ತಾ ಇದೆ",
      "rom": "Nānu īga bartā iddīni, maḷe bartā ide",
      "en": "I am coming now, it is raining"
    },
    "quiz": [
      {
        "q": "How do you say 'I am going' in colloquial Bengaluru Kannada?",
        "options": [
          "Nānu hōgtā iddīni",
          "Nānu hōgtā iddīrā",
          "Nānu hōde",
          "Nānu hōgalla"
        ],
        "ans": 0
      },
      {
        "q": "What does 'Maḷe bartā ide' mean?",
        "options": [
          "It is very hot",
          "It is raining",
          "The bus is coming",
          "I am hungry"
        ],
        "ans": 1
      },
      {
        "q": "Which ending matches polite 'Neevu' (You) in Present Continuous?",
        "options": [
          "-tā iddīni",
          "-tā iddīrā",
          "-tā ide",
          "-tā iddāne"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 14,
    "week": 2,
    "phase": "Daily Bengaluru Life",
    "cefr": "A1.2",
    "title": "Week 1–2 Fluency Checkpoint & Everyday Small Talk",
    "goal": "Combine greetings, weather, food, and plans into a smooth 1-minute conversation.",
    "identityBadge": "Week 2 Champion",
    "grammarTip": "Adding '-ā' to the end of almost any statement turns it into a Yes/No question! 'Haudu' (Yes) -> 'Haudā?' (Really?). 'Ide' (Is there) -> 'Ideyā?' (Is it there?).",
    "phrases": [
      {
        "id": "d14p1",
        "kn": "ಹೌದಾ? ನಿಜವಾಗ್ಲೂ?",
        "rom": "Hau-dā? Ni-ja-vāg-lū?",
        "en": "Really? Truly?",
        "formal": "ಹೌದೇ? ನಿಜವಾಗಿಯೂ?",
        "tip": "The #1 conversational reaction to keep chats flowing!"
      },
      {
        "id": "d14p2",
        "kn": "ಇವತ್ತು ತುಂಬಾ ಬಿಸಿಲು / ಚಳಿ ಇದೆ",
        "rom": "I-vat-tu tum-bā bi-si-lu / cha-ḷi i-de",
        "en": "Today it's very sunny / cold",
        "formal": "ಇಂದು ಬಿಸಿಲು / ಚಳಿ ಇದೆ",
        "tip": "Bisilu = sunshine/heat; Chaḷi = cold/chill; Gāḷi = wind."
      },
      {
        "id": "d14p3",
        "kn": "ಟ್ರಾಫಿಕ್ ತುಂಬಾ ಜಾಸ್ತಿ ಇದೆ",
        "rom": "Traffic tum-bā jās-ti i-de",
        "en": "Traffic is really heavy",
        "formal": "ಸಂಚಾರ ದಟ್ಟಣೆ ಹೆಚ್ಚಾಗಿದೆ",
        "tip": "Guaranteed icebreaker in Bengaluru!"
      },
      {
        "id": "d14p4",
        "kn": "ನನಗೆ ತುಂಬಾ ಹಸಿವು ಆಗ್ತಿದೆ",
        "rom": "Na-na-ge tum-bā ha-si-vu āg-ti-de",
        "en": "I'm feeling very hungry",
        "formal": "ನನಗೆ ಹಸಿವಾಗುತ್ತಿದೆ",
        "tip": "Bāyārike = thirst; Nidde = sleepiness."
      },
      {
        "id": "d14p5",
        "kn": "ಸ್ವಲ್ಪ ನಿಧಾನವಾಗಿ ಹೇಳಿ, ಅರ್ಥ ಆಗ್ಲಿಲ್ಲ",
        "rom": "Swal-pa ni-dhā-na-vā-gi hē-ḷi, ar-tha āg-lil-la",
        "en": "Please speak slowly, I didn't understand",
        "formal": "ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ",
        "tip": "Your survival safety net when locals speak fast!"
      },
      {
        "id": "d14p6",
        "kn": "ಮತ್ತೆ ಸಿಗೋಣ, ಬರ್ತೀನಿ!",
        "rom": "Mat-te si-gō-ṇa, bar-tī-ni!",
        "en": "See you again, bye! (lit: I'll come again)",
        "formal": "ಮತ್ತೆ ಭೇಟಿಯಾಗೋಣ",
        "tip": "Cultural gem: Kannadigas say 'Bartīni' (I'll come back) instead of 'I'm going' when saying goodbye!"
      }
    ],
    "dialogue": [
      {
        "speaker": "Colleague",
        "kn": "ಇವತ್ತು ಟ್ರಾಫಿಕ್ ತುಂಬಾ ಜಾಸ್ತಿ ಇದೆ ಅಲ್ವಾ?",
        "rom": "Ivattu traffic tumbā jāsti ide alvā?",
        "en": "Traffic is super heavy today, isn't it?"
      },
      {
        "speaker": "You",
        "kn": "ಹೌದು! ಮತ್ತೆ ಮಳೆ ಕೂಡ ಬರ್ತಾ ಇದೆ.",
        "rom": "Haudu! Matte maḷe kūḍa bartā ide.",
        "en": "Yes! And it's raining too."
      },
      {
        "speaker": "Colleague",
        "kn": "ಸಂಜೆ ಕಾಫಿ ಕುಡಿಯೋಣವಾ?",
        "rom": "Sanje kāfi kuḍiyōṇavā?",
        "en": "Shall we have coffee in the evening?"
      },
      {
        "speaker": "You",
        "kn": "ಖಂಡಿತ! ಈಗ ಮೀಟಿಂಗ್ ಇದೆ, ಮತ್ತೆ ಸಿಗೋಣ, ಬರ್ತೀನಿ!",
        "rom": "Khaṇḍita! Īga meeting ide, matte sigōṇa, bartīni!",
        "en": "Definitely! I have a meeting now, see you later, bye!"
      }
    ],
    "speakTarget": {
      "kn": "ಸ್ವಲ್ಪ ನಿಧಾನವಾಗಿ ಹೇಳಿ, ಮತ್ತೆ ಸಿಗೋಣ ಬರ್ತೀನಿ",
      "rom": "Swalpa nidhānavāgi hēḷi, matte sigōṇa bartīni",
      "en": "Please speak slowly, see you again, bye"
    },
    "quiz": [
      {
        "q": "Why do Kannada speakers say 'Bartīni' (I will come) when leaving?",
        "options": [
          "It is considered auspicious to say 'I will return' instead of 'I am going'",
          "It means 'I am hungry'",
          "It means 'I didn't understand'",
          "It is only for auto drivers"
        ],
        "ans": 0
      },
      {
        "q": "What does 'Alvā?' at the end of a sentence mean?",
        "options": [
          "Where?",
          "Isn't it? / Right?",
          "Never",
          "Tomorrow"
        ],
        "ans": 1
      },
      {
        "q": "How do you say 'I didn't understand'?",
        "options": [
          "Artha āytu",
          "Artha āglilla",
          "Hasivu āgtide",
          "Khaṇḍita"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 15,
    "week": 3,
    "phase": "The Verb Engine (A2 Core)",
    "cefr": "A2.1",
    "title": "Non-Past Engine: Habitual & Future ('-tīni')",
    "goal": "Master the single most powerful Kannada verb tense covering both daily habits and future plans.",
    "identityBadge": "Verb Engine Unlocked",
    "grammarTip": "Kannada combines Habitual Present + Near Future into ONE tense! Root + '-tīni' (I), '-tīvi' (We), '-tīrā' (You polite), '-tāre' (They/Respected). Example: 'Nānu māḍtīni' = I do / I will do. Completing Day 15 unlocks the Reading Track!",
    "phrases": [
      {
        "id": "d15p1",
        "kn": "ನಾನು ಮಾಡ್ತೀನಿ / ಹೋಗ್ತೀನಿ / ಬರ್ತೀನಿ",
        "rom": "Nā-nu māḍ-tī-ni / hōg-tī-ni / bar-tī-ni",
        "en": "I will do / go / come (or do regularly)",
        "formal": "ಮಾಡುತ್ತೇನೆ / ಹೋಗುತ್ತೇನೆ",
        "tip": "Memorize this trio—it powers 60% of spoken Kannada."
      },
      {
        "id": "d15p2",
        "kn": "ನಾವು ದಿನಾ ಕೆಲಸ ಮಾಡ್ತೀವಿ",
        "rom": "Nā-vu di-nā ke-la-sa māḍ-tī-vi",
        "en": "We work every day",
        "formal": "ನಾವು ಪ್ರತಿದಿನ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ",
        "tip": "Dinā = daily; Kelasa = work."
      },
      {
        "id": "d15p3",
        "kn": "ನೀವು ಯಾವಾಗ ಬರ್ತೀರಾ?",
        "rom": "Nī-vu yā-vā-ga bar-tī-rā?",
        "en": "When will you come?",
        "formal": "ನೀವು ಯಾವಾಗ ಬರುತ್ತೀರಿ?",
        "tip": "'-tīrā' is polite You (statement or question)."
      },
      {
        "id": "d15p4",
        "kn": "ಅವರು ನಾಳೆ ಕೊಡ್ತಾರೆ",
        "rom": "A-va-ru nā-ḷe koḍ-tā-re",
        "en": "He/She/They will give it tomorrow",
        "formal": "ಅವರು ನಾಳೆ ಕೊಡುತ್ತಾರೆ",
        "tip": "'-tāre' is polite 3rd person."
      },
      {
        "id": "d15p5",
        "kn": "ನಾನು ಆಮೇಲೆ ಕಾಲ್ ಮಾಡ್ತೀನಿ",
        "rom": "Nā-nu ā-mē-le call māḍ-tī-ni",
        "en": "I will call you later",
        "formal": "ನಾನು ನಂತರ ಕರೆ ಮಾಡುತ್ತೇನೆ",
        "tip": "Plug any English action + 'māḍtīni': check māḍtīni, send māḍtīni!"
      },
      {
        "id": "d15p6",
        "kn": "ಅದು ಚೆನ್ನಾಗಿ ಆಗುತ್ತೆ",
        "rom": "A-du chen-nā-gi ā-gut-te",
        "en": "It will turn out well / happen nicely",
        "formal": "ಅದು ಚೆನ್ನಾಗಿ ಆಗುತ್ತದೆ",
        "tip": "'-utte' is the neuter 'it' ending."
      }
    ],
    "dialogue": [
      {
        "speaker": "Manager",
        "kn": "ಈ ಕೆಲಸ ಯಾವಾಗ ಮುಗಿಸ್ತೀರಾ?",
        "rom": "Ī kelasa yāvāga mugistīrā?",
        "en": "When will you finish this work?"
      },
      {
        "speaker": "You",
        "kn": "ನಾನು ಸಂಜೆ ಐದು ಗಂಟೆಗೆ ಮುಗಿಸ್ತೀನಿ.",
        "rom": "Nānu sanje aidu gaṇṭege mugistīni.",
        "en": "I will finish it at 5 PM."
      },
      {
        "speaker": "Manager",
        "kn": "ಸರಿ, ಮುಗಿಸಿ ನನಗೆ ಮೆಸೇಜ್ ಮಾಡ್ತೀರಾ?",
        "rom": "Sari, mugisi nanage message māḍtīrā?",
        "en": "Okay, will you message me after finishing?"
      },
      {
        "speaker": "You",
        "kn": "ಹೌದು ಸರ್, ಖಂಡಿತ ಮೆಸೇಜ್ ಮಾಡ್ತೀನಿ.",
        "rom": "Haudu sir, khaṇḍita message māḍtīni.",
        "en": "Yes sir, I will definitely message you."
      }
    ],
    "speakTarget": {
      "kn": "ನಾನು ಆಮೇಲೆ ಕಾಲ್ ಮಾಡ್ತೀನಿ, ನಾಳೆ ಬರ್ತೀನಿ",
      "rom": "Nānu āmēle call māḍtīni, nāḷe bartīni",
      "en": "I will call later, I will come tomorrow"
    },
    "quiz": [
      {
        "q": "Which spoken suffix means 'I will / I regularly do'?",
        "options": [
          "-tīni",
          "-tīrā",
          "-tāre",
          "-tīvi"
        ],
        "ans": 0
      },
      {
        "q": "How do you say 'I will check and tell you'?",
        "options": [
          "Check māḍi hēḷtīni",
          "Check māḍde",
          "Check māḍalla",
          "Check māḍtāre"
        ],
        "ans": 0
      },
      {
        "q": "What is the spoken equivalent of formal 'Hōguttēne'?",
        "options": [
          "Hōde",
          "Hōgtīni",
          "Hōgalla",
          "Hōgi"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 16,
    "week": 3,
    "phase": "The Verb Engine (A2 Core)",
    "cefr": "A2.1",
    "title": "Past Tense: Talking About What Happened",
    "goal": "Tell stories about yesterday and confirm completed actions accurately.",
    "identityBadge": "Story Starter",
    "grammarTip": "Spoken Past for 'I' ends in '-de' or '-te' (māḍde = did, hōde = went, bande = came, tinde = ate, koṭṭe = gave). For polite 'You', end in '-drā' / '-trā' (hōdrā = did you go?).",
    "phrases": [
      {
        "id": "d16p1",
        "kn": "ನಾನು ಮಾಡ್ದೆ / ನೋಡ್ದೆ / ಹೇಳ್ದೆ",
        "rom": "Nā-nu māḍ-de / nōḍ-de / hēḷ-de",
        "en": "I did / I saw / I told",
        "formal": "ಮಾಡಿದೆನು / ನೋಡಿದೆನು",
        "tip": "Notice how smooth the spoken contraction is!"
      },
      {
        "id": "d16p2",
        "kn": "ನಾನು ಹೋದೆ / ಬಂದೆ / ತಿಂದೆ",
        "rom": "Nā-nu hō-de / ban-de / tin-de",
        "en": "I went / I came / I ate",
        "formal": "ಹೋದೆನು / ಬಂದೆನು / ತಿಂದೆನು",
        "tip": "High-frequency irregular past stems: hōg->hōd, bar->band, tin->tind."
      },
      {
        "id": "d16p3",
        "kn": "ನಾನು ಕೊಟ್ಟೆ / ತಗೊಂಡೆ",
        "rom": "Nā-nu koṭ-ṭe / ta-goṇ-ḍe",
        "en": "I gave / I took (or bought)",
        "formal": "ಕೊಟ್ಟೆನು / ತೆಗೆದುಕೊಂಡೆನು",
        "tip": "'Tagoṇḍe' is also the everyday way to say 'I bought'!"
      },
      {
        "id": "d16p4",
        "kn": "ನೀವು ನೋಡಿದ್ರಾ? / ತಿಂದ್ರಾ?",
        "rom": "Nī-vu nō-ḍi-drā? / tin-drā?",
        "en": "Did you see? / Did you eat?",
        "formal": "ನೀವು ನೋಡಿದಿರಾ?",
        "tip": "Use '-drā' for polite past questions."
      },
      {
        "id": "d16p5",
        "kn": "ಅವರು ನೆನ್ನೆ ಬಂದ್ರು",
        "rom": "A-va-ru nen-ne ban-dru",
        "en": "They/He/She came yesterday",
        "formal": "ಅವರು ನಿನ್ನೆ ಬಂದರು",
        "tip": "'-dru' is the spoken polite 3rd-person past."
      },
      {
        "id": "d16p6",
        "kn": "ಕೆಲಸ ಮುಗಿತು / ಪೇಮೆಂಟ್ ಆಯ್ತು",
        "rom": "Ke-la-sa mu-gi-tu / Payment āy-tu",
        "en": "Work finished / Payment is done",
        "formal": "ಕೆಲಸ ಮುಗಿಯಿತು",
        "tip": "Āytu = happened / is done."
      }
    ],
    "dialogue": [
      {
        "speaker": "Friend",
        "kn": "ನೆನ್ನೆ ವೀಕೆಂಡ್‌ಗೆ ಎಲ್ಲಿಗೆ ಹೋದ್ರಿ?",
        "rom": "Nenne weekend-ge ellige hōdri?",
        "en": "Where did you go yesterday for the weekend?"
      },
      {
        "speaker": "You",
        "kn": "ನಾನು ಮೈಸೂರಿಗೆ ಹೋದೆ. ತುಂಬಾ ಚೆನ್ನಾಗಿತ್ತು!",
        "rom": "Nānu Maisūrige hōde. Tumbā chennāgittu!",
        "en": "I went to Mysuru. It was really nice!"
      },
      {
        "speaker": "Friend",
        "kn": "ಮೈಸೂರು ಪಾಕ್ ತಿಂದ್ರಾ?",
        "rom": "Maisūru pāk tindrā?",
        "en": "Did you eat Mysore Pak?"
      },
      {
        "speaker": "You",
        "kn": "ಹೌದು, ತಿಂದೆ ಮತ್ತೆ ಮನೆಗೂ ತಗೊಂಡೆ.",
        "rom": "Haudu, tinde matte manegū tagoṇḍe.",
        "en": "Yes, I ate it and bought some for home too."
      }
    ],
    "speakTarget": {
      "kn": "ನಾನು ನೆನ್ನೆ ಮೈಸೂರಿಗೆ ಹೋದೆ, ತುಂಬಾ ಚೆನ್ನಾಗಿತ್ತು",
      "rom": "Nānu nenne Maisūrige hōde, tumbā chennāgittu",
      "en": "I went to Mysuru yesterday, it was great"
    },
    "reading": {
      "topic": "Bengaluru Signage 1: Essential Words",
      "items": [
        {
          "kn": "ಬೆಂಗಳೂರು",
          "rom": "Beṅgaḷūru",
          "en": "Bengaluru"
        },
        {
          "kn": "ಮೆಟ್ರೋ",
          "rom": "Meṭrō",
          "en": "Metro"
        },
        {
          "kn": "ಒಳಗೆ",
          "rom": "Oḷage",
          "en": "Entry / Inside"
        },
        {
          "kn": "ಹೊರಗೆ",
          "rom": "Horage",
          "en": "Exit / Outside"
        }
      ]
    },
    "quiz": [
      {
        "q": "How do you say 'I bought / I took' in spoken Kannada?",
        "options": [
          "Tagoḷḷi",
          "Tagoṇḍe",
          "Koṭṭe",
          "Tinde"
        ],
        "ans": 1
      },
      {
        "q": "Which is the correct spoken past form of 'Bar-' (to come) for 'I'?",
        "options": [
          "Barde",
          "Bande",
          "Bartīni",
          "Banni"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Chennāgittu' mean?",
        "options": [
          "It is good",
          "It was good",
          "It will be good",
          "It is not good"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 17,
    "week": 3,
    "phase": "The Verb Engine (A2 Core)",
    "cefr": "A2.1",
    "title": "Negation Mastery: Won't, Didn't, Can't",
    "goal": "Say what you don't do, didn't do, and cannot do without mixing up endings.",
    "identityBadge": "Boundary Setter",
    "grammarTip": "Huge shortcut! Kannada negative verbs DO NOT change for person (I/You/He/She/They all use the exact same word!): '-alla' = don't/won't ('māḍalla'), '-lilla' = didn't ('māḍlilla').",
    "phrases": [
      {
        "id": "d17p1",
        "kn": "ನಾನು ಮಾಡಲ್ಲ / ಹೋಗಲ್ಲ / ಬರಲ್ಲ",
        "rom": "Nā-nu mā-ḍal-la / hō-gal-la / ba-ral-la",
        "en": "I don't/won't do, go, come",
        "formal": "ಮಾಡುವುದಿಲ್ಲ / ಹೋಗುವುದಿಲ್ಲ",
        "tip": "Same form for ALL subjects: Avaru baralla = They won't come."
      },
      {
        "id": "d17p2",
        "kn": "ನಾನು ಮಾಡ್ಲಿಲ್ಲ / ಹೋಗ್ಲಿಲ್ಲ / ಬರ್ಲಿಲ್ಲ",
        "rom": "Nā-nu māḍ-lil-la / hōg-lil-la / bar-lil-la",
        "en": "I didn't do / go / come",
        "formal": "ಮಾಡಲಿಲ್ಲ / ಹೋಗಲಿಲ್ಲ",
        "tip": "Past negative = verb root + '-lilla'."
      },
      {
        "id": "d17p3",
        "kn": "ನನಗೆ ಇಷ್ಟ ಇಲ್ಲ",
        "rom": "Na-na-ge iṣ-ṭa il-la",
        "en": "I don't like it",
        "formal": "ನನಗೆ ಇಷ್ಟವಿಲ್ಲ",
        "tip": "Positive: 'Nanage tumbā iṣṭa' (I like it a lot)."
      },
      {
        "id": "d17p4",
        "kn": "ನಾನು ನಾನ್-ವೆಜ್ ತಿನ್ನಲ್ಲ",
        "rom": "Nā-nu non-veg tin-nal-la",
        "en": "I don't eat non-veg",
        "formal": "ನಾನು ಮಾಂಸಾಹಾರ ತಿನ್ನುವುದಿಲ್ಲ",
        "tip": "Super practical for restaurants and office lunches."
      },
      {
        "id": "d17p5",
        "kn": "ಇವತ್ತು ಬರಕ್ಕಾಗಲ್ಲ",
        "rom": "I-vat-tu ba-rak-kā-gal-la",
        "en": "I can't come today",
        "formal": "ಇಂದು ಬರಲು ಆಗುವುದಿಲ್ಲ",
        "tip": "'-akkāgalla' = cannot! 'Māḍakkāgalla' = cannot do."
      },
      {
        "id": "d17p6",
        "kn": "ಚಿಂತೆ ಮಾಡ್ಬೇಡಿ / ಮರೀಬೇಡಿ",
        "rom": "Chin-te māḍ-bē-ḍi / Ma-rī-bē-ḍi",
        "en": "Don't worry / Don't forget",
        "formal": "ಚಿಂತಿಸಬೇಡಿ / ಮರೆಯಬೇಡಿ",
        "tip": "Polite 'Don't...' = verb root + '-bēḍi'!"
      }
    ],
    "dialogue": [
      {
        "speaker": "Host",
        "kn": "ಸ್ವಲ್ಪ ಇನ್ನೊಂದು ಸ್ವೀಟ್ ತಗೊಳ್ಳಿ!",
        "rom": "Swalpa innondu sweet tagoḷḷi!",
        "en": "Please take one more sweet!"
      },
      {
        "speaker": "You",
        "kn": "ಬೇಡ ಅಕ್ಕಾ, ನಾನು ಸಕ್ಕರೆ ಜಾಸ್ತಿ ತಿನ್ನಲ್ಲ.",
        "rom": "Bēḍa akkā, nānu sakkare jāsti tinnalla.",
        "en": "No sister, I don't eat much sugar."
      },
      {
        "speaker": "Host",
        "kn": "ನೆನ್ನೆ ನೀವು ಪಾರ್ಟಿಗೆ ಬರ್ಲಿಲ್ಲ ಯಾಕೆ?",
        "rom": "Nenne nīvu party-ge barlilla yāke?",
        "en": "Why didn't you come to the party yesterday?"
      },
      {
        "speaker": "You",
        "kn": "ಕ್ಷಮಿಸಿ, ಕೆಲಸ ಜಾಸ್ತಿ ಇತ್ತು, ಬರಕ್ಕಾಗ್ಲಿಲ್ಲ.",
        "rom": "Kshamisi, kelasa jāsti ittu, barakkāglilla.",
        "en": "Sorry, there was a lot of work, I couldn't come."
      }
    ],
    "speakTarget": {
      "kn": "ಚಿಂತೆ ಮಾಡ್ಬೇಡಿ, ನಾನು ಮರೀಲ್ಲ",
      "rom": "Chinte māḍbēḍi, nānu marīlla",
      "en": "Don't worry, I won't forget"
    },
    "reading": {
      "topic": "Bengaluru Signage 2: Transit & Safety",
      "items": [
        {
          "kn": "ನಿಲ್ಲಿಸಿ",
          "rom": "Nillisi",
          "en": "STOP"
        },
        {
          "kn": "ಬಸ್ ನಿಲ್ದಾಣ",
          "rom": "Bas Nildāṇa",
          "en": "Bus Stop"
        },
        {
          "kn": "ಪ್ರವೇಶ",
          "rom": "Pravēśa",
          "en": "Entrance"
        },
        {
          "kn": "ನಿರ್ಗಮನ",
          "rom": "Nirgamana",
          "en": "Exit"
        }
      ]
    },
    "quiz": [
      {
        "q": "Which form means 'Didn't go' (past negative)?",
        "options": [
          "Hōgalla",
          "Hōglilla",
          "Hōgbēḍi",
          "Hōde"
        ],
        "ans": 1
      },
      {
        "q": "How do you politely tell someone 'Don't worry'?",
        "options": [
          "Chinte māḍi",
          "Chinte māḍbēḍi",
          "Chinte māḍalla",
          "Chinte bēku"
        ],
        "ans": 1
      },
      {
        "q": "Does 'baralla' change for 'I', 'You', or 'They'?",
        "options": [
          "No, it stays 'baralla' for all subjects!",
          "Yes, it becomes 'barallīni'",
          "Yes, only for 'Neevu'",
          "It is only past tense"
        ],
        "ans": 0
      }
    ]
  },
  {
    "day": 18,
    "week": 3,
    "phase": "The Verb Engine (A2 Core)",
    "cefr": "A2.1",
    "title": "Can, Must, Should & Permission",
    "goal": "Ask permission, express ability ('can'), and state obligations ('must/need to').",
    "identityBadge": "Modal Master",
    "grammarTip": "Attach 3 magic modal endings to any verb root: '-bōdu' (can/may), '-bēku' (must/need to), '-bārdu' (must not / shouldn't). Zero pronoun conjugation needed!",
    "phrases": [
      {
        "id": "d18p1",
        "kn": "ನಾನು ಇಲ್ಲಿ ಕೂತ್ಕೋಬಹುದಾ?",
        "rom": "Nā-nu il-li kūt-kō-bo-hu-dā?",
        "en": "May I sit here?",
        "formal": "ಕುಳಿತುಕೊಳ್ಳಬಹುದೇ?",
        "tip": "Spoken shortcut: '-bōdā?' ('Nānu bar-bōdā?' = May I come?)."
      },
      {
        "id": "d18p2",
        "kn": "ನೀವು ಇದನ್ನು ಮಾಡ್ಬೋದು",
        "rom": "Nī-vu i-dan-nu māḍ-bō-du",
        "en": "You can do this",
        "formal": "ನೀವು ಇದನ್ನು ಮಾಡಬಹುದು",
        "tip": "'-bōdu' = can / may / is allowed."
      },
      {
        "id": "d18p3",
        "kn": "ನಾನು ಬೇಗ ಹೋಗ್ಬೇಕು",
        "rom": "Nā-nu bē-ga hōg-bē-ku",
        "en": "I have to go early",
        "formal": "ನಾನು ಬೇಗ ಹೋಗಬೇಕು",
        "tip": "Verb + bēku = need to / must."
      },
      {
        "id": "d18p4",
        "kn": "ಇಲ್ಲಿ ಪಾರ್ಕ್ ಮಾಡ್ಬಾರ್ದು",
        "rom": "Il-li park māḍ-bār-du",
        "en": "You must not park here",
        "formal": "ಇಲ್ಲಿ ನಿಲ್ಲಿಸಬಾರದು",
        "tip": "'-bārdu' = shouldn't / prohibited."
      },
      {
        "id": "d18p5",
        "kn": "ಒಂದು ಪ್ರಶ್ನೆ ಕೇಳ್ಬೋದಾ?",
        "rom": "On-du pra-śne kēḷ-bō-dā?",
        "en": "May I ask a question?",
        "formal": "ಒಂದು ಪ್ರಶ್ನೆ ಕೇಳಬಹುದೇ?",
        "tip": "Polite opener in offices, banks, or shops."
      },
      {
        "id": "d18p6",
        "kn": "ನನಗೆ ಸ್ವಲ್ಪ ಕನ್ನಡ ಬರುತ್ತೆ",
        "rom": "Na-na-ge swal-pa Kan-na-ḍa ba-rut-te",
        "en": "I can speak / know a little Kannada",
        "formal": "ನನಗೆ ಕನ್ನಡ ಬರುತ್ತದೆ",
        "tip": "For skills/languages, Kannada uses 'Nanage [skill] barutte' (lit. comes to me)!"
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಸರ್, ಒಂದು ಪ್ರಶ್ನೆ ಕೇಳ್ಬೋದಾ?",
        "rom": "Sir, ondu praśne kēḷbōdā?",
        "en": "Sir, may I ask a question?"
      },
      {
        "speaker": "Guard",
        "kn": "ಹೇಳಿ ಸರ್, ಏನು?",
        "rom": "Hēḷi sir, ēnu?",
        "en": "Tell me sir, what is it?"
      },
      {
        "speaker": "You",
        "kn": "ನಾನು ಬೈಕ್ ಇಲ್ಲಿ ಪಾರ್ಕ್ ಮಾಡ್ಬೋದಾ?",
        "rom": "Nānu bike illi park māḍbōdā?",
        "en": "Can I park my bike here?"
      },
      {
        "speaker": "Guard",
        "kn": "ಇಲ್ಲ ಸರ್, ಇಲ್ಲಿ ಮಾಡ್ಬಾರ್ದು. ಮುಂದೆ ಬೇಸ್‌ಮೆಂಟ್‌ನಲ್ಲಿ ನಿಲ್ಲಿಸಿ.",
        "rom": "Illa sir, illi māḍbārdu. Munde basement-nalli nillisi.",
        "en": "No sir, you shouldn't park here. Park in the basement ahead."
      }
    ],
    "speakTarget": {
      "kn": "ಒಂದು ಪ್ರಶ್ನೆ ಕೇಳ್ಬೋದಾ? ನನಗೆ ಸ್ವಲ್ಪ ಕನ್ನಡ ಬರುತ್ತೆ",
      "rom": "Ondu praśne kēḷbōdā? Nanage swalpa Kannaḍa barutte",
      "en": "May I ask a question? I know a little Kannada"
    },
    "reading": {
      "topic": "Kannada Vowels (Swaragalu) Part 1",
      "items": [
        {
          "kn": "ಅ / ಆ",
          "rom": "a / ā",
          "en": "short a (as in America) / long ā (as in father)"
        },
        {
          "kn": "ಇ / ಈ",
          "rom": "i / ī",
          "en": "short i (pin) / long ī (seen)"
        },
        {
          "kn": "ಉ / ಊ",
          "rom": "u / ū",
          "en": "short u (put) / long ū (moon)"
        },
        {
          "kn": "ಎ / ಏ",
          "rom": "e / ē",
          "en": "short e (pet) / long ē (cake)"
        }
      ]
    },
    "quiz": [
      {
        "q": "What does 'Māḍbārdu' mean?",
        "options": [
          "Can do",
          "Must do",
          "Must not / Shouldn't do",
          "Did not do"
        ],
        "ans": 2
      },
      {
        "q": "How do you say 'I know/can speak a little Kannada'?",
        "options": [
          "Nanage swalpa Kannaḍa barutte",
          "Nānu Kannaḍa bēku",
          "Nanage Kannaḍa māḍde",
          "Nīvu Kannaḍa barutte"
        ],
        "ans": 0
      },
      {
        "q": "Which ending asks polite permission ('May I...?')?",
        "options": [
          "-bōdā?",
          "-lilla?",
          "-tīni?",
          "-de?"
        ],
        "ans": 0
      }
    ]
  },
  {
    "day": 19,
    "week": 3,
    "phase": "The Verb Engine (A2 Core)",
    "cefr": "A2.1",
    "title": "Connecting Clauses: Because, If, When, But",
    "goal": "Stop speaking in choppy 3-word phrases and link ideas into natural flowing sentences.",
    "identityBadge": "Flow Builder",
    "grammarTip": "5 magic connectors transform A1 speech into A2 fluency: 'Ādre' (but), 'Yākandre' (because), 'Matte' (and/then), 'Āgā' (then), and '-re' attached to a verb for 'If' ('Bandre' = if you come).",
    "phrases": [
      {
        "id": "d19p1",
        "kn": "ಆದ್ರೆ (But) / ಯಾಕಂದ್ರೆ (Because)",
        "rom": "Ā-dre / Yā-kan-dre",
        "en": "But / Because",
        "formal": "ಆದರೆ / ಏಕೆಂದರೆ",
        "tip": "Example: 'Bēku, ādre īga time illa' (I want to, but no time now)."
      },
      {
        "id": "d19p2",
        "kn": "ಮಳೆ ಬಂದ್ರೆ, ನಾನು ಕ್ಯಾಬ್ ಬುಕ್ ಮಾಡ್ತೀನಿ",
        "rom": "Ma-ḷe ban-dre, nā-nu cab book māḍ-tī-ni",
        "en": "If it rains, I will book a cab",
        "formal": "ಮಳೆ ಬಂದರೆ...",
        "tip": "Past stem + '-re' = 'If'! Bandre (if comes), Hōdre (if goes), Māḍidre (if does)."
      },
      {
        "id": "d19p3",
        "kn": "ಸಾಧ್ಯ ಆದ್ರೆ ಬೇಗ ಬನ್ನಿ",
        "rom": "Sā-dhya ā-dre bē-ga ban-ni",
        "en": "If possible, please come early",
        "formal": "ಸಾಧ್ಯವಾದರೆ ಬೇಗ ಬನ್ನಿ",
        "tip": "Sādhya ādre = if possible. Super polite!"
      },
      {
        "id": "d19p4",
        "kn": "ಕೆಲಸ ಮುಗಿಸಿ ಮನೆಗೆ ಹೋಗ್ತೀನಿ",
        "rom": "Ke-la-sa mu-gi-si ma-ne-ge hōg-tī-ni",
        "en": "After finishing work, I'll go home",
        "formal": "ಕೆಲಸ ಮುಗಿಸಿ ಮನೆಗೆ ಹೋಗುತ್ತೇನೆ",
        "tip": "Chaining actions: 'Ūṭa māḍi banni' = Eat and come!"
      },
      {
        "id": "d19p5",
        "kn": "ಅದಕ್ಕೆ ನಾನು ಬರ್ಲಿಲ್ಲ",
        "rom": "A-dak-ke nā-nu bar-lil-la",
        "en": "That's why I didn't come",
        "formal": "ಅದಕ್ಕಾಗಿ ನಾನು ಬರಲಿಲ್ಲ",
        "tip": "Adakke = therefore / that's why."
      },
      {
        "id": "d19p6",
        "kn": "ಅಥವಾ / ಮತ್ತೆ",
        "rom": "A-tha-vā (or) / Mat-te (and / again)",
        "en": "Or / And (also 'again')",
        "formal": "ಅಥವಾ / ಮತ್ತು",
        "tip": "Matte is used everywhere in spoken Kannada for 'and then'."
      }
    ],
    "dialogue": [
      {
        "speaker": "Colleague",
        "kn": "ಇವತ್ತು ಆಫೀಸ್‌ಗೆ ಬರ್ತೀರಾ?",
        "rom": "Ivattu office-ge bartīrā?",
        "en": "Are you coming to the office today?"
      },
      {
        "speaker": "You",
        "kn": "ಬರಬೇಕಿತ್ತು, ಆದ್ರೆ ಮಳೆ ತುಂಬಾ ಇದೆ. ಅದಕ್ಕೆ ಮನೆಯಿಂದ ಕೆಲಸ ಮಾಡ್ತಾ ಇದ್ದೀನಿ.",
        "rom": "Barabēkittu, ādre maḷe tumbā ide. Adakke maneyinda kelasa māḍtā iddīni.",
        "en": "I had to come, but it's raining heavily. That's why I'm working from home."
      },
      {
        "speaker": "Colleague",
        "kn": "ಸರಿ, ಮಳೆ ನಿಂತರೆ ಸಂಜೆ ಸಿಗೋಣ.",
        "rom": "Sari, maḷe nintare sanje sigōṇa.",
        "en": "Okay, if the rain stops, let's meet in the evening."
      },
      {
        "speaker": "You",
        "kn": "ಸಾಧ್ಯ ಆದ್ರೆ ಖಂಡಿತ ಬರ್ತೀನಿ!",
        "rom": "Sādhya ādre khaṇḍita bartīni!",
        "en": "If possible, I'll definitely come!"
      }
    ],
    "speakTarget": {
      "kn": "ಸಾಧ್ಯ ಆದ್ರೆ ಬೇಗ ಬನ್ನಿ, ಯಾಕಂದ್ರೆ ಟ್ರಾಫಿಕ್ ಜಾಸ್ತಿ ಇದೆ",
      "rom": "Sādhya ādre bēga banni, yākandre traffic jāsti ide",
      "en": "If possible come early, because traffic is heavy"
    },
    "reading": {
      "topic": "Kannada Vowels (Swaragalu) Part 2",
      "items": [
        {
          "kn": "ಐ",
          "rom": "ai",
          "en": "ai (as in 'aidu' = 5)"
        },
        {
          "kn": "ಒ / ಓ",
          "rom": "o / ō",
          "en": "short o (ondu = 1) / long ō (ōdu = read)"
        },
        {
          "kn": "ಔ",
          "rom": "au",
          "en": "au (as in 'haudu' = yes)"
        },
        {
          "kn": "ಅಂ / ಅಃ",
          "rom": "am / aha",
          "en": "anusvara (nasal m/n) / visarga"
        }
      ]
    },
    "quiz": [
      {
        "q": "What does 'Sādhya ādre' mean?",
        "options": [
          "Because of that",
          "If possible",
          "Don't do it",
          "Afterwards"
        ],
        "ans": 1
      },
      {
        "q": "Match 'But', 'Because', and 'That's why':",
        "options": [
          "Ādre / Yākandre / Adakke",
          "Matte / Athavā / Āga",
          "Elli / Yāke / Hēge",
          "Haudu / Illa / Alla"
        ],
        "ans": 0
      },
      {
        "q": "What does 'Maḷe bandre' mean?",
        "options": [
          "It rained",
          "It is raining",
          "If it rains",
          "It won't rain"
        ],
        "ans": 2
      }
    ]
  },
  {
    "day": 20,
    "week": 3,
    "phase": "The Verb Engine (A2 Core)",
    "cefr": "A2.1",
    "title": "Adjectives, Comparisons & Describing Things",
    "goal": "Describe sizes, quality, speed, and compare options ('better than', 'cheaper').",
    "identityBadge": "Sharp Describer",
    "grammarTip": "To compare ('better than X'), attach '-kinta' (than) to X! Example: 'Idakkinta adu chennāgide' = That is better than this.",
    "phrases": [
      {
        "id": "d20p1",
        "kn": "ದೊಡ್ಡದು / ಚಿಕ್ಕದು",
        "rom": "Doḍ-ḍa-du (big) / Chik-ka-du (small)",
        "en": "Big one / Small one",
        "formal": "ದೊಡ್ಡದು / ಚಿಕ್ಕದು",
        "tip": "Before a noun drop '-du': Doḍḍa mane (big house), Chikka room."
      },
      {
        "id": "d20p2",
        "kn": "ಹೊಸದು / ಹಳೆದು",
        "rom": "Ho-sa-du (new) / Ha-ḷe-du (old)",
        "en": "New one / Old one",
        "formal": "ಹೊಸದು / ಹಳೆಯದು",
        "tip": "'Nānu ī ūrige hosaba' = I'm new to this city!"
      },
      {
        "id": "d20p3",
        "kn": "ಇದಕ್ಕಿಂತ ಅದು ಚೆನ್ನಾಗಿದೆ",
        "rom": "I-dak-kin-ta a-du chen-nā-gi-de",
        "en": "That one is better than this one",
        "formal": "ಇದಕ್ಕಿಂತ ಅದು ಚೆನ್ನಾಗಿದೆ",
        "tip": "'-kinta' = than. Works on any noun!"
      },
      {
        "id": "d20p4",
        "kn": "ಸುಲಭ / ಕಷ್ಟ",
        "rom": "Su-la-bha (easy) / Kaṣ-ṭa (difficult)",
        "en": "Easy / Difficult",
        "formal": "ಸುಲಭ / ಕಷ್ಟ",
        "tip": "'Kannaḍa tumbā sulabha!' = Kannada is very easy!"
      },
      {
        "id": "d20p5",
        "kn": "ಬೇಗ / ನಿಧಾನ",
        "rom": "Bē-ga (fast/early) / Ni-dhā-na (slow)",
        "en": "Fast / Slow",
        "formal": "ವೇಗ / ನಿಧಾನ",
        "tip": "Add '-vāgi' for adverb: Nidhānavāgi (slowly)."
      },
      {
        "id": "d20p6",
        "kn": "ಸ್ವಚ್ಛ / ಗಲೀಜು",
        "rom": "Swach-cha (clean) / Ga-lī-ju (dirty)",
        "en": "Clean / Dirty",
        "formal": "ಸ್ವಚ್ಛ / ಕೊಳಕು",
        "tip": "Useful for apartments, restaurants, and housekeeping."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ಇದಕ್ಕಿಂತ ಸ್ವಲ್ಪ ದೊಡ್ಡ ಸೈಜ್ ಇದೆಯಾ?",
        "rom": "Aṇṇā, idakkinta swalpa doḍḍa size ideyā?",
        "en": "Brother, do you have a slightly bigger size than this?"
      },
      {
        "speaker": "Shopkeeper",
        "kn": "ಹೌದು ಸರ್, ಈ ಹೊಸ ಕಲರ್ ನೋಡಿ.",
        "rom": "Haudu sir, ī hosa color nōḍi.",
        "en": "Yes sir, look at this new color."
      },
      {
        "speaker": "You",
        "kn": "ಇದು ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ, ಬೆಲೆ ಎಷ್ಟು?",
        "rom": "Idu tumbā chennāgide, bele eṣṭu?",
        "en": "This is really nice, what's the price?"
      },
      {
        "speaker": "Shopkeeper",
        "kn": "ಐನೂರು ರೂಪಾಯಿ, ತುಂಬಾ ಒಳ್ಳೇ ಕ್ವಾಲಿಟಿ.",
        "rom": "Ainūru rūpāyi, tumbā oḷḷē quality.",
        "en": "Five hundred rupees, very good quality."
      }
    ],
    "speakTarget": {
      "kn": "ಇದಕ್ಕಿಂತ ಅದು ಚೆನ್ನಾಗಿದೆ, ಕನ್ನಡ ತುಂಬಾ ಸುಲಭ",
      "rom": "Idakkinta adu chennāgide, Kannaḍa tumbā sulabha",
      "en": "That is better than this, Kannada is very easy"
    },
    "reading": {
      "topic": "Core Consonants: Ka-varga & Cha-varga",
      "items": [
        {
          "kn": "ಕ / ಗ",
          "rom": "ka / ga",
          "en": "ಕನ್ನಡ (Kannaḍa), ಗಾಡಿ (gāḍi = vehicle)"
        },
        {
          "kn": "ಚ / ಜ",
          "rom": "cha / ja",
          "en": "ಚೆನ್ನಾಗಿ (chennāgi), ಜನ (jana = people)"
        },
        {
          "kn": "ಟ / ಡ",
          "rom": "ṭa / ḍa",
          "en": "ಟಿಕೆಟ್ (ṭikeṭ), ಡಬ್ಬಿ (ḍabbi = box)"
        },
        {
          "kn": "ತ / ದ / ನ",
          "rom": "ta / da / na",
          "en": "ತಂದೆ (tande), ದಾರಿ (dāri = road), ನೀರು (nīru)"
        }
      ]
    },
    "quiz": [
      {
        "q": "Which suffix creates comparisons ('than')?",
        "options": [
          "-kinta",
          "-ōskara",
          "-inda",
          "-jote"
        ],
        "ans": 0
      },
      {
        "q": "What are the opposites 'Doḍḍadu' and 'Chikkadu'?",
        "options": [
          "New / Old",
          "Big / Small",
          "Easy / Hard",
          "Clean / Dirty"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Sulabha' mean?",
        "options": [
          "Difficult",
          "Expensive",
          "Easy",
          "Slow"
        ],
        "ans": 2
      }
    ]
  },
  {
    "day": 21,
    "week": 3,
    "phase": "The Verb Engine (A2 Core)",
    "cefr": "A2.1",
    "title": "Phone Calls & Coordinating Logistics",
    "goal": "Handle delivery calls, cab driver calls, and quick phone check-ins smoothly.",
    "identityBadge": "Phone Call Pro",
    "grammarTip": "Phone calls feel stressful because there are no visual cues. Mastering 6 standard phone phrases eliminates 90% of anxiety immediately.",
    "phrases": [
      {
        "id": "d21p1",
        "kn": "ಹಲೋ, ಹೇಳಿ! ಯಾರು ಮಾತಾಡ್ತಾ ಇರೋದು?",
        "rom": "Hello, hēḷi! Yā-ru mā-tāḍ-tā i-rō-du?",
        "en": "Hello, go ahead! Who is speaking?",
        "formal": "ಯಾರು ಮಾತನಾಡುತ್ತಿರುವುದು?",
        "tip": "Natural, polite way to ask who is calling."
      },
      {
        "id": "d21p2",
        "kn": "ನಿಮ್ಮ ವಾಯ್ಸ್ ಸರಿಯಾಗಿ ಕೇಳಿಸ್ತಾ ಇಲ್ಲ",
        "rom": "Nim-ma voice sa-ri-yā-gi kē-lis-tā il-la",
        "en": "Your voice isn't audible properly",
        "formal": "ನಿಮ್ಮ ಧ್ವನಿ ಕೇಳಿಸುತ್ತಿಲ್ಲ",
        "tip": "Kēḷistā illa = not audible; Sariyāgi = properly."
      },
      {
        "id": "d21p3",
        "kn": "ನಾನು ಲೊಕೇಶನ್ ಕಳಿಸ್ತೀನಿ / ವಾಟ್ಸಾಪ್ ಮಾಡ್ತೀನಿ",
        "rom": "Nā-nu location ka-ḷis-tī-ni / WhatsApp māḍ-tī-ni",
        "en": "I will send the location / WhatsApp you",
        "formal": "ಕಳುಹಿಸುತ್ತೇನೆ",
        "tip": "Kaḷistīni = I will send."
      },
      {
        "id": "d21p4",
        "kn": "ನಾನು ಮೀಟಿಂಗ್‌ನಲ್ಲಿ ಇದ್ದೀನಿ, ಆಮೇಲೆ ಕಾಲ್ ಮಾಡ್ತೀನಿ",
        "rom": "Nā-nu meeting-nalli id-dī-ni, ā-mē-le call māḍ-tī-ni",
        "en": "I'm in a meeting, I'll call later",
        "formal": "ನಂತರ ಕರೆ ಮಾಡುತ್ತೇನೆ",
        "tip": "Lifesaver for workdays!"
      },
      {
        "id": "d21p5",
        "kn": "ನೀವು ಎಲ್ಲಿ ತಲುಪಿದ್ರಿ?",
        "rom": "Nī-vu el-li ta-lu-pi-dri?",
        "en": "Where have you reached?",
        "formal": "ನೀವು ಎಲ್ಲಿಗೆ ತಲುಪಿದಿರಿ?",
        "tip": "Talupu = to reach. 'Nānu talupide' = I reached."
      },
      {
        "id": "d21p6",
        "kn": "ಗೇಟ್ ಹತ್ತಿರ ಬಂದು ಕಾಲ್ ಮಾಡಿ",
        "rom": "Gate hat-ti-ra ban-du call mā-ḍi",
        "en": "Come to the gate and call me",
        "formal": "ಗೇಟ್ ಬಳಿ ಬಂದು ಕರೆ ಮಾಡಿ",
        "tip": "'Bandu' = having come (chaining two actions)."
      }
    ],
    "dialogue": [
      {
        "speaker": "Driver",
        "kn": "ಹಲೋ ಸರ್, ನಾನು ನಿಮ್ಮ ಪಿಕಪ್ ಹತ್ತಿರ ಬಂದಿದ್ದೀನಿ.",
        "rom": "Hello sir, nānu nimma pickup hattira bandiddīni.",
        "en": "Hello sir, I've arrived near your pickup."
      },
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ನಿಮ್ಮ ವಾಯ್ಸ್ ಸ್ವಲ್ಪ ಕಟ್ ಆಗ್ತಿದೆ. ಎಲ್ಲಿ ನಿಂತಿದ್ದೀರಾ?",
        "rom": "Aṇṇā, nimma voice swalpa cut āgtide. Elli nintiddīrā?",
        "en": "Brother, your voice is breaking a bit. Where are you standing?"
      },
      {
        "speaker": "Driver",
        "kn": "ಮೇನ್ ಗೇಟ್ ಎದುರುಗಡೆ ಇದ್ದೀನಿ ಸರ್.",
        "rom": "Main gate edurugaḍe iddīni sir.",
        "en": "I'm opposite the main gate sir."
      },
      {
        "speaker": "You",
        "kn": "ಗೊತ್ತಾಯ್ತು, ಎರಡು ನಿಮಿಷದಲ್ಲಿ ಕೆಳಗೆ ಬರ್ತೀನಿ.",
        "rom": "Gottāytu, eraḍu nimiṣadalli keḷage bartīni.",
        "en": "Got it, I'll come down in two minutes."
      }
    ],
    "speakTarget": {
      "kn": "ನಿಮ್ಮ ವಾಯ್ಸ್ ಕೇಳಿಸ್ತಾ ಇಲ್ಲ, ನಾನು ಲೊಕೇಶನ್ ಕಳಿಸ್ತೀನಿ",
      "rom": "Nimma voice kēḷistā illa, nānu location kaḷistīni",
      "en": "I can't hear you clearly, I will send the location"
    },
    "reading": {
      "topic": "Core Consonants: Pa-varga & Liquids",
      "items": [
        {
          "kn": "ಪ / ಬ / ಮ",
          "rom": "pa / ba / ma",
          "en": "ಪುಸ್ತಕ (pustaka), ಬಸ್ (bas), ಮನೆ (mane)"
        },
        {
          "kn": "ಯ / ರ / ಲ / ವ",
          "rom": "ya / ra / la / va",
          "en": "ಯಾರು (yāru), ರಸ್ತೆ (raste = road), ವಾರ (vāra = week)"
        },
        {
          "kn": "ಶ / ಸ / ಹ",
          "rom": "śa / sa / ha",
          "en": "ಶಾಲೆ (śāle), ಸಮಯ (samaya), ಹಾಲು (hālu = milk)"
        },
        {
          "kn": "ಳ",
          "rom": "ḷa",
          "en": "retroflex L: ಕನ್ನಡದ ಒಳಗೆ (oḷage), ಮಳೆ (maḷe)"
        }
      ]
    },
    "quiz": [
      {
        "q": "How do you say 'I will send the location'?",
        "options": [
          "Location kaḷistīni",
          "Location tagoṇḍe",
          "Location baralla",
          "Location nillisi"
        ],
        "ans": 0
      },
      {
        "q": "What does 'Kēḷistā illa' mean on a phone call?",
        "options": [
          "I'm in a meeting",
          "It's not audible / I can't hear",
          "I reached",
          "Call me tomorrow"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Edurugaḍe' mean?",
        "options": [
          "Behind",
          "Opposite / In front of",
          "Inside",
          "Far away"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 22,
    "week": 4,
    "phase": "Real-World Fluency (A2+)",
    "cefr": "A2.2",
    "title": "Apartment, Landlord & Home Maintenance",
    "goal": "Talk to landlords, plumbers, electricians, and house help about repairs and rent.",
    "identityBadge": "Home Manager",
    "grammarTip": "Use 'Kelasa māḍtā illa' (is not working) for ANY appliance: 'Fan kelasa māḍtā illa', 'Geyser kelasa māḍtā illa', 'Tap leak āgtide'.",
    "phrases": [
      {
        "id": "d22p1",
        "kn": "ನೀರು ಬರ್ತಾ ಇಲ್ಲ / ಕರೆಂಟ್ ಹೋಯ್ತು",
        "rom": "Nī-ru bar-tā il-la / Current hōy-tu",
        "en": "Water isn't coming / Power went out",
        "formal": "ವಿದ್ಯುತ್ ಹೋಯಿತು",
        "tip": "Hōytu = went (neuter past of hōgu)."
      },
      {
        "id": "d22p2",
        "kn": "ಗೀಸರ್ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡ್ತಾ ಇಲ್ಲ",
        "rom": "Geyser sa-ri-yā-gi ke-la-sa māḍ-tā il-la",
        "en": "The geyser isn't working properly",
        "formal": "ಸರಿಯಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿಲ್ಲ",
        "tip": "Swap 'Geyser' with AC, Wi-Fi, Tap, or Lift!"
      },
      {
        "id": "d22p3",
        "kn": "ಪ್ಲಂಬರ್‌ನ ಯಾವಾಗ ಕಳಿಸ್ತೀರಾ?",
        "rom": "Plumber-na yā-vā-ga ka-ḷis-tī-rā?",
        "en": "When will you send the plumber?",
        "formal": "ಯಾವಾಗ ಕಳುಹಿಸುತ್ತೀರಿ?",
        "tip": "'-na' / '-annu' marks the object of the action."
      },
      {
        "id": "d22p4",
        "kn": "ಬಾಡಿಗೆ ಟ್ರಾನ್ಸ್‌ಫರ್ ಮಾಡಿದ್ದೀನಿ",
        "rom": "Bā-ḍi-ge transfer mā-ḍid-dī-ni",
        "en": "I have transferred the rent",
        "formal": "ಬಾಡಿಗೆ ಕಳುಹಿಸಿದ್ದೇನೆ",
        "tip": "Bāḍige = rent! '-iddīni' on past stem = present perfect ('have done')."
      },
      {
        "id": "d22p5",
        "kn": "ಇವತ್ತು ಸ್ವಲ್ಪ ಚೆನ್ನಾಗಿ ಕ್ಲೀನ್ ಮಾಡಿ",
        "rom": "I-vat-tu swal-pa chen-nā-gi clean mā-ḍi",
        "en": "Please clean nicely today",
        "formal": "ಸ್ವಚ್ಛವಾಗಿ ಒರೆಸಿ",
        "tip": "Kasa guḍisi = sweep; Oresi = mop/wipe."
      },
      {
        "id": "d22p6",
        "kn": "ಬೀಗ ಹಾಕಿ ಹೋಗಿ / ಕೀ ಇಲ್ಲಿ ಇಡಿ",
        "rom": "Bī-ga hā-ki hō-gi / Key il-li i-ḍi",
        "en": "Lock up and go / Keep the key here",
        "formal": "ಬೀಗ ಹಾಕಿ ಹೋಗಿ",
        "tip": "Iḍi = please keep/place."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ನಮಸ್ಕಾರ ಅಂಕಲ್, ಬಾತ್‌ರೂಮ್ ಟ್ಯಾಪ್ ಲೀಕ್ ಆಗ್ತಿದೆ.",
        "rom": "Namaskāra uncle, bathroom tap leak āgtide.",
        "en": "Hello uncle, the bathroom tap is leaking."
      },
      {
        "speaker": "Landlord",
        "kn": "ಹೌದಾ? ನಾನು ಇವತ್ತು ಸಂಜೆ ಪ್ಲಂಬರ್‌ನ ಕಳಿಸ್ತೀನಿ.",
        "rom": "Haudā? Nānu ivattu sanje plumber-na kaḷistīni.",
        "en": "Really? I'll send the plumber this evening."
      },
      {
        "speaker": "You",
        "kn": "ತುಂಬಾ ಥ್ಯಾಂಕ್ಸ್. ಮತ್ತೆ ಈ ತಿಂಗಳ ಬಾಡಿಗೆ ಟ್ರಾನ್ಸ್‌ಫರ್ ಮಾಡಿದ್ದೀನಿ.",
        "rom": "Tumbā thanks. Matte ī tingaḷa bāḍige transfer māḍiddīni.",
        "en": "Thanks a lot. Also I've transferred this month's rent."
      },
      {
        "speaker": "Landlord",
        "kn": "ಹೌದು, ಬಂತು. ಥ್ಯಾಂಕ್ಸ್!",
        "rom": "Haudu, bantu. Thanks!",
        "en": "Yes, received it. Thanks!"
      }
    ],
    "speakTarget": {
      "kn": "ಬಾಡಿಗೆ ಟ್ರಾನ್ಸ್‌ಫರ್ ಮಾಡಿದ್ದೀನಿ, ಪ್ಲಂಬರ್‌ನ ಕಳಿಸ್ತೀರಾ?",
      "rom": "Bāḍige transfer māḍiddīni, plumber-na kaḷistīrā?",
      "en": "I transferred the rent, will you send the plumber?"
    },
    "reading": {
      "topic": "Vowel Signs (Kagunita) on 'ಕ' (ka)",
      "items": [
        {
          "kn": "ಕ / ಕಾ",
          "rom": "ka / kā",
          "en": "Inherent 'a' vs long 'ā' mark (ಾ)"
        },
        {
          "kn": "ಕಿ / ಕೀ",
          "rom": "ki / kī",
          "en": "Short 'i' (ಿ) vs long 'ī' (ೀ)"
        },
        {
          "kn": "ಕು / ಕೂ",
          "rom": "ku / kū",
          "en": "Short 'u' (ು) vs long 'ū' (ೂ)"
        },
        {
          "kn": "ಕೆ / ಕೇ / ಕೊ / ಕೋ",
          "rom": "ke / kē / ko / kō",
          "en": "Notice how logical the vowel tails are!"
        }
      ]
    },
    "quiz": [
      {
        "q": "What does 'Bāḍige' mean?",
        "options": [
          "Electricity",
          "Rent",
          "Key",
          "Plumber"
        ],
        "ans": 1
      },
      {
        "q": "How do you say 'Power went out'?",
        "options": [
          "Current bantu",
          "Current hōytu",
          "Current bēku",
          "Current ide"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Illi iḍi' mean?",
        "options": [
          "Keep/place it here",
          "Throw it away",
          "Lock the door",
          "Wash it"
        ],
        "ans": 0
      }
    ]
  },
  {
    "day": 23,
    "week": 4,
    "phase": "Real-World Fluency (A2+)",
    "cefr": "A2.2",
    "title": "Workplace & Tech Team Rapport",
    "goal": "Chat casually with Kannada-speaking teammates at coffee breaks, lunches, and standups.",
    "identityBadge": "Office Connector",
    "grammarTip": "Bengaluru tech teams naturally code-switch (Kannada grammar + English tech nouns). Using Kannada verbs around English work terms sounds 100% authentic, never forced!",
    "phrases": [
      {
        "id": "d23p1",
        "kn": "ಕೆಲಸ ಹೇಗೆ ನಡೀತಾ ಇದೆ?",
        "rom": "Ke-la-sa hē-ge na-ḍī-tā i-de?",
        "en": "How is work going?",
        "formal": "ಕೆಲಸ ಹೇಗೆ ನಡೆಯುತ್ತಿದೆ?",
        "tip": "Naḍītā ide = is going on / running."
      },
      {
        "id": "d23p2",
        "kn": "ಲಂಚ್‌ಗೆ ಹೋಗೋಣವಾ?",
        "rom": "Lunch-ge hō-gō-ṇa-vā?",
        "en": "Shall we go for lunch?",
        "formal": "ಊಟಕ್ಕೆ ಹೋಗೋಣವೇ?",
        "tip": "Instant team bonding phrase!"
      },
      {
        "id": "d23p3",
        "kn": "ಸ್ವಲ್ಪ ಬ್ರೇಕ್ ತಗೊಳ್ಳೋಣ",
        "rom": "Swal-pa break ta-goḷ-ḷō-ṇa",
        "en": "Let's take a short break",
        "formal": "ವಿರಾಮ ತೆಗೆದುಕೊಳ್ಳೋಣ",
        "tip": "Chai/coffee break invitation."
      },
      {
        "id": "d23p4",
        "kn": "ನನಗೆ ಐದು ನಿಮಿಷ ಕೊಡಿ, ನೋಡಿ ಹೇಳ್ತೀನಿ",
        "rom": "Na-na-ge ai-du ni-mi-ṣa ko-ḍi, nō-ḍi hēḷ-tī-ni",
        "en": "Give me 5 minutes, I'll check and tell you",
        "formal": "ನೋಡಿ ತಿಳಿಸುತ್ತೇನೆ",
        "tip": "'Nōḍi hēḷtīni' = I'll look and let you know."
      },
      {
        "id": "d23p5",
        "kn": "ತುಂಬಾ ಒಳ್ಳೇ ಐಡಿಯಾ!",
        "rom": "Tum-bā oḷ-ḷē idea!",
        "en": "That's a really great idea!",
        "formal": "ಒಳ್ಳೆಯ ಆಲೋಚನೆ",
        "tip": "Oḷḷē = good/great."
      },
      {
        "id": "d23p6",
        "kn": "ವೀಕೆಂಡ್ ಪ್ಲಾನ್ ಏನು?",
        "rom": "Weekend plan ē-nu?",
        "en": "What's the weekend plan?",
        "formal": "ವಾರಾಂತ್ಯದ ಯೋಜನೆ ಏನು?",
        "tip": "Classic Friday afternoon question."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಹೇಗಿದ್ದೀರಾ? ಕೆಲಸ ಹೇಗೆ ನಡೀತಾ ಇದೆ?",
        "rom": "Hēgiddīrā? Kelasa hēge naḍītā ide?",
        "en": "How are you? How's work going?"
      },
      {
        "speaker": "Teammate",
        "kn": "ಪರವಾಗಿಲ್ಲ, ಸ್ವಲ್ಪ ಜಾಸ್ತಿ ಇದೆ. ಲಂಚ್‌ಗೆ ಹೋಗೋಣವಾ?",
        "rom": "Paravāgilla, swalpa jāsti ide. Lunch-ge hōgōṇavā?",
        "en": "Not bad, a bit busy. Shall we go for lunch?"
      },
      {
        "speaker": "You",
        "kn": "ಹೌದು, ಈ ಕಾಲ್ ಮುಗಿಸಿ ಹತ್ತು ನಿಮಿಷದಲ್ಲಿ ಬರ್ತೀನಿ.",
        "rom": "Haudu, ī call mugisi hattu nimiṣadalli bartīni.",
        "en": "Yes, I'll finish this call and come in ten minutes."
      },
      {
        "speaker": "Teammate",
        "kn": "ಸರಿ, ಕೆಫೆಟೇರಿಯಾದಲ್ಲಿ ಸಿಗೋಣ!",
        "rom": "Sari, cafeteria-dalli sigōṇa!",
        "en": "Okay, let's meet in the cafeteria!"
      }
    ],
    "speakTarget": {
      "kn": "ಕೆಲಸ ಹೇಗೆ ನಡೀತಾ ಇದೆ? ಲಂಚ್‌ಗೆ ಹೋಗೋಣವಾ?",
      "rom": "Kelasa hēge naḍītā ide? Lunch-ge hōgōṇavā?",
      "en": "How is work going? Shall we go for lunch?"
    },
    "reading": {
      "topic": "Bengaluru Area Names in Script",
      "items": [
        {
          "kn": "ಇಂದಿರಾನಗರ",
          "rom": "Indirānagara",
          "en": "Indiranagar"
        },
        {
          "kn": "ಕೋರಮಂಗಲ",
          "rom": "Kōramaṅgala",
          "en": "Koramangala"
        },
        {
          "kn": "ಜಯನಗರ",
          "rom": "Jayanagara",
          "en": "Jayanagar"
        },
        {
          "kn": "ಮಲ್ಲೇಶ್ವರಂ",
          "rom": "Mallēśvaraṁ",
          "en": "Malleshwaram"
        }
      ]
    },
    "quiz": [
      {
        "q": "What does 'Nōḍi hēḷtīni' mean?",
        "options": [
          "I already saw it",
          "I'll check and tell you",
          "Don't look",
          "Please tell me"
        ],
        "ans": 1
      },
      {
        "q": "How do you ask 'How is work going?'",
        "options": [
          "Kelasa hēge naḍītā ide?",
          "Kelasa elli ide?",
          "Kelasa mugitu",
          "Kelasa bēḍa"
        ],
        "ans": 0
      },
      {
        "q": "Which phrase invites someone for lunch?",
        "options": [
          "Lunch-ge hōgōṇavā?",
          "Lunch āytā?",
          "Lunch bēḍa",
          "Lunch tinde"
        ],
        "ans": 0
      }
    ]
  },
  {
    "day": 24,
    "week": 4,
    "phase": "Real-World Fluency (A2+)",
    "cefr": "A2.2",
    "title": "Health, Pharmacy & Emergencies",
    "goal": "Describe symptoms, ask for medicine at a pharmacy, and handle urgent situations.",
    "identityBadge": "Care & Safety Ready",
    "grammarTip": "Body pain or symptoms use Dative 'Nanage' + symptom + 'ide': 'Nanage tale nōvu ide' (I have a headache), 'Nanage jwara ide' (I have a fever).",
    "phrases": [
      {
        "id": "d24p1",
        "kn": "ನನಗೆ ಹುಷಾರಿಲ್ಲ",
        "rom": "Na-na-ge hu-ṣā-ril-la",
        "en": "I am not feeling well",
        "formal": "ನನಗೆ ಆರೋಗ್ಯ ಸರಿಯಿಲ್ಲ",
        "tip": "Huṣāru = well/alert. 'Īga huṣārāgiddīrā?' = Better now?"
      },
      {
        "id": "d24p2",
        "kn": "ತಲೆ ನೋವು / ಹೊಟ್ಟೆ ನೋವು / ಜ್ವರ",
        "rom": "Ta-le nō-vu / Hoṭ-ṭe nō-vu / Jwa-ra",
        "en": "Headache / Stomach ache / Fever",
        "formal": "ತಲೆನೋವು / ಜ್ವರ",
        "tip": "Nōvu = pain; Kemmu = cough; Negeḍi = cold."
      },
      {
        "id": "d24p3",
        "kn": "ಇದಕ್ಕೆ ಮಾತ್ರೆ ಕೊಡಿ",
        "rom": "I-dak-ke mā-tre ko-ḍi",
        "en": "Please give tablets/medicine for this",
        "formal": "ಔಷಧಿ ಕೊಡಿ",
        "tip": "Mātre = tablet; Auṣadhi = medicine."
      },
      {
        "id": "d24p4",
        "kn": "ದಿನಕ್ಕೆ ಎಷ್ಟು ಸಾರಿ ತಗೋಬೇಕು?",
        "rom": "Di-nak-ke eṣ-ṭu sā-ri ta-gō-bē-ku?",
        "en": "How many times a day should I take it?",
        "formal": "ದಿನಕ್ಕೆ ಎಷ್ಟು ಬಾರಿ?",
        "tip": "Sāri = times. 'Ūṭada mēle' = after food."
      },
      {
        "id": "d24p5",
        "kn": "ಹತ್ತಿರ ಆಸ್ಪತ್ರೆ ಎಲ್ಲಿ ಇದೆ?",
        "rom": "Hat-ti-ra ās-pa-tre el-li i-de?",
        "en": "Where is the nearest hospital?",
        "formal": "ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆ ಎಲ್ಲಿದೆ?",
        "tip": "Āspatre = hospital."
      },
      {
        "id": "d24p6",
        "kn": "ತುರ್ತು ಇದೆ, ದಯವಿಟ್ಟು ಸಹಾಯ ಮಾಡಿ",
        "rom": "Tur-tu i-de, da-ya-viṭ-ṭu sa-hā-ya mā-ḍi",
        "en": "It's urgent, please help!",
        "formal": "ತುರ್ತು ಪರಿಸ್ಥಿತಿ",
        "tip": "Turtu = urgent/emergency."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ನೆನ್ನೆಯಿಂದ ಸ್ವಲ್ಪ ಜ್ವರ ಮತ್ತೆ ತಲೆ ನೋವು ಇದೆ.",
        "rom": "Aṇṇā, nenneyinda swalpa jwara matte tale nōvu ide.",
        "en": "Brother, since yesterday I have a mild fever and headache."
      },
      {
        "speaker": "Pharmacist",
        "kn": "ನೆಗಡಿ, ಕೆಮ್ಮು ಇದೆಯಾ?",
        "rom": "Negeḍi, kemmu ideyā?",
        "en": "Do you have a cold or cough?"
      },
      {
        "speaker": "You",
        "kn": "ಇಲ್ಲ, ಬರೀ ಜ್ವರ ಇದೆ. ಮಾತ್ರೆ ಕೊಡಿ.",
        "rom": "Illa, barī jwara ide. Mātre koḍi.",
        "en": "No, just fever. Please give tablets."
      },
      {
        "speaker": "Pharmacist",
        "kn": "ತಗೊಳ್ಳಿ. ಊಟದ ಮೇಲೆ ಬೆಳಿಗ್ಗೆ ರಾತ್ರಿ ತಗೊಳ್ಳಿ.",
        "rom": "Tagoḷḷi. Ūṭada mēle beḷigge rātri tagoḷḷi.",
        "en": "Take this. Take it after food morning and night."
      }
    ],
    "speakTarget": {
      "kn": "ನನಗೆ ಹುಷಾರಿಲ್ಲ, ತಲೆ ನೋವು ಇದೆ",
      "rom": "Nanage huṣārilla, tale nōvu ide",
      "en": "I am not well, I have a headache"
    },
    "reading": {
      "topic": "Hospital & Pharmacy Signage",
      "items": [
        {
          "kn": "ಆಸ್ಪತ್ರೆ",
          "rom": "Āspatre",
          "en": "Hospital"
        },
        {
          "kn": "ಔಷಧಾಲಯ",
          "rom": "Auṣadhālaya",
          "en": "Pharmacy / Medical Store"
        },
        {
          "kn": "ತುರ್ತು",
          "rom": "Turtu",
          "en": "Emergency"
        },
        {
          "kn": "ಕುಡಿಯುವ ನೀರು",
          "rom": "Kuḍiyuva nīru",
          "en": "Drinking Water"
        }
      ]
    },
    "quiz": [
      {
        "q": "How do you say 'I am not feeling well'?",
        "options": [
          "Nanage huṣārilla",
          "Nanage gottilla",
          "Nanage bēḍa",
          "Nanage hasivu"
        ],
        "ans": 0
      },
      {
        "q": "What does 'Ūṭada mēle' mean on a prescription?",
        "options": [
          "Before food",
          "After food",
          "With milk",
          "At night only"
        ],
        "ans": 1
      },
      {
        "q": "What is 'Mātre'?",
        "options": [
          "Hospital",
          "Fever",
          "Tablet / Pill",
          "Doctor"
        ],
        "ans": 2
      }
    ]
  },
  {
    "day": 25,
    "week": 4,
    "phase": "Real-World Fluency (A2+)",
    "cefr": "A2.2",
    "title": "Opinions, Feelings & Preferences",
    "goal": "Share what you think, love, prefer, and feel in genuine conversations.",
    "identityBadge": "Expressive Speaker",
    "grammarTip": "'Nanage anisutte' (It feels/seems to me) is the exact Kannada equivalent of 'I think that...'. Add 'anta' (that) after your thought!",
    "phrases": [
      {
        "id": "d25p1",
        "kn": "ನನಗೆ ಬೆಂಗಳೂರು ತುಂಬಾ ಇಷ್ಟ",
        "rom": "Na-na-ge Beṅ-ga-ḷū-ru tum-bā iṣ-ṭa",
        "en": "I really like Bengaluru",
        "formal": "ನನಗೆ ಬೆಂಗಳೂರು ಇಷ್ಟ",
        "tip": "Instant smile-maker with any local!"
      },
      {
        "id": "d25p2",
        "kn": "ನನಗೆ ತುಂಬಾ ಖುಷಿ ಆಯ್ತು",
        "rom": "Na-na-ge tum-bā khu-ṣi āy-tu",
        "en": "I'm very happy (glad to hear/meet)",
        "formal": "ಸಂತೋಷವಾಯಿತು",
        "tip": "Khuṣi = happy; Bējāru = sad/bored/upset."
      },
      {
        "id": "d25p3",
        "kn": "ಬೇಜಾರು ಮಾಡ್ಕೋಬೇಡಿ",
        "rom": "Bē-jā-ru māḍ-kō-bē-ḍi",
        "en": "Please don't feel bad / don't mind",
        "formal": "ಬೇಸರ ಮಾಡಿಕೊಳ್ಳಬೇಡಿ",
        "tip": "Super polite when declining an invite or correcting someone."
      },
      {
        "id": "d25p4",
        "kn": "ನನಗೆ ಅನಿಸುತ್ತೆ ಅದು ಸರಿ ಅಂತ",
        "rom": "Na-na-ge a-ni-sut-te a-du sa-ri an-ta",
        "en": "I feel/think that it is right",
        "formal": "ಅದು ಸರಿ ಎಂದು ನನಗೆ ಅನಿಸುತ್ತದೆ",
        "tip": "'Anta' is spoken Kannada's universal quotation/that connector!"
      },
      {
        "id": "d25p5",
        "kn": "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಏನು?",
        "rom": "Nim-ma a-bhi-prā-ya ē-nu?",
        "en": "What is your opinion?",
        "formal": "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಏನು?",
        "tip": "Abhiprāya = opinion/view."
      },
      {
        "id": "d25p6",
        "kn": "ನನಗೆ ಸುಸ್ತಾಗಿದೆ / ಟೈರ್ಡ್ ಆಗಿದೆ",
        "rom": "Na-na-ge sus-tā-gi-de",
        "en": "I am tired",
        "formal": "ನನಗೆ ಆಯಾಸವಾಗಿದೆ",
        "tip": "Sustu = tired/exhausted."
      }
    ],
    "dialogue": [
      {
        "speaker": "Friend",
        "kn": "ನಿಮಗೆ ಬೆಂಗಳೂರು ವೆದರ್ ಹೇಗೆ ಅನಿಸುತ್ತೆ?",
        "rom": "Nimage Beṅgaḷūru weather hēge anisutte?",
        "en": "How do you feel about Bengaluru weather?"
      },
      {
        "speaker": "You",
        "kn": "ನನಗೆ ತುಂಬಾ ಇಷ್ಟ! ಸಂಜೆ ವಾಕಿಂಗ್ ಹೋಗೋಕೆ ಸೂಪರ್ ಇರುತ್ತೆ.",
        "rom": "Nanage tumbā iṣṭa! Sanje walking hōgōke super irutte.",
        "en": "I love it! It's awesome for evening walks."
      },
      {
        "speaker": "Friend",
        "kn": "ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿ ತುಂಬಾ ಖುಷಿ ಆಯ್ತು.",
        "rom": "Nimmannu bhēṭiyāgi tumbā khuṣi āytu.",
        "en": "Very happy to have met you."
      },
      {
        "speaker": "You",
        "kn": "ನನಗೂ ತುಂಬಾ ಖುಷಿ ಆಯ್ತು!",
        "rom": "Nanagū tumbā khuṣi āytu!",
        "en": "Me too, very happy!"
      }
    ],
    "speakTarget": {
      "kn": "ನನಗೆ ಬೆಂಗಳೂರು ತುಂಬಾ ಇಷ್ಟ, ತುಂಬಾ ಖುಷಿ ಆಯ್ತು",
      "rom": "Nanage Beṅgaḷūru tumbā iṣṭa, tumbā khuṣi āytu",
      "en": "I really like Bengaluru, very happy"
    },
    "reading": {
      "topic": "Common Shop & Hotel Boards",
      "items": [
        {
          "kn": "ದರ್ಶಿನಿ",
          "rom": "Darśini",
          "en": "Darshini (Quick-service eatery)"
        },
        {
          "kn": "ಉಪಾಹಾರ",
          "rom": "Upāhāra",
          "en": "Tiffin / Breakfast"
        },
        {
          "kn": "ಸಸ್ಯಾಹಾರಿ",
          "rom": "Sasyāhāri",
          "en": "Vegetarian"
        },
        {
          "kn": "ಕಾಫಿ / ಟೀ",
          "rom": "Kāfi / Ṭī",
          "en": "Coffee / Tea"
        }
      ]
    },
    "quiz": [
      {
        "q": "What does 'Bējāru māḍkōbēḍi' mean?",
        "options": [
          "Don't feel bad / Don't mind",
          "Don't forget",
          "Come quickly",
          "I am tired"
        ],
        "ans": 0
      },
      {
        "q": "What does 'Sustāgide' mean?",
        "options": [
          "I'm happy",
          "I'm tired",
          "I'm hungry",
          "I'm ready"
        ],
        "ans": 1
      },
      {
        "q": "How do you say 'Me too' in 'Me too, I'm happy'?",
        "options": [
          "Nanagū",
          "Nānu",
          "Nimage",
          "Namma"
        ],
        "ans": 0
      }
    ]
  },
  {
    "day": 26,
    "week": 4,
    "phase": "Real-World Fluency (A2+)",
    "cefr": "A2.2",
    "title": "Reported Speech ('Anta') & Everyday Idioms",
    "goal": "Quote what someone said and use authentic Bengaluru conversational fillers.",
    "identityBadge": "Local Insider",
    "grammarTip": "In spoken Kannada, 'anta' (formal: 'endu') quotes anything: '[Quote] anta hēḷdru' = They said '[Quote]'. Also learn 'Sakkath!' (Awesome!) and 'Sari ಬಿಡಿ' (Leave it/Never mind).",
    "phrases": [
      {
        "id": "d26p1",
        "kn": "ಅವರು ಬರ್ತೀನಿ ಅಂತ ಹೇಳಿದ್ರು",
        "rom": "A-va-ru bar-tī-ni an-ta hē-ḷi-dru",
        "en": "They said 'I will come'",
        "formal": "ಬರುತ್ತೇನೆ ಎಂದು ಹೇಳಿದರು",
        "tip": "Kannada keeps direct speech inside the quote!"
      },
      {
        "id": "d26p2",
        "kn": "ಸಕ್ಕತ್ತಾಗಿದೆ!",
        "rom": "Sak-kat-tā-gi-de!",
        "en": "It's awesome / killer!",
        "formal": "ಅದ್ಭುತವಾಗಿದೆ",
        "tip": "Iconic Bengaluru slang—use for great food, movies, or music!"
      },
      {
        "id": "d26p3",
        "kn": "ಹೋಗ್ಲಿ ಬಿಡಿ / ಪರವಾಗಿಲ್ಲ ಬಿಡಿ",
        "rom": "Hōg-li bi-ḍi / Pa-ra-vā-gil-la bi-ḍi",
        "en": "Let it go / Never mind, leave it",
        "formal": "ಬಿಟ್ಟುಬಿಡಿ",
        "tip": "Biḍi = leave it. Instant chill Bengaluru vibe."
      },
      {
        "id": "d26p4",
        "kn": "ಅಷ್ಟೇನಾ? ಇನ್ನೇನು?",
        "rom": "Aṣ-ṭē-nā? In-nē-nu?",
        "en": "Is that all? What else?",
        "formal": "ಅಷ್ಟೇನೇ?",
        "tip": "In-nēnu samāchāra? = What else is the news?"
      },
      {
        "id": "d26p5",
        "kn": "ಅಯ್ಯೋ! ಹೌದಾ?",
        "rom": "Ay-yō! Hau-dā?",
        "en": "Oh no! Really?",
        "formal": "ಅಯ್ಯೋ!",
        "tip": "Ayyō expresses empathy, surprise, or mild dismay."
      },
      {
        "id": "d26p6",
        "kn": "ಆರಾಮಾಗಿ ಇರಿ / ಟೆನ್ಷನ್ ತಗೋಬೇಡಿ",
        "rom": "Ā-rā-mā-gi i-ri / Tension ta-gō-bē-ḍi",
        "en": "Stay relaxed / Don't take tension",
        "formal": "ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ",
        "tip": "Ārāma? = All good/relaxed?"
      }
    ],
    "dialogue": [
      {
        "speaker": "Friend",
        "kn": "ಮಚಾ, ಆ ಹೊಸ ದೋಸೆ ಪ್ಲೇಸ್ ಹೇಗಿತ್ತು?",
        "rom": "Machā, ā hosa dōse place hēgittu?",
        "en": "Buddy, how was that new dosa place?"
      },
      {
        "speaker": "You",
        "kn": "ಸಕ್ಕತ್ತಾಗಿದೆ! ಆದ್ರೆ ವೇಟಿಂಗ್ ಸ್ವಲ್ಪ ಜಾಸ್ತಿ ಇತ್ತು.",
        "rom": "Sakkattāgide! Ādre waiting swalpa jāsti ittu.",
        "en": "It's awesome! Though the waiting was a bit long."
      },
      {
        "speaker": "Friend",
        "kn": "ಅಯ್ಯೋ! ರವಿ ಬರ್ತೀನಿ ಅಂತ ಹೇಳಿದ್ರು, ಬಂದ್ರಾ?",
        "rom": "Ayyō! Ravi bartīni anta hēḷidru, bandrā?",
        "en": "Oh! Ravi said he'd come, did he?"
      },
      {
        "speaker": "You",
        "kn": "ಇಲ್ಲ, ಟ್ರಾಫಿಕ್‌ನಲ್ಲಿ ಸಿಕ್ಕಾಕೊಂಡ್ರು. ಹೋಗ್ಲಿ ಬಿಡಿ, ನೆಕ್ಸ್ಟ್ ಟೈಮ್ ಹೋಗೋಣ.",
        "rom": "Illa, traffic-nalli sikkākoṇḍru. Hōgli biḍi, next time hōgōṇa.",
        "en": "No, he got stuck in traffic. Never mind, let's go next time."
      }
    ],
    "speakTarget": {
      "kn": "ಸಕ್ಕತ್ತಾಗಿದೆ! ಹೋಗ್ಲಿ ಬಿಡಿ, ನೆಕ್ಸ್ಟ್ ಟೈಮ್ ಹೋಗೋಣ",
      "rom": "Sakkattāgide! Hōgli biḍi, next time hōgōṇa",
      "en": "It's awesome! Never mind, let's go next time"
    },
    "reading": {
      "topic": "Ottakshara (Double Consonants) Basics",
      "items": [
        {
          "kn": "ಕನ್ನಡ",
          "rom": "Kan-na-ḍa",
          "en": "Notice the small 'ನ' tucked under 'ನ' -> 'ನ್ನ' (nna)!"
        },
        {
          "kn": "ಅಣ್ಣ",
          "rom": "Aṇ-ṇa",
          "en": "Small 'ಣ' under 'ಣ' -> 'ಣ್ಣ' (ṇṇa)"
        },
        {
          "kn": "ಅಮ್ಮ / ಅಪ್ಪ",
          "rom": "Am-ma / Ap-pa",
          "en": "Double 'mm' (ಮ್ಮ) and double 'pp' (ಪ್ಪ)"
        },
        {
          "kn": "ಪುಸ್ತಕ",
          "rom": "Pus-ta-ka",
          "en": "Small 'ತ' under 'ಸ' -> 'ಸ್ತ' (sta)"
        }
      ]
    },
    "quiz": [
      {
        "q": "What does 'Sakkattāgide!' mean?",
        "options": [
          "It's too spicy",
          "It's awesome!",
          "It's closed",
          "I'm tired"
        ],
        "ans": 1
      },
      {
        "q": "What is the role of 'anta' in 'Bartīni anta hēḷidru'?",
        "options": [
          "It means 'yesterday'",
          "It quotes speech ('that / saying...')",
          "It negates the verb",
          "It means 'where'"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Hōgli biḍi' mean?",
        "options": [
          "Go fast",
          "Let it go / Never mind",
          "Stop here",
          "Come inside"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 27,
    "week": 4,
    "phase": "Real-World Fluency (A2+)",
    "cefr": "A2.2",
    "title": "Travel, Buses & Karnataka Weekend Trips",
    "goal": "Navigate BMTC buses, Namma Metro, KSRTC bookings, and Mysuru/Coorg weekend trips.",
    "identityBadge": "Karnataka Traveler",
    "grammarTip": "Ask 'Ī bus [Place]-ge hōguttā?' (Does this bus go to [Place]?)—'-uttā?' is the neuter Yes/No question ending for buses, trains, and flights!",
    "phrases": [
      {
        "id": "d27p1",
        "kn": "ಈ ಬಸ್ ಮೆಜೆಸ್ಟಿಕ್‌ಗೆ ಹೋಗುತ್ತಾ?",
        "rom": "Ī bus Majestic-ge hō-gut-tā?",
        "en": "Does this bus go to Majestic?",
        "formal": "ಈ ಬಸ್ ಮೆಜೆಸ್ಟಿಕ್‌ಗೆ ಹೋಗುತ್ತದೆಯೇ?",
        "tip": "Swap 'Majestic' with any stop name."
      },
      {
        "id": "d27p2",
        "kn": "ಎರಡು ಟಿಕೆಟ್ ಕೊಡಿ, ಇಂದಿರಾನಗರ",
        "rom": "E-ra-ḍu ticket ko-ḍi, In-di-rā-na-ga-ra",
        "en": "Give two tickets to Indiranagar",
        "formal": "ಎರಡು ಟಿಕೆಟ್ ಕೊಡಿ",
        "tip": "Clean and fast for bus conductors."
      },
      {
        "id": "d27p3",
        "kn": "ನನ್ನ ಸ್ಟಾಪ್ ಬಂದಾಗ ಸ್ವಲ್ಪ ಹೇಳ್ತೀರಾ?",
        "rom": "Nan-na stop ban-dā-ga swal-pa hēḷ-tī-rā?",
        "en": "Will you please tell me when my stop comes?",
        "formal": "ಬಂದಾಗ ತಿಳಿಸುತ್ತೀರಾ?",
        "tip": "'-āga' on past stem = 'when'! Bandāga = when it comes."
      },
      {
        "id": "d27p4",
        "kn": "ಇಲ್ಲಿ ಇಳೀಬೇಕು, ಸ್ವಲ್ಪ ದಾರಿ ಬಿಡಿ",
        "rom": "Il-li i-ḷī-bē-ku, swal-pa dā-ri bi-ḍi",
        "en": "I need to get down here, please make way",
        "formal": "ಇಲ್ಲಿ ಇಳಿಯಬೇಕು",
        "tip": "Iḷi = get down; Hattu = board/climb; Dāri = way/path."
      },
      {
        "id": "d27p5",
        "kn": "ಎಷ್ಟು ಕಿಲೋಮೀಟರ್ ದೂರ ಇದೆ?",
        "rom": "Eṣ-ṭu kilometer dū-ra i-de?",
        "en": "How many kilometers far is it?",
        "formal": "ಎಷ್ಟು ದೂರ ಇದೆ?",
        "tip": "Dūra = far; Hattira = near."
      },
      {
        "id": "d27p6",
        "kn": "ಫೋಟೋ ತೆಗೀಬೋದಾ?",
        "rom": "Photo te-gī-bō-dā?",
        "en": "May I take a photo?",
        "formal": "ಫೋಟೋ ತೆಗೆಯಬಹುದೇ?",
        "tip": "Respectful at temples and heritage sites."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ಈ ಬಸ್ ಜಯನಗರಗೆ ಹೋಗುತ್ತಾ?",
        "rom": "Aṇṇā, ī bus Jayanagarage hōguttā?",
        "en": "Brother, does this bus go to Jayanagar?"
      },
      {
        "speaker": "Conductor",
        "kn": "ಹೌದು ಸರ್, ಹತ್ತಿ. ಎಷ್ಟು ಟಿಕೆಟ್?",
        "rom": "Haudu sir, hatti. Eṣṭu ticket?",
        "en": "Yes sir, get in. How many tickets?"
      },
      {
        "speaker": "You",
        "kn": "ಒಂದು ಟಿಕೆಟ್ ಕೊಡಿ. ಜಯನಗರ ನಾಲ್ಕನೇ ಬ್ಲಾಕ್ ಬಂದಾಗ ಸ್ವಲ್ಪ ಹೇಳ್ತೀರಾ?",
        "rom": "Ondu ticket koḍi. Jayanagara nālkanē block bandāga swalpa hēḷtīrā?",
        "en": "Give one ticket. Will you tell me when Jayanagar 4th Block comes?"
      },
      {
        "speaker": "Conductor",
        "kn": "ಆಯ್ತು ಸರ್, ಹೇಳ್ತೀನಿ.",
        "rom": "Āytu sir, hēḷtīni.",
        "en": "Done sir, I'll tell you."
      }
    ],
    "speakTarget": {
      "kn": "ಈ ಬಸ್ ಮೆಜೆಸ್ಟಿಕ್‌ಗೆ ಹೋಗುತ್ತಾ? ನನ್ನ ಸ್ಟಾಪ್ ಬಂದಾಗ ಹೇಳ್ತೀರಾ?",
      "rom": "Ī bus Majestic-ge hōguttā? Nanna stop bandāga hēḷtīrā?",
      "en": "Does this bus go to Majestic? Will you tell me when my stop comes?"
    },
    "reading": {
      "topic": "BMTC & Metro Direction Boards",
      "items": [
        {
          "kn": "ಮೆಜೆಸ್ಟಿಕ್",
          "rom": "Mejesṭik",
          "en": "Majestic (Kempegowda Bus Station)"
        },
        {
          "kn": "ವಿಮಾನ ನಿಲ್ದಾಣ",
          "rom": "Vimāna Nildāṇa",
          "en": "Airport"
        },
        {
          "kn": "ರೈಲ್ವೆ ನಿಲ್ದಾಣ",
          "rom": "Railve Nildāṇa",
          "en": "Railway Station"
        },
        {
          "kn": "ನಿರ್ಗಮನ ದ್ವಾರ",
          "rom": "Nirgamana Dwāra",
          "en": "Exit Gate"
        }
      ]
    },
    "quiz": [
      {
        "q": "What does 'Swalpa dāri biḍi' mean on a crowded bus?",
        "options": [
          "Stop the bus",
          "Please make way / give path",
          "Give me a ticket",
          "Turn left"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Bandāga' mean?",
        "options": [
          "If it comes",
          "When it comes",
          "Because it came",
          "It won't come"
        ],
        "ans": 1
      },
      {
        "q": "Which word means 'Get down / alight'?",
        "options": [
          "Hattu",
          "Iḷi",
          "Tirugi",
          "Nōḍi"
        ],
        "ans": 1
      }
    ]
  },
  {
    "day": 28,
    "week": 4,
    "phase": "Real-World Fluency (A2+)",
    "cefr": "A2.2",
    "title": "Handling Problems, Returns & Clarifications",
    "goal": "Politely resolve wrong orders, billing mistakes, or misunderstandings calmly in Kannada.",
    "identityBadge": "Calm Problem Solver",
    "grammarTip": "Stay calm and polite using 'Swalpa check māḍi' (Please check a bit) and 'Idu tappāgide' (This has gone wrong / is a mistake). Politeness gets things fixed 3x faster!",
    "phrases": [
      {
        "id": "d28p1",
        "kn": "ಸ್ವಲ್ಪ ಚೆಕ್ ಮಾಡಿ, ಬಿಲ್‌ನಲ್ಲಿ ತಪ್ಪಾಗಿದೆ",
        "rom": "Swal-pa check mā-ḍi, bill-nalli tap-pā-gi-de",
        "en": "Please check, there's a mistake in the bill",
        "formal": "ಬಿಲ್‌ನಲ್ಲಿ ತಪ್ಪು ಇದೆ",
        "tip": "Tappu = mistake/wrong; Sari = correct/right."
      },
      {
        "id": "d28p2",
        "kn": "ನಾನು ಆರ್ಡರ್ ಮಾಡಿದ್ದು ಇದಲ್ಲ",
        "rom": "Nā-nu order mā-ḍid-du i-dal-la",
        "en": "What I ordered is not this",
        "formal": "ನಾನು ಕೇಳಿದ್ದು ಇದಲ್ಲ",
        "tip": "Idu + alla = Idalla (not this)."
      },
      {
        "id": "d28p3",
        "kn": "ಇದನ್ನು ಎಕ್ಸ್‌ಚೇಂಜ್ ಮಾಡ್ಕೋಬೋದಾ?",
        "rom": "I-dan-nu exchange māḍ-kō-bō-dā?",
        "en": "Can I exchange this?",
        "formal": "ಬದಲಾಯಿಸಬಹುದೇ?",
        "tip": "Māḍkōbōdā = can I get it done for myself?"
      },
      {
        "id": "d28p4",
        "kn": "ಇನ್ನೂ ಬಂದಿಲ್ಲ, ಎಷ್ಟು ಲೇಟ್ ಆಗುತ್ತೆ?",
        "rom": "In-nū ban-dil-la, eṣ-ṭu late ā-gut-te?",
        "en": "It hasn't arrived yet, how much longer?",
        "formal": "ಇನ್ನೂ ಬಂದಿಲ್ಲ",
        "tip": "Innū = still / yet."
      },
      {
        "id": "d28p5",
        "kn": "ಕ್ಷಮಿಸಿ, ನನಗೆ ತಪ್ಪು ಅರ್ಥ ಆಯ್ತು",
        "rom": "Ksha-mi-si, na-na-ge tap-pu ar-tha āy-tu",
        "en": "Sorry, I misunderstood",
        "formal": "ತಪ್ಪಾಗಿ ಅರ್ಥಮಾಡಿಕೊಂಡೆ",
        "tip": "Graceful way to de-escalate any confusion."
      },
      {
        "id": "d28p6",
        "kn": "ಸರಿ ಆಯ್ತು, ಈಗ ಓಕೆ",
        "rom": "Sa-ri āy-tu, ī-ga okay",
        "en": "It's fixed/sorted now, all good",
        "formal": "ಸರಿಯಾಯಿತು",
        "tip": "Sari āytu = got resolved."
      }
    ],
    "dialogue": [
      {
        "speaker": "You",
        "kn": "ಅಣ್ಣಾ, ಸ್ವಲ್ಪ ನೋಡಿ. ನಾನು ಆರ್ಡರ್ ಮಾಡಿದ್ದು ಪ್ಲೇನ್ ದೋಸೆ, ಇದು ಮಸಾಲೆ ಇದೆ.",
        "rom": "Aṇṇā, swalpa nōḍi. Nānu order māḍiddu plain dōse, idu masāle ide.",
        "en": "Brother, please look. What I ordered was plain dosa, this is masala."
      },
      {
        "speaker": "Server",
        "kn": "ಕ್ಷಮಿಸಿ ಸರ್, ತಪ್ಪಾಗಿ ತಂದೆ. ಈಗಲೇ ಬದಲಾಯಿಸಿ ಕೊಡ್ತೀನಿ.",
        "rom": "Kshamisi sir, tappāgi tande. Īgalē badalāyisi koḍtīni.",
        "en": "Sorry sir, brought by mistake. I'll replace it right now."
      },
      {
        "speaker": "You",
        "kn": "ಪರವಾಗಿಲ್ಲ, ಥ್ಯಾಂಕ್ಸ್ ಅಣ್ಣಾ.",
        "rom": "Paravāgilla, thanks aṇṇā.",
        "en": "No problem, thanks brother."
      },
      {
        "speaker": "Server",
        "kn": "ಎರಡು ನಿಮಿಷ ಸರ್, ಬಿಸಿ ಬಿಸಿ ತರ್ತೀನಿ.",
        "rom": "Eraḍu nimiṣa sir, bisi bisi tartīni.",
        "en": "Two minutes sir, I'll bring it piping hot."
      }
    ],
    "speakTarget": {
      "kn": "ಸ್ವಲ್ಪ ಚೆಕ್ ಮಾಡಿ, ನಾನು ಆರ್ಡರ್ ಮಾಡಿದ್ದು ಇದಲ್ಲ",
      "rom": "Swalpa check māḍi, nānu order māḍiddu idalla",
      "en": "Please check, this isn't what I ordered"
    },
    "reading": {
      "topic": "Reading Real Street Signs",
      "items": [
        {
          "kn": "ನೋ ಪಾರ್ಕಿಂಗ್",
          "rom": "Nō Pārkiṅg",
          "en": "No Parking"
        },
        {
          "kn": "ನಿಧಾನವಾಗಿ ಚಲಿಸಿ",
          "rom": "Nidhānavāgi chalisi",
          "en": "Drive Slowly"
        },
        {
          "kn": "ಮುಂದೆ ಶಾಲೆ ಇದೆ",
          "rom": "Munde śāle ide",
          "en": "School Ahead"
        },
        {
          "kn": "ಧನ್ಯವಾದಗಳು",
          "rom": "Dhanyavādagaḷu",
          "en": "Thank You"
        }
      ]
    },
    "quiz": [
      {
        "q": "What does 'Innū bandilla' mean?",
        "options": [
          "It already came",
          "It hasn't arrived yet",
          "It will come tomorrow",
          "Don't bring it"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Tappu' mean?",
        "options": [
          "Correct",
          "Mistake / Wrong",
          "Expensive",
          "Late"
        ],
        "ans": 1
      },
      {
        "q": "How do you say 'It's fixed / sorted now'?",
        "options": [
          "Sari āytu",
          "Tappāytu",
          "Artha āglilla",
          "Bēḍa"
        ],
        "ans": 0
      }
    ]
  },
  {
    "day": 29,
    "week": 4,
    "phase": "Real-World Fluency (A2+)",
    "cefr": "A2.2",
    "title": "Fast-Speech Comprehension & Contractions",
    "goal": "Decode rapid natural Bengaluru speech where words merge together.",
    "identityBadge": "Fast-Ear Decoder",
    "grammarTip": "Native speakers merge trailing and leading vowels (Sandhi): 'Eṣṭu āytu' -> 'Eṣṭāytu', 'Ēnu āytu' -> 'Ēnāytu', 'Hōguttā iddīni' -> 'Hōgtiddīni', 'Māḍuttā iddāre' -> 'Māḍtiddāre'. Train your ear on these 6 merges!",
    "phrases": [
      {
        "id": "d29p1",
        "kn": "ಎಷ್ಟಾಯ್ತು? (ಎಷ್ಟು + ಆಯ್ತು)",
        "rom": "Eṣ-ṭāy-tu?",
        "en": "How much did it come to?",
        "formal": "ಎಷ್ಟು ಆಯಿತು?",
        "tip": "Fast merge of Eṣṭu + āytu."
      },
      {
        "id": "d29p2",
        "kn": "ಹೋಗ್ತಿದ್ದೀನಿ (ಹೋಗ್ತಾ + ಇದ್ದೀನಿ)",
        "rom": "Hōg-tid-dī-ni",
        "en": "I'm going right now",
        "formal": "ಹೋಗುತ್ತಿದ್ದೇನೆ",
        "tip": "Super common rapid speech contraction!"
      },
      {
        "id": "d29p3",
        "kn": "ಮಾಡ್ಕೋತೀನಿ (ಮಾಡಿಕೊಳ್ಳುತ್ತೇನೆ)",
        "rom": "Māḍ-kō-tī-ni",
        "en": "I'll do it myself / manage it",
        "formal": "ಮಾಡಿಕೊಳ್ಳುತ್ತೇನೆ",
        "tip": "'-kō' adds reflexive 'for myself'."
      },
      {
        "id": "d29p4",
        "kn": "ಗೊತ್ತಾಗ್ಲಿಲ್ಲ (ಗೊತ್ತು + ಆಗ್ಲಿಲ್ಲ)",
        "rom": "Got-tāg-lil-la",
        "en": "I didn't realize / couldn't tell",
        "formal": "ತಿಳಿಯಲಿಲ್ಲ",
        "tip": "Different from 'Gottilla' (I don't know)."
      },
      {
        "id": "d29p5",
        "kn": "ಏನಾದ್ರೂ ಬೇಕಾ?",
        "rom": "Ē-nā-drū bē-kā?",
        "en": "Do you need anything?",
        "formal": "ಏನಾದರೂ ಬೇಕೇ?",
        "tip": "Ēnādrū = anything; Yārādrū = anyone; Ellādrū = anywhere."
      },
      {
        "id": "d29p6",
        "kn": "ಎಲ್ಲಾ ಚೆನ್ನಾಗಿದೆ",
        "rom": "El-lā chen-nā-gi-de",
        "en": "Everything is great",
        "formal": "ಎಲ್ಲವೂ ಚೆನ್ನಾಗಿದೆ",
        "tip": "Ellā = all/everything."
      }
    ],
    "dialogue": [
      {
        "speaker": "Neighbor",
        "kn": "ಏನ್ ಸರ್, ಆಫೀಸ್‌ಗೆ ಹೋಗ್ತಿದ್ದೀರಾ?",
        "rom": "Ēn sir, office-ge hōgtiddīrā?",
        "en": "Hey sir, heading to office?"
      },
      {
        "speaker": "You",
        "kn": "ಹೌದು, ಇವತ್ತು ಸ್ವಲ್ಪ ಬೇಗ ಹೋಗ್ತಿದ್ದೀನಿ.",
        "rom": "Haudu, ivattu swalpa bēga hōgtiddīni.",
        "en": "Yes, heading a bit early today."
      },
      {
        "speaker": "Neighbor",
        "kn": "ಮಾರ್ಕೆಟ್‌ನಿಂದ ಏನಾದ್ರೂ ಬೇಕಾ?",
        "rom": "Market-ninda ēnādrū bēkā?",
        "en": "Do you need anything from the market?"
      },
      {
        "speaker": "You",
        "kn": "ಬೇಡ ಸರ್, ನಾನು ಸಂಜೆ ತಗೊಂಡು ಬರ್ತೀನಿ. ತುಂಬಾ ಥ್ಯಾಂಕ್ಸ್!",
        "rom": "Bēḍa sir, nānu sanje tagoṇḍu bartīni. Tumbā thanks!",
        "en": "No sir, I'll pick it up in the evening. Thanks a lot!"
      }
    ],
    "speakTarget": {
      "kn": "ಏನಾದ್ರೂ ಬೇಕಾ? ಎಲ್ಲಾ ಚೆನ್ನಾಗಿದೆ, ನಾನು ಮಾಡ್ಕೋತೀನಿ",
      "rom": "Ēnādrū bēkā? Ellā chennāgide, nānu māḍkōtīni",
      "en": "Do you need anything? Everything is good, I'll handle it"
    },
    "reading": {
      "topic": "Reading Full Short Sentences",
      "items": [
        {
          "kn": "ನಮಸ್ಕಾರ ಬೆಂಗಳೂರು",
          "rom": "Namaskāra Beṅgaḷūru",
          "en": "Hello Bengaluru"
        },
        {
          "kn": "ನಾನು ಕನ್ನಡ ಕಲಿತಾ ಇದ್ದೀನಿ",
          "rom": "Nānu Kannaḍa kalitā iddīni",
          "en": "I am learning Kannada"
        },
        {
          "kn": "ಇಲ್ಲಿ ನಿಲ್ಲಿಸಿ",
          "rom": "Illi nillisi",
          "en": "Stop here"
        },
        {
          "kn": "ಎಲ್ಲಾ ಚೆನ್ನಾಗಿದೆ",
          "rom": "Ellā chennāgide",
          "en": "Everything is good"
        }
      ]
    },
    "quiz": [
      {
        "q": "What does 'Ēnādrū' mean?",
        "options": [
          "Everything",
          "Anything",
          "Nothing",
          "Everyone"
        ],
        "ans": 1
      },
      {
        "q": "What does 'Māḍkōtīni' imply?",
        "options": [
          "I'll do it for myself / handle it",
          "You did it",
          "Don't do it",
          "They won't do it"
        ],
        "ans": 0
      },
      {
        "q": "What two words contract into 'Gottāglilla'?",
        "options": [
          "Gottu + āglilla (didn't realize)",
          "Gottu + illa",
          "Gō + illa",
          "Gottu + alla"
        ],
        "ans": 0
      }
    ]
  },
  {
    "day": 30,
    "week": 4,
    "phase": "Graduation & Days 31–60 Bridge",
    "cefr": "A2+",
    "title": "30-Day Graduation: Unscripted 5-Min Bengaluru Challenge",
    "goal": "Hold a full multi-topic conversation (intro, travel, food, plans, opinions) and launch your Days 31–60 immersion habit.",
    "identityBadge": "Bengaluru Conversationalist",
    "grammarTip": "You now own the entire functional engine of spoken Kannada! For Days 31–60: switch 1 daily interaction (auto, darshini, security, or colleague) to 100% Kannada + 5 min/day SRS review.",
    "phrases": [
      {
        "id": "d30p1",
        "kn": "ನನಗೆ ಈಗ ಕನ್ನಡ ಮಾತಾಡೋಕೆ ಧೈರ್ಯ ಬಂದಿದೆ",
        "rom": "Na-na-ge ī-ga Kan-na-ḍa mā-tā-ḍō-ke dhai-rya ban-di-de",
        "en": "Now I have the confidence to speak Kannada",
        "formal": "ಮಾತನಾಡಲು ಧೈರ್ಯ ಬಂದಿದೆ",
        "tip": "Dhairya = courage/confidence!"
      },
      {
        "id": "d30p2",
        "kn": "ನಾನು ತಪ್ಪು ಮಾತಾಡಿದ್ರೆ, ದಯವಿಟ್ಟು ತಿದ್ದಿ ಹೇಳಿ",
        "rom": "Nā-nu tap-pu mā-tā-ḍi-dre, da-ya-viṭ-ṭu tid-di hē-ḷi",
        "en": "If I speak wrongly, please correct me",
        "formal": "ತಪ್ಪಾದರೆ ತಿದ್ದಿ ಹೇಳಿ",
        "tip": "Turns every native speaker into your free personal tutor!"
      },
      {
        "id": "d30p3",
        "kn": "ದಿನಾ ಸ್ವಲ್ಪ ಕನ್ನಡ ಮಾತಾಡ್ತಾ ಇದ್ರೆ ಬೇಗ ಬರುತ್ತೆ",
        "rom": "Di-nā swal-pa Kan-na-ḍa mā-tāḍ-tā i-dre bē-ga ba-rut-te",
        "en": "If you keep speaking a little Kannada daily, it comes fast",
        "formal": "ಪ್ರತಿದಿನ ಮಾತನಾಡಿದರೆ ಬೇಗ ಬರುತ್ತದೆ",
        "tip": "Your Days 31-60 fluency motto!"
      },
      {
        "id": "d30p4",
        "kn": "ನಮ್ಮ ಬೆಂಗಳೂರು ತುಂಬಾ ಸುಂದರವಾಗಿದೆ",
        "rom": "Nam-ma Beṅ-ga-ḷū-ru tum-bā sun-da-ra-vā-gi-de",
        "en": "Our Bengaluru is very beautiful",
        "formal": "ಸುಂದರವಾಗಿದೆ",
        "tip": "Sundara = beautiful."
      },
      {
        "id": "d30p5",
        "kn": "ನಿಮ್ಮ ಸಹಾಯಕ್ಕೆ ತುಂಬಾ ಧನ್ಯವಾದಗಳು",
        "rom": "Nim-ma sa-hā-yak-ke tum-bā dhan-ya-vā-da-ga-ḷu",
        "en": "Thank you very much for your help",
        "formal": "ಧನ್ಯವಾದಗಳು",
        "tip": "Polite, heartfelt gratitude."
      },
      {
        "id": "d30p6",
        "kn": "ಕನ್ನಡ ಕಲಿಯೋದು ತುಂಬಾ ಖುಷಿ ಕೊಡುತ್ತೆ!",
        "rom": "Kan-na-ḍa ka-li-yō-du tum-bā khu-ṣi ko-ḍut-te!",
        "en": "Learning Kannada brings a lot of joy!",
        "formal": "ಕನ್ನಡ ಕಲಿಯುವುದು ಸಂತೋಷ ನೀಡುತ್ತದೆ",
        "tip": "Congratulations on completing Day 30!"
      }
    ],
    "dialogue": [
      {
        "speaker": "Local Friend",
        "kn": "ವಾಹ್! ಮೂವತ್ತು ದಿನದಲ್ಲಿ ಇಷ್ಟು ಚೆನ್ನಾಗಿ ಕನ್ನಡ ಮಾತಾಡ್ತಾ ಇದ್ದೀರಾ!",
        "rom": "Vāh! Mūvattu dinadalli iṣṭu chennāgi Kannaḍa mātāḍtā iddīrā!",
        "en": "Wow! You're speaking Kannada this well in just 30 days!"
      },
      {
        "speaker": "You",
        "kn": "ತುಂಬಾ ಥ್ಯಾಂಕ್ಸ್! ದಿನಾ ಹತ್ತು ನಿಮಿಷ ಪ್ರಾಕ್ಟೀಸ್ ಮಾಡ್ದೆ.",
        "rom": "Tumbā thanks! Dinā hattu nimiṣa practice māḍde.",
        "en": "Thanks a lot! I practiced ten minutes every day."
      },
      {
        "speaker": "You",
        "kn": "ನಾನು ತಪ್ಪು ಮಾತಾಡಿದ್ರೆ, ದಯವಿಟ್ಟು ತಿದ್ದಿ ಹೇಳಿ.",
        "rom": "Nānu tappu mātāḍidre, dayaviṭṭu tiddi hēḷi.",
        "en": "If I say anything wrong, please correct me."
      },
      {
        "speaker": "Local Friend",
        "kn": "ಖಂಡಿತ! ಬನ್ನಿ, ಸೆಲೆಬ್ರೇಟ್ ಮಾಡೋಕೆ ಫಿಲ್ಟರ್ ಕಾಫಿ ಕುಡಿಯೋಣ!",
        "rom": "Khaṇḍita! Banni, celebrate māḍōke filṭar kāfi kuḍiyōṇa!",
        "en": "Definitely! Come, let's drink filter coffee to celebrate!"
      }
    ],
    "speakTarget": {
      "kn": "ನನಗೆ ಈಗ ಕನ್ನಡ ಮಾತಾಡೋಕೆ ಧೈರ್ಯ ಬಂದಿದೆ, ತಪ್ಪು ಮಾತಾಡಿದ್ರೆ ತಿದ್ದಿ ಹೇಳಿ",
      "rom": "Nanage īga Kannaḍa mātāḍōke dhairya bandide, tappu mātāḍidre tiddi hēḷi",
      "en": "Now I have confidence to speak Kannada, please correct me if I make a mistake"
    },
    "reading": {
      "topic": "Graduation Signage & Cultural Phrases",
      "items": [
        {
          "kn": "ಸಿರಿಗನ್ನಡಂ ಗೆಲ್ಗೆ",
          "rom": "Sirigannaḍaṁ gelge",
          "en": "May rich Kannada triumph!"
        },
        {
          "kn": "ನಮ್ಮ ಮೆಟ್ರೋ",
          "rom": "Namma Meṭrō",
          "en": "Our Metro"
        },
        {
          "kn": "ಶುಭ ದಿನ",
          "rom": "Śubha dina",
          "en": "Have a good day"
        },
        {
          "kn": "ಮತ್ತೆ ಸಿಗೋಣ",
          "rom": "Matte sigōṇa",
          "en": "See you again"
        }
      ]
    },
    "quiz": [
      {
        "q": "How do you politely ask a native speaker to correct your mistakes?",
        "options": [
          "Tappu mātāḍidre tiddi hēḷi",
          "Nīvu tappu māḍidri",
          "Nanage gottilla",
          "Hōgli biḍi"
        ],
        "ans": 0
      },
      {
        "q": "What does 'Dhairya bandide' mean?",
        "options": [
          "I'm tired",
          "Confidence has come",
          "It's raining",
          "I forgot"
        ],
        "ans": 1
      },
      {
        "q": "How do you say 'I practiced 10 minutes daily'?",
        "options": [
          "Dinā hattu nimiṣa practice māḍde",
          "Nāḷe practice māḍtīni",
          "Practice māḍlilla",
          "Practice bēḍa"
        ],
        "ans": 0
      }
    ]
  }
];
