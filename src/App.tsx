import { useCallback, useEffect, useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { HistoryView } from './components/HistoryView';
import { ImportView } from './components/ImportView';
import { MistakesView } from './components/MistakesView';
import { Navbar } from './components/Navbar';
import { NotesView } from './components/NotesView';
import { QuizPlayer } from './components/QuizPlayer';
import { QuizSetupModal } from './components/QuizSetupModal';
import {
  loadAttempts,
  loadBookmarks,
  loadMistakes,
  loadQuestions,
  loadSettings,
  resetAllData,
  saveAttempts,
  saveBookmarks,
  saveMistakes,
  saveQuestions,
  saveSettings,
} from './services/storage';
import {
  addStudySeconds,
  loadDailyGoalMinutes,
  loadStudyLog,
  saveDailyGoalMinutes,
  type StudyLog,
} from './services/studyTracker';
import { SettingsView } from './components/SettingsView';
import type {
  AppSettings,
  AppTab,
  MCQCategory,
  MCQQuestion,
  QuizAttempt,
  QuizConfig,
  QuizMode,
  QuizSource,
} from './types/exam';

function shuffleArray<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface ActiveQuizSession {
  questions: MCQQuestion[];
  mode: QuizMode;
  label: string;
  category?: MCQCategory;
  durationMinutes: number;
}

interface SetupRequest {
  source: QuizSource;
  mode: QuizMode;
  category?: MCQCategory;
  topic?: string;
}

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [questions, setQuestions] = useState<MCQQuestion[]>(() => loadQuestions());
  const [attempts, setAttempts] = useState<QuizAttempt[]>(() => loadAttempts());
  const [bookmarkIds, setBookmarkIds] = useState<string[]>(() => loadBookmarks());
  const [mistakeIds, setMistakeIds] = useState<string[]>(() => loadMistakes());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [studyLog, setStudyLog] = useState<StudyLog>(() => loadStudyLog());
  const [dailyGoalMins, setDailyGoalMins] = useState<number>(() => loadDailyGoalMinutes());

  const [setupRequest, setSetupRequest] = useState<SetupRequest | null>(null);
  const [activeSession, setActiveSession] = useState<ActiveQuizSession | null>(null);

  // Sync changes to localStorage
  useEffect(() => saveQuestions(questions), [questions]);
  useEffect(() => saveAttempts(attempts), [attempts]);
  useEffect(() => saveBookmarks(bookmarkIds), [bookmarkIds]);
  useEffect(() => saveMistakes(mistakeIds), [mistakeIds]);
  useEffect(() => saveSettings(settings), [settings]);
  useEffect(() => saveDailyGoalMinutes(dailyGoalMins), [dailyGoalMins]);

  // Auto-track active study time while the app is open & visible (saves every 10s)
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setStudyLog(addStudySeconds(10));
      }
    }, 10000);
    return () => window.clearInterval(id);
  }, []);

  const handleToggleBookmark = useCallback((id: string) => {
    setBookmarkIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleAddQuestions = useCallback((incoming: MCQQuestion[], replace = false): number => {
    if (replace) {
      setQuestions(incoming);
      return incoming.length;
    }

    let addedCount = 0;
    setQuestions((prev) => {
      const existingIds = new Set(prev.map((q) => q.id));
      const existingPrompts = new Set(prev.map((q) => q.question.trim().toLowerCase()));
      const fresh: MCQQuestion[] = [];

      for (const q of incoming) {
        const promptKey = q.question.trim().toLowerCase();
        if (existingIds.has(q.id) || existingPrompts.has(promptKey)) {
          continue;
        }
        existingIds.add(q.id);
        existingPrompts.add(promptKey);
        fresh.push(q);
      }

      addedCount = fresh.length;
      return fresh.length > 0 ? [...fresh, ...prev] : prev;
    });

    return addedCount;
  }, []);

  const handleStartQuizFromConfig = useCallback(
    (config: QuizConfig) => {
      let pool: MCQQuestion[] = [];
      let label = 'All Categories Quiz';

      if (config.source === 'mistakes') {
        const set = new Set(mistakeIds);
        pool = questions.filter((q) => set.has(q.id));
        label = 'Mistakes Review';
      } else if (config.source === 'bookmarks') {
        const set = new Set(bookmarkIds);
        pool = questions.filter((q) => set.has(q.id));
        label = 'Bookmarked Revision';
      } else if (config.source === 'category' && config.category) {
        pool = questions.filter((q) => q.category === config.category);
        label = `${config.category}`;
      } else {
        pool = [...questions];
      }

      if (config.topic) {
        pool = pool.filter((q) => q.topic === config.topic);
        label = `${label} — ${config.topic}`;
      }

      if (config.shuffle) {
        pool = shuffleArray(pool);
      }

      const selected = pool.slice(0, config.questionCount);
      setSetupRequest(null);
      setActiveSession({
        questions: selected,
        mode: config.mode,
        label,
        category: config.category,
        durationMinutes: config.durationMinutes,
      });
    },
    [questions, mistakeIds, bookmarkIds]
  );

  const handleQuizComplete = useCallback((attempt: QuizAttempt) => {
    setAttempts((prev) => [attempt, ...prev]);

    setMistakeIds((prev) => {
      const next = new Set(prev);
      for (const ans of attempt.answers) {
        if (ans.selectedIndex === null) continue;
        if (ans.isCorrect) {
          next.delete(ans.questionId);
        } else {
          next.add(ans.questionId);
        }
      }
      return Array.from(next);
    });
  }, []);

  const handleResetAll = useCallback(() => {
    resetAllData();
    setQuestions(loadQuestions());
    setAttempts([]);
    setBookmarkIds([]);
    setMistakeIds([]);
    setSettings(loadSettings());
    setActiveSession(null);
    setActiveTab('dashboard');
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-8">
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveSession(null);
          setActiveTab(tab);
        }}
        mistakeCount={mistakeIds.length}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {activeSession ? (
          <QuizPlayer
            questions={activeSession.questions}
            mode={activeSession.mode}
            label={activeSession.label}
            category={activeSession.category}
            durationMinutes={activeSession.durationMinutes}
            bookmarkIds={bookmarkIds}
            onToggleBookmark={handleToggleBookmark}
            onComplete={handleQuizComplete}
            onExit={() => setActiveSession(null)}
          />
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <Dashboard
                questions={questions}
                attempts={attempts}
                mistakeIds={mistakeIds}
                bookmarkIds={bookmarkIds}
                studyLog={studyLog}
                dailyGoalMins={dailyGoalMins}
                onChangeDailyGoal={setDailyGoalMins}
                onQuickStart={(source, mode, category, topic) =>
                  setSetupRequest({ source, mode, category, topic })
                }
                onNavigate={setActiveTab}
              />
            )}

            {activeTab === 'notes' && (
              <NotesView
                onPracticeCategory={(category) =>
                  setSetupRequest({ source: 'category', mode: 'study', category })
                }
              />
            )}

            {activeTab === 'import' && (
              <ImportView
                questions={questions}
                settings={settings}
                onAddQuestions={handleAddQuestions}
                onOpenSettings={() => setActiveTab('settings')}
              />
            )}

            {activeTab === 'mistakes' && (
              <MistakesView
                questions={questions}
                mistakeIds={mistakeIds}
                bookmarkIds={bookmarkIds}
                onStartQuiz={(source, mode) => setSetupRequest({ source, mode })}
                onRemoveMistake={(id) =>
                  setMistakeIds((prev) => prev.filter((item) => item !== id))
                }
                onClearMistakes={() => setMistakeIds([])}
                onToggleBookmark={handleToggleBookmark}
              />
            )}

            {activeTab === 'history' && (
              <HistoryView
                attempts={attempts}
                onClearHistory={() => setAttempts([])}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                settings={settings}
                questions={questions}
                onSaveSettings={setSettings}
                onResetAll={handleResetAll}
              />
            )}
          </>
        )}
      </main>

      {setupRequest && (
        <QuizSetupModal
          questions={questions}
          mistakeIds={mistakeIds}
          bookmarkIds={bookmarkIds}
          initialSource={setupRequest.source}
          initialMode={setupRequest.mode}
          initialCategory={setupRequest.category}
          initialTopic={setupRequest.topic}
          onClose={() => setSetupRequest(null)}
          onStart={handleStartQuizFromConfig}
        />
      )}
    </div>
  );
}

export default App;
