import dailySyncedRaw from '../data/dailySyncedQuestions.json';
import { DRIVE_RESEARCHED_QUESTIONS } from '../data/driveResearchedQuestions';
import { GK_GS_QUESTIONS } from '../data/gkGsQuestions';
import { IGNOU_EBOOKS_QUESTIONS } from '../data/ignouEbooksQuestions';
import { SAMPLE_QUESTIONS } from '../data/sampleQuestions';
import type { AppSettings, MCQQuestion, QuizAttempt } from '../types/exam';

const DAILY_SYNCED_QUESTIONS = Array.isArray(dailySyncedRaw)
  ? (dailySyncedRaw as MCQQuestion[])
  : [];

const ALL_BUILTIN_QUESTIONS: MCQQuestion[] = [
  ...SAMPLE_QUESTIONS,
  ...DRIVE_RESEARCHED_QUESTIONS,
  ...GK_GS_QUESTIONS,
  ...IGNOU_EBOOKS_QUESTIONS,
  ...DAILY_SYNCED_QUESTIONS,
];

const KEYS = {
  questions: 'myexam_questions_v1',
  attempts: 'myexam_attempts_v1',
  bookmarks: 'myexam_bookmarks_v1',
  mistakes: 'myexam_mistakes_v1',
  settings: 'myexam_settings_v1',
};

export const DEFAULT_SETTINGS: AppSettings = {
  geminiApiKey: '',
  geminiModel: 'gemini-helium',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('MyExam localStorage write failed:', err);
  }
}

export function loadQuestions(): MCQQuestion[] {
  const stored = safeRead<MCQQuestion[] | null>(KEYS.questions, null);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    safeWrite(KEYS.questions, ALL_BUILTIN_QUESTIONS);
    return ALL_BUILTIN_QUESTIONS;
  }
  // Keep user-imported questions intact, while adding new built-in MCQs
  // and refreshing built-in GK GS questions so bilingual Hindi/English updates apply immediately.
  const builtinMap = new Map(ALL_BUILTIN_QUESTIONS.map((q) => [q.id, q]));
  const updated = stored.map((q) =>
    q.id.startsWith('gkgs_') && builtinMap.has(q.id) ? builtinMap.get(q.id)! : q
  );
  const existingIds = new Set(updated.map((q) => q.id));
  const missingStarters = ALL_BUILTIN_QUESTIONS.filter((q) => !existingIds.has(q.id));
  const merged = missingStarters.length > 0 ? [...updated, ...missingStarters] : updated;
  safeWrite(KEYS.questions, merged);
  return merged;
}

export function saveQuestions(questions: MCQQuestion[]): void {
  safeWrite(KEYS.questions, questions);
}

export function loadAttempts(): QuizAttempt[] {
  return safeRead<QuizAttempt[]>(KEYS.attempts, []);
}

export function saveAttempts(attempts: QuizAttempt[]): void {
  safeWrite(KEYS.attempts, attempts);
}

export function loadBookmarks(): string[] {
  return safeRead<string[]>(KEYS.bookmarks, []);
}

export function saveBookmarks(ids: string[]): void {
  safeWrite(KEYS.bookmarks, ids);
}

export function loadMistakes(): string[] {
  return safeRead<string[]>(KEYS.mistakes, []);
}

export function saveMistakes(ids: string[]): void {
  safeWrite(KEYS.mistakes, ids);
}

export function loadSettings(): AppSettings {
  const stored = safeRead<Partial<AppSettings>>(KEYS.settings, {});
  return {
    geminiApiKey: typeof stored.geminiApiKey === 'string' ? stored.geminiApiKey : '',
    geminiModel:
      typeof stored.geminiModel === 'string' && stored.geminiModel.trim()
        ? stored.geminiModel.trim()
        : DEFAULT_SETTINGS.geminiModel,
  };
}

export function saveSettings(settings: AppSettings): void {
  safeWrite(KEYS.settings, settings);
}

export function resetAllData(): void {
  Object.values(KEYS).forEach((key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  });
}

export function exportQuestionsAsJson(questions: MCQQuestion[], filename = 'myexam_question_bank.json'): void {
  const blob = new Blob([JSON.stringify(questions, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
