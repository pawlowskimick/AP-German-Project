export const STUDENT = {
  name: "Max Müller",
  email: "max@example.com",
  avatar: "MM",
  xp: 8420,
  streak: 23,
  level: 7,
  title: "Scholar",
  apScore: 4.2,
  wordsLearned: 847,
  studyMinutesToday: 42,
  studyMinutesWeek: 280,
  correctRate: 78,
  essaysWritten: 12,
  practiceTests: 8,
};

export const WEEKLY_ACTIVITY = [
  { day: "Mon", minutes: 35, words: 24, xp: 180 },
  { day: "Tue", minutes: 52, words: 38, xp: 260 },
  { day: "Wed", minutes: 28, words: 16, xp: 140 },
  { day: "Thu", minutes: 65, words: 52, xp: 325 },
  { day: "Fri", minutes: 40, words: 30, xp: 200 },
  { day: "Sat", minutes: 80, words: 64, xp: 400 },
  { day: "Sun", minutes: 42, words: 34, xp: 210 },
];

export const SKILL_BREAKDOWN = [
  { skill: "Reading", value: 82, fullMark: 100 },
  { skill: "Writing", value: 74, fullMark: 100 },
  { skill: "Speaking", value: 61, fullMark: 100 },
  { skill: "Grammar", value: 88, fullMark: 100 },
  { skill: "Vocabulary", value: 79, fullMark: 100 },
  { skill: "Culture", value: 70, fullMark: 100 },
];

export const MONTHLY_PROGRESS = [
  { month: "Sep", apScore: 2.8, xp: 420 },
  { month: "Oct", apScore: 3.1, xp: 680 },
  { month: "Nov", apScore: 3.3, xp: 920 },
  { month: "Dec", apScore: 3.5, xp: 1100 },
  { month: "Jan", apScore: 3.6, xp: 1350 },
  { month: "Feb", apScore: 3.8, xp: 1580 },
  { month: "Mar", apScore: 3.9, xp: 1820 },
  { month: "Apr", apScore: 4.0, xp: 2100 },
  { month: "May", apScore: 4.2, xp: 2420 },
];

export const HEATMAP_DATA = Array.from({ length: 53 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => {
    const rand = Math.random();
    return {
      week,
      day,
      value: rand < 0.25 ? 0 : rand < 0.5 ? 1 : rand < 0.75 ? 2 : rand < 0.9 ? 3 : 4,
    };
  })
).flat();

export const ACHIEVEMENTS = [
  { id: 1, icon: "🔥", title: "On Fire", desc: "7-day streak", earned: true, rarity: "Common" },
  { id: 2, icon: "📚", title: "Bookworm", desc: "Learn 500 words", earned: true, rarity: "Uncommon" },
  { id: 3, icon: "✍️", title: "Essay Master", desc: "Write 10 essays", earned: true, rarity: "Rare" },
  { id: 4, icon: "🎯", title: "Sharp Shooter", desc: "90% accuracy in practice", earned: true, rarity: "Uncommon" },
  { id: 5, icon: "🏆", title: "Top Student", desc: "Reach leaderboard top 10", earned: false, rarity: "Epic" },
  { id: 6, icon: "🌟", title: "Star Scholar", desc: "Predicted AP score 5", earned: false, rarity: "Legendary" },
  { id: 7, icon: "⚡", title: "Speed Demon", desc: "Complete 50 flashcards in 5 min", earned: true, rarity: "Common" },
  { id: 8, icon: "🎙️", title: "Speechmaker", desc: "Complete 10 speaking sessions", earned: false, rarity: "Rare" },
];

export const VOCAB_CATEGORIES = [
  { name: "AP Themes", count: 284, learned: 210, color: "#8b5cf6" },
  { name: "Grammar", count: 156, learned: 130, color: "#06b6d4" },
  { name: "Idioms", count: 98, learned: 65, color: "#10b981" },
  { name: "Cultural", count: 124, learned: 90, color: "#f59e0b" },
  { name: "Hard Words", count: 82, learned: 40, color: "#ef4444" },
  { name: "Daily Use", count: 198, learned: 180, color: "#ec4899" },
];

