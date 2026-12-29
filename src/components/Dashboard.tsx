import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Database,
  Flame,
  Play,
  Timer,
  Upload,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  formatStudyDuration,
  getCurrentStreak,
  getLast7Days,
  getTodayKey,
  type StudyLog,
} from '../services/studyTracker';
import {
  CATEGORY_META,
  MCQ_CATEGORIES,
  type AppTab,
  type MCQCategory,
  type MCQQuestion,
  type QuizAttempt,
  type QuizMode,
  type QuizSource,
} from '../types/exam';

interface DashboardProps {
  questions: MCQQuestion[];
  attempts: QuizAttempt[];
  mistakeIds: string[];
  bookmarkIds: string[];
  studyLog: StudyLog;
  dailyGoalMins: number;
  onChangeDailyGoal: (mins: number) => void;
  onQuickStart: (source: QuizSource, mode: QuizMode, category?: MCQCategory, topic?: string) => void;
  onNavigate: (tab: AppTab) => void;
}

export function Dashboard({
  questions,
  attempts,
  mistakeIds,
  bookmarkIds,
  studyLog,
  dailyGoalMins,
  onChangeDailyGoal,
  onQuickStart,
  onNavigate,
}: DashboardProps) {
  const todaySeconds = studyLog[getTodayKey()] ?? 0;
  const goalSeconds = Math.max(60, dailyGoalMins * 60);
  const goalPct = Math.min(100, Math.round((todaySeconds / goalSeconds) * 100));
  const streakDays = getCurrentStreak(studyLog);
  const last7 = getLast7Days(studyLog);
  const maxDaySeconds = Math.max(goalSeconds, ...last7.map((d) => d.seconds), 60);
  const totalQuestions = questions.length;
  const totalAnswered = attempts.reduce((sum, a) => sum + a.answeredCount, 0);
  const totalCorrect = attempts.reduce((sum, a) => sum + a.correctCount, 0);
  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null;

  const [chapterCategory, setChapterCategory] = useState<MCQCategory>('BPSC');

  const chaptersForCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of questions) {
      if (q.category !== chapterCategory) continue;
      map.set(q.topic, (map.get(q.topic) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [questions, chapterCategory]);

  const categoryCounts = MCQ_CATEGORIES.reduce<Record<MCQCategory, number>>(
    (acc, cat) => {
      acc[cat] = questions.filter((q) => q.category === cat).length;
      return acc;
    },
    {
      BPSC: 0,
      'GK GS': 0,
      'PW Notes': 0,
      'ALGORITHAMS STET': 0,
      'IT 402': 0,
      IGNOU: 0,
      Python: 0,
      Semesters: 0,
    }
  );

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-slate-900 px-6 py-7 text-white shadow-sm sm:px-8 sm:py-8">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-200 ring-1 ring-inset ring-indigo-400/30">
              Offline-First • Zero Ads • No Login
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              BPSC TRE PGT Computer Science Prep
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Practice MCQs organized across your exact study folders — BPSC, PW Notes,
              ALGORITHAMS STET, IT 402, IGNOU, Python, and Semesters. Everything stays saved on
              your device.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onQuickStart('all', 'study')}
              disabled={totalQuestions === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-400 disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              Study Mode
            </button>
            <button
              type="button"
              onClick={() => onQuickStart('all', 'exam')}
              disabled={totalQuestions === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 transition hover:bg-white/20 disabled:opacity-50"
            >
              <Timer className="h-4 w-4" />
              Timed Exam
            </button>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400"
            >
              <BookOpen className="h-4 w-4" />
              Read Short Notes
            </button>
            <button
              type="button"
              onClick={() => onNavigate('import')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
            >
              <Upload className="h-4 w-4" />
              Import / AI
            </button>
          </div>
        </div>
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl" />
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium uppercase tracking-wide">Question Bank</span>
            <Database className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">{totalQuestions}</p>
          <p className="mt-0.5 text-xs text-slate-500">Saved locally offline</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium uppercase tracking-wide">Accuracy</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {overallAccuracy !== null ? `${overallAccuracy}%` : '—'}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {attempts.length} {attempts.length === 1 ? 'quiz' : 'quizzes'} completed
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('mistakes')}
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-rose-300 hover:bg-rose-50/30"
        >
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium uppercase tracking-wide">Mistakes Pool</span>
            <AlertCircle className="h-4 w-4 text-rose-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-rose-700">{mistakeIds.length}</p>
          <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-rose-600">
            Review weak spots <ArrowRight className="h-3 w-3" />
          </p>
        </button>

        <button
          type="button"
          onClick={() => onQuickStart('bookmarks', 'study')}
          disabled={bookmarkIds.length === 0}
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-300 hover:bg-amber-50/30 disabled:cursor-default disabled:hover:border-slate-200 disabled:hover:bg-white"
        >
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium uppercase tracking-wide">Bookmarked</span>
            <Bookmark className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">{bookmarkIds.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">
            {bookmarkIds.length > 0 ? 'Tap to practice saved items' : 'Star tricky questions'}
          </p>
        </button>
      </section>

      {/* Daily Study Hour Tracker */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Daily Study Tracker</h2>
              <p className="text-xs text-slate-500">
                Today: <strong className="text-slate-900">{formatStudyDuration(todaySeconds)}</strong> /{' '}
                {formatStudyDuration(goalSeconds)} ({goalPct}%)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-700 ring-1 ring-orange-200">
              <Flame className="h-3.5 w-3.5" />
              {streakDays}d streak
            </span>
            <select
              value={dailyGoalMins}
              onChange={(e) => onChangeDailyGoal(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700 focus:border-indigo-500 focus:outline-none"
              aria-label="Daily study goal"
            >
              <option value={30}>Goal: 30m</option>
              <option value={60}>Goal: 1h</option>
              <option value={120}>Goal: 2h</option>
              <option value={180}>Goal: 3h</option>
              <option value={240}>Goal: 4h</option>
              <option value={360}>Goal: 6h</option>
            </select>
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${goalPct}%` }}
          />
        </div>

        <div className="mt-4 grid grid-cols-7 gap-2 text-center">
          {last7.map((d) => {
            const pct = Math.max(4, Math.round((d.seconds / maxDaySeconds) * 100));
            return (
              <div key={d.key} className="flex flex-col items-center gap-1">
                <div className="flex h-12 w-full items-end justify-center rounded-lg bg-slate-50 px-1 pt-1">
                  <div
                    className={`w-full max-w-[18px] rounded-t-sm transition-all ${
                      d.label === 'Today' ? 'bg-indigo-600' : d.seconds > 0 ? 'bg-emerald-500' : 'bg-slate-200'
                    }`}
                    style={{ height: `${pct}%` }}
                    title={`${d.label}: ${formatStudyDuration(d.seconds)}`}
                  />
                </div>
                <span className="text-[10px] font-medium text-slate-500">{d.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Study Categories */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Source &amp; Subject Categories</h2>
            <p className="text-sm text-slate-500">
              Launch a focused Study or timed Exam session from any folder.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MCQ_CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            const count = categoryCounts[cat];
            return (
              <div
                key={cat}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${meta.bg} ${meta.color} ${meta.border}`}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {meta.label}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {count} {count === 1 ? 'MCQ' : 'MCQs'}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{meta.subtitle}</p>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    disabled={count === 0}
                    onClick={() => onQuickStart('category', 'study', cat)}
                    className="flex-1 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
                  >
                    Study
                  </button>
                  <button
                    type="button"
                    disabled={count === 0}
                    onClick={() => onQuickStart('category', 'exam', cat)}
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400"
                  >
                    Exam
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chapter-wise Practice Browser */}
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Chapter-wise MCQ Practice</h2>
            <p className="text-sm text-slate-500">
              Pick any subject folder and jump straight into a single chapter.
            </p>
          </div>
          <select
            value={chapterCategory}
            onChange={(e) => setChapterCategory(e.target.value as MCQCategory)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            {MCQ_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat} ({categoryCounts[cat]})
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {chaptersForCategory.map(([topic, count]) => (
            <button
              key={topic}
              type="button"
              onClick={() => onQuickStart('category', 'study', chapterCategory, topic)}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-left transition hover:border-indigo-300 hover:bg-indigo-50/50"
            >
              <span className="truncate text-xs font-semibold text-slate-800">{topic}</span>
              <span className="shrink-0 rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-indigo-700 ring-1 ring-slate-200">
                {count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Mistakes Callout */}
      {mistakeIds.length > 0 && (
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <h3 className="text-sm font-bold text-rose-900">
                You have {mistakeIds.length} missed{' '}
                {mistakeIds.length === 1 ? 'question' : 'questions'} ready for revision
              </h3>
              <p className="text-xs text-rose-700">
                Re-attempting mistakes in Study Mode clears them once you answer correctly.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onQuickStart('mistakes', 'study')}
            className="shrink-0 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-500"
          >
            Start Mistakes Review
          </button>
        </section>
      )}
    </div>
  );
}
