export const MCQ_CATEGORIES = [
  'BPSC',
  'GK GS',
  'PW Notes',
  'ALGORITHAMS STET',
  'IT 402',
  'IGNOU',
  'Python',
  'Semesters',
] as const;

export type MCQCategory = (typeof MCQ_CATEGORIES)[number];

export const CATEGORY_META: Record<
  MCQCategory,
  { label: string; subtitle: string; color: string; bg: string; border: string; badge: string }
> = {
  BPSC: {
    label: 'BPSC',
    subtitle: 'Primary exam notes & TRE PGT CS syllabus',
    color: 'text-indigo-700',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    badge: 'bg-indigo-600',
  },
  'GK GS': {
    label: 'GK GS',
    subtitle: 'Geography, History, Polity, Science, Maths, Reasoning & GK',
    color: 'text-orange-700',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    badge: 'bg-orange-600',
  },
  'PW Notes': {
    label: 'PW Notes',
    subtitle: 'Physics Wallah & coaching lecture notes',
    color: 'text-violet-700',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    badge: 'bg-violet-600',
  },
  'ALGORITHAMS STET': {
    label: 'ALGORITHAMS STET',
    subtitle: 'Algorithms, DSA & STET exam prep',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    badge: 'bg-amber-600',
  },
  'IT 402': {
    label: 'IT 402',
    subtitle: 'IT fundamentals, spreadsheets & DBMS',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    badge: 'bg-emerald-600',
  },
  IGNOU: {
    label: 'IGNOU',
    subtitle: 'IGNOU CS degree reference notes',
    color: 'text-sky-700',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    badge: 'bg-sky-600',
  },
  Python: {
    label: 'Python',
    subtitle: 'Learning Python (Mark Lutz) & e-Books',
    color: 'text-teal-700',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    badge: 'bg-teal-600',
  },
  Semesters: {
    label: 'Semesters',
    subtitle: 'First Semester – Fifth Semester CS notes',
    color: 'text-rose-700',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    badge: 'bg-rose-600',
  },
};

export interface MCQQuestion {
  id: string;
  category: MCQCategory;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export type QuizMode = 'study' | 'exam';

export type QuizSource = 'all' | 'category' | 'mistakes' | 'bookmarks';

export interface QuizConfig {
  mode: QuizMode;
  source: QuizSource;
  category?: MCQCategory;
  topic?: string;
  questionCount: number;
  durationMinutes: number;
  shuffle: boolean;
}

export interface AnswerRecord {
  questionId: string;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
}

export interface QuizAttempt {
  id: string;
  timestamp: string;
  mode: QuizMode;
  label: string;
  category?: MCQCategory;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  accuracy: number;
  durationSeconds: number;
  answers: AnswerRecord[];
}

export interface AppSettings {
  geminiApiKey: string;
  geminiModel: string;
}

export interface ValidationResult {
  valid: boolean;
  questions: MCQQuestion[];
  errors: string[];
}

export type AppTab = 'dashboard' | 'notes' | 'import' | 'mistakes' | 'history' | 'settings';

export interface CSNoteTable {
  headers: string[];
  rows: string[][];
}

export interface CSNote {
  id: string;
  category: MCQCategory;
  subject: string;
  title: string;
  sourceBook: string;
  summary: string;
  keyPoints: string[];
  formulaOrCode?: string;
  table?: CSNoteTable;
  examTraps: string[];
  keywords: string[];
}