export const WORD_OF_DAY = {
  word: "die Nachhaltigkeit",
  translation: "sustainability",
  type: "noun",
  example: "Die Nachhaltigkeit ist ein wichtiges Thema in der modernen Gesellschaft.",
  exampleTranslation: "Sustainability is an important topic in modern society.",
  difficulty: "Advanced",
  apTheme: "Environmental & Scientific Challenges",
};

export const FLASHCARDS = [
  { id: 1, front: "die Umwelt", back: "the environment", category: "AP Themes", difficulty: "Easy" },
  { id: 2, front: "der Klimawandel", back: "climate change", category: "AP Themes", difficulty: "Easy" },
  { id: 3, front: "die Bevölkerung", back: "the population", category: "AP Themes", difficulty: "Medium" },
  { id: 4, front: "die Globalisierung", back: "globalization", category: "AP Themes", difficulty: "Medium" },
  { id: 5, front: "das Gesundheitswesen", back: "the healthcare system", category: "AP Themes", difficulty: "Hard" },
  { id: 6, front: "trotzdem", back: "nevertheless / despite that", category: "Idioms", difficulty: "Medium" },
  { id: 7, front: "einerseits...andererseits", back: "on the one hand...on the other hand", category: "Idioms", difficulty: "Medium" },
  { id: 8, front: "Konjunktiv II: ich wäre", back: "I would be (subjunctive II)", category: "Grammar", difficulty: "Hard" },
  { id: 9, front: "das Abitur", back: "German high school diploma / A-levels equivalent", category: "Cultural", difficulty: "Easy" },
  { id: 10, front: "die Meinungsfreiheit", back: "freedom of speech", category: "AP Themes", difficulty: "Medium" },
  { id: 11, front: "nachhaltig", back: "sustainable", category: "AP Themes", difficulty: "Easy" },
  { id: 12, front: "der Wohlstand", back: "prosperity / wealth", category: "AP Themes", difficulty: "Medium" },
  { id: 13, front: "die Arbeitslosigkeit", back: "unemployment", category: "AP Themes", difficulty: "Medium" },
  { id: 14, front: "sich engagieren für", back: "to engage in / to be committed to", category: "Grammar", difficulty: "Medium" },
  { id: 15, front: "die Weltanschauung", back: "worldview / philosophy of life", category: "Hard Words", difficulty: "Hard" },
];

export const PRACTICE_QUESTIONS = [
  {
    id: 1,
    type: "multiple-choice",
    question: "Which of the following best describes the Konjunktiv II usage?",
    options: [
      "Expressing facts and certainties",
      "Expressing hypothetical or unreal situations",
      "Describing past completed actions",
      "Asking direct questions",
    ],
    correct: 1,
    explanation: "Konjunktiv II is used for hypothetical or unreal situations, wishes, and polite requests.",
    skill: "Grammar",
  },
  {
    id: 2,
    type: "multiple-choice",
    question: "What is 'das Gesundheitswesen' in English?",
    options: ["The environment", "The healthcare system", "The educational system", "The government"],
    correct: 1,
    explanation: "'Das Gesundheitswesen' literally means 'the health being/system' — the healthcare system.",
    skill: "Vocabulary",
  },
  {
    id: 3,
    type: "multiple-choice",
    question: "In German, what comes after a subordinating conjunction like 'weil'?",
    options: [
      "The verb comes second as usual",
      "The verb is sent to the end of the clause",
      "The subject is dropped",
      "An infinitive is always used",
    ],
    correct: 1,
    explanation: "Subordinating conjunctions (weil, dass, obwohl, etc.) send the conjugated verb to the end of the clause.",
    skill: "Grammar",
  },
  {
    id: 4,
    type: "multiple-choice",
    question: "Which AP German theme deals with topics like immigration and national identity?",
    options: [
      "Environmental & Scientific Challenges",
      "Families & Communities",
      "Global Challenges",
      "Personal & Public Identities",
    ],
    correct: 3,
    explanation: "Personal & Public Identities covers topics like national identity, cultural heritage, immigration, and self-image.",
    skill: "AP Themes",
  },
  {
    id: 5,
    type: "multiple-choice",
    question: "Which sentence correctly uses the genitive case?",
    options: [
      "Das Auto des Mannes ist rot.",
      "Das Auto dem Mann ist rot.",
      "Das Auto den Mann ist rot.",
      "Das Auto der Mann ist rot.",
    ],
    correct: 0,
    explanation: "'Des Mannes' is the genitive form of 'der Mann' (masculine). The genitive shows possession.",
    skill: "Grammar",
  },
  {
    id: 6,
    type: "multiple-choice",
    question: "What does 'einerseits...andererseits' mean?",
    options: [
      "First...then",
      "However...but",
      "On the one hand...on the other hand",
      "Although...nevertheless",
    ],
    correct: 2,
    explanation: "This connective phrase is very common in argumentative essays to present balanced viewpoints.",
    skill: "Vocabulary",
  },
  {
    id: 7,
    type: "multiple-choice",
    question: "The 'Abitur' is best described as:",
    options: [
      "A German university entrance exam",
      "The German equivalent of high school graduation exams",
      "A standardized German language test for foreigners",
      "A vocational training certificate",
    ],
    correct: 1,
    explanation: "The Abitur (or Matura in Austria/Switzerland) is taken at the end of Gymnasium and qualifies students for university.",
    skill: "Culture",
  },
  {
    id: 8,
    type: "multiple-choice",
    question: "Which word order is correct for a relative clause?",
    options: [
      "Der Mann, der arbeitet hier, ist mein Vater.",
      "Der Mann, der hier arbeitet, ist mein Vater.",
      "Der Mann, der hier ist arbeitet, ist mein Vater.",
      "Der Mann, der ist hier arbeitet, ist mein Vater.",
    ],
    correct: 1,
    explanation: "In relative clauses, the verb moves to the end of the clause: 'der hier arbeitet'.",
    skill: "Grammar",
  },
  {
    id: 9,
    type: "multiple-choice",
    question: "Which preposition always takes the dative case?",
    options: ["durch", "gegen", "mit", "ohne"],
    correct: 2,
    explanation: "'Mit' always takes the dative. Remember: mit, nach, bei, seit, von, zu, aus, gegenüber — all dative.",
    skill: "Grammar",
  },
  {
    id: 10,
    type: "multiple-choice",
    question: "What is the passive voice of 'Man baut das Haus'?",
    options: [
      "Das Haus wird gebaut.",
      "Das Haus hat gebaut.",
      "Das Haus baut worden.",
      "Das Haus war bauen.",
    ],
    correct: 0,
    explanation: "The passive Präsens uses werden + past participle: 'Das Haus wird gebaut' = 'The house is being built.'",
    skill: "Grammar",
  },
];

export const ESSAY_RUBRIC = [
  { category: "Task Completion", maxScore: 5, desc: "Addresses all aspects of the prompt with relevant content", icon: "🎯" },
  { category: "Vocabulary", maxScore: 5, desc: "Uses varied, precise, and AP-level German vocabulary", icon: "📖" },
  { category: "Grammar", maxScore: 5, desc: "Correct use of verb tenses, cases, and sentence structure", icon: "✏️" },
  { category: "Organization", maxScore: 5, desc: "Clear introduction, body paragraphs, and conclusion with transitions", icon: "📋" },
  { category: "Comprehensibility", maxScore: 5, desc: "Writing is understandable to a native German speaker", icon: "💡" },
];

export const GRAMMAR_LESSONS = [
  {
    id: 1,
    title: "Konjunktiv II",
    subtitle: "Hypothetical & polite expressions",
    level: "Advanced",
    icon: "🔮",
    duration: "20 min",
    completed: true,
    explanation: "Konjunktiv II is used to express hypothetical situations, wishes, polite requests, and indirect speech. It is formed from the simple past (Präteritum) stem with umlaut where possible.",
    examples: [
      { german: "Wenn ich Zeit hätte, würde ich Deutsch lernen.", english: "If I had time, I would learn German." },
      { german: "Könnten Sie mir helfen?", english: "Could you help me?" },
      { german: "Ich wäre gern in Deutschland.", english: "I would love to be in Germany." },
    ],
    tips: [
      "Common Konjunktiv II forms: wäre, hätte, würde, könnte, müsste, sollte, dürfte",
      "Use würde + infinitive for most verbs (except sein, haben, modal verbs)",
      "Always used in contrary-to-fact 'wenn' clauses",
    ],
  },
  {
    id: 2,
    title: "The Four Cases",
    subtitle: "Nominative, Accusative, Dative, Genitive",
    level: "Intermediate",
    icon: "📐",
    duration: "25 min",
    completed: true,
    explanation: "German has four grammatical cases that determine the form of articles, adjectives, and pronouns. Each case has a specific grammatical function.",
    examples: [
      { german: "Der Mann gibt dem Kind das Buch seiner Frau.", english: "The man gives the child his wife's book." },
      { german: "Ich sehe den Hund.", english: "I see the dog. (accusative — direct object)" },
      { german: "Das Auto des Mannes ist neu.", english: "The man's car is new. (genitive — possession)" },
    ],
    tips: [
      "Nominative: subject of the sentence",
      "Accusative: direct object (answers 'what?' or 'whom?')",
      "Dative: indirect object (answers 'to/for whom?')",
      "Genitive: possession (answering 'whose?')",
    ],
  },
  {
    id: 3,
    title: "Subordinating Conjunctions",
    subtitle: "Verb-final word order",
    level: "Intermediate",
    icon: "🔗",
    duration: "15 min",
    completed: false,
    explanation: "Subordinating conjunctions introduce dependent clauses and send the conjugated verb to the very end. These are essential for complex, AP-level writing.",
    examples: [
      { german: "Ich lerne Deutsch, weil es interessant ist.", english: "I learn German because it is interesting." },
      { german: "Obwohl es regnet, gehen wir spazieren.", english: "Although it's raining, we're going for a walk." },
      { german: "Er sagte, dass er müde sei.", english: "He said that he was tired." },
    ],
    tips: [
      "Common subordinating conjunctions: weil, dass, obwohl, wenn, als, ob, damit, während",
      "The conjugated verb goes to the END of the subordinate clause",
      "If the subordinate clause begins the sentence, the main clause inverts: verb comes before subject",
    ],
  },
  {
    id: 4,
    title: "Passive Voice",
    subtitle: "werden + Partizip II",
    level: "Advanced",
    icon: "🔄",
    duration: "18 min",
    completed: false,
    explanation: "The passive voice shifts focus from the doer to the action or receiver. It is formed with 'werden' and the past participle (Partizip II).",
    examples: [
      { german: "Das Buch wird geschrieben.", english: "The book is being written. (Präsens passive)" },
      { german: "Das Haus wurde gebaut.", english: "The house was built. (Präteritum passive)" },
      { german: "Der Brief ist geschrieben worden.", english: "The letter has been written. (Perfekt passive)" },
    ],
    tips: [
      "Agent (by whom) is expressed with 'von + dative'",
      "Distinguish Vorgangspassiv (werden — process) from Zustandspassiv (sein — result)",
      "Passiv is common in formal/academic German writing",
    ],
  },
  {
    id: 5,
    title: "Relative Clauses",
    subtitle: "Relative pronouns and verb placement",
    level: "Intermediate",
    icon: "🔍",
    duration: "20 min",
    completed: false,
    explanation: "Relative clauses describe a noun and are introduced by relative pronouns that match the gender and case of the noun they refer to.",
    examples: [
      { german: "Das ist der Mann, der hier arbeitet.", english: "That is the man who works here." },
      { german: "Das Buch, das ich lese, ist interessant.", english: "The book that I am reading is interesting." },
      { german: "Die Frau, deren Auto rot ist, ist meine Lehrerin.", english: "The woman whose car is red is my teacher." },
    ],
    tips: [
      "Relative pronoun gender matches the noun it refers to",
      "Relative pronoun case is determined by its function in the relative clause",
      "Verb goes to the end of the relative clause",
    ],
  },
];

export const LEADERBOARD = [
  { rank: 1, name: "Sophie W.", avatar: "SW", xp: 12840, streak: 45, level: 9, change: 0 },
  { rank: 2, name: "Felix B.", avatar: "FB", xp: 11290, streak: 30, level: 8, change: 1 },
  { rank: 3, name: "Anna K.", avatar: "AK", xp: 10650, streak: 28, level: 8, change: -1 },
  { rank: 4, name: "Lukas M.", avatar: "LM", xp: 9870, streak: 22, level: 8, change: 2 },
  { rank: 5, name: "Emma S.", avatar: "ES", xp: 9340, streak: 19, level: 7, change: 0 },
  { rank: 6, name: "Jonas H.", avatar: "JH", xp: 8910, streak: 15, level: 7, change: -2 },
  { rank: 7, name: "Max M.", avatar: "MM", xp: 8420, streak: 23, level: 7, change: 1, isUser: true },
  { rank: 8, name: "Laura P.", avatar: "LP", xp: 7980, streak: 12, level: 7, change: -1 },
  { rank: 9, name: "Tim R.", avatar: "TR", xp: 7450, streak: 8, level: 6, change: 3 },
  { rank: 10, name: "Mia F.", avatar: "MF", xp: 7120, streak: 20, level: 6, change: 0 },
  { rank: 11, name: "Leon G.", avatar: "LG", xp: 6780, streak: 5, level: 6, change: -2 },
  { rank: 12, name: "Hanna T.", avatar: "HT", xp: 6340, streak: 14, level: 6, change: 1 },
  { rank: 13, name: "Noah Z.", avatar: "NZ", xp: 5920, streak: 3, level: 5, change: 0 },
  { rank: 14, name: "Lena V.", avatar: "LV", xp: 5450, streak: 9, level: 5, change: -1 },
  { rank: 15, name: "Paul D.", avatar: "PD", xp: 5010, streak: 6, level: 5, change: 2 },
];

export const TEACHER_STUDENTS = [
  { id: 1, name: "Sophie W.", avatar: "SW", xp: 12840, streak: 45, avgScore: 4.8, wordsLearned: 1240, status: "excellent", lastActive: "Today" },
  { id: 2, name: "Felix B.", avatar: "FB", xp: 11290, streak: 30, avgScore: 4.5, wordsLearned: 1080, status: "excellent", lastActive: "Today" },
  { id: 3, name: "Anna K.", avatar: "AK", xp: 10650, streak: 28, avgScore: 4.3, wordsLearned: 980, status: "excellent", lastActive: "Yesterday" },
  { id: 4, name: "Max M.", avatar: "MM", xp: 8420, streak: 23, avgScore: 4.2, wordsLearned: 847, status: "on-track", lastActive: "Today" },
  { id: 5, name: "Emma S.", avatar: "ES", xp: 9340, streak: 19, avgScore: 4.0, wordsLearned: 920, status: "on-track", lastActive: "Today" },
  { id: 6, name: "Tim R.", avatar: "TR", xp: 7450, streak: 8, avgScore: 3.6, wordsLearned: 720, status: "on-track", lastActive: "2 days ago" },
  { id: 7, name: "Mia F.", avatar: "MF", xp: 7120, streak: 20, avgScore: 3.4, wordsLearned: 680, status: "on-track", lastActive: "Today" },
  { id: 8, name: "Leon G.", avatar: "LG", xp: 4780, streak: 2, avgScore: 2.8, wordsLearned: 450, status: "at-risk", lastActive: "5 days ago" },
  { id: 9, name: "Hanna T.", avatar: "HT", xp: 3340, streak: 0, avgScore: 2.5, wordsLearned: 320, status: "at-risk", lastActive: "1 week ago" },
  { id: 10, name: "Paul D.", avatar: "PD", xp: 2010, streak: 1, avgScore: 2.2, wordsLearned: 190, status: "at-risk", lastActive: "3 days ago" },
];
