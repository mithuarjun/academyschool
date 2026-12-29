import {
  AlertCircle,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Flame,
  Play,
  Timer,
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
  const [showChapters, setShowChapters] = useState(false);
  const [showChart, setShowChart] = useState(false);
  const [chapterCategory, setChapterCategory] = useState<MCQCategory>('BPSC');

  const todaySeconds = studyLog[getTodayKey()] ?? 0;
  const goalSeconds = Math.max(60, dailyGoalMins * 60);
  const goalPct = Math.min(100, Math.round((todaySeconds / goalSeconds) * 100));
  const streakDays = getCurrentStreak(studyLog);
  const last7 = getLast7Days(studyLog);
  const maxDaySeconds = Math.max(goalSeconds, ...last7.map((d) => d.seconds), 60);

  const totalAnswered = attempts.reduce((sum, a) => sum + a.answeredCount, 0);
  const totalCorrect = attempts.reduce((sum, a) => sum + a.correctCount, 0);
  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null;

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
    <div className="space-y-5">
      {/* 1. Clean Hero Card */}
      <section className="rounded-2xl bg-slate-900 p-5 text-white shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
              BPSC TRE • RPSC • STET Offline Prep
            </p>
            <h1 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              Ready to study today?
            </h1>
            <p className="mt-0.5 text-xs text-slate-300">
              {questions.length} MCQs • 30 short notes • English &amp; हिंदी GK/GS
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-2.5">
            <button
              type="button"
              onClick={() => onQuickStart('all', 'study')}
              disabled={questions.length === 0}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              Start Quiz
            </button>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              <BookOpen className="h-4 w-4" />
              Read Notes
            </button>
          </div>
        </div>

        {/* Subtle secondary actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5 text-xs">
          <button
            type="button"
            onClick={() => onQuickStart('all', 'exam')}
            disabled={questions.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-medium text-slate-100 transition hover:bg-white/20"
          >
            <Timer className="h-3.5 w-3.5" />
            Timed Exam
          </button>
          {bookmarkIds.length > 0 && (
            <button
              type="button"
              onClick={() => onQuickStart('bookmarks', 'study')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-medium text-amber-200 transition hover:bg-white/20"
            >
              <Bookmark className="h-3.5 w-3.5" />
              Saved ({bookmarkIds.length})
            </button>
          )}
          {overallAccuracy !== null && (
            <span className="ml-auto text-[11px] text-slate-300">
              Accuracy: <strong className="text-emerald-300">{overallAccuracy}%</strong>
            </span>
          )}
        </div>
      </section>

      {/* 2. Compact Daily Study Tracker Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-indigo-600" />
            <span className="text-xs font-bold text-slate-900">
              Today: {formatStudyDuration(todaySeconds)}
            </span>
            <span className="text-xs text-slate-400">/ {formatStudyDuration(goalSeconds)}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-bold text-orange-700">
              <Flame className="h-3 w-3" />
              {streakDays}d
            </span>
            <select
              value={dailyGoalMins}
              onChange={(e) => onChangeDailyGoal(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700 focus:outline-none"
              aria-label="Daily study goal"
            >
              <option value={30}>30m</option>
              <option value={60}>1h</option>
              <option value={120}>2h</option>
              <option value={180}>3h</option>
              <option value={240}>4h</option>
            </select>
            <button
              type="button"
              onClick={() => setShowChart((s) => !s)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Toggle 7-day chart"
            >
              {showChart ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${goalPct}%` }}
          />
        </div>

        {showChart && (
          <div className="mt-4 grid grid-cols-7 gap-2 text-center">
            {last7.map((d) => {
              const pct = Math.max(4, Math.round((d.seconds / maxDaySeconds) * 100));
              return (
                <div key={d.key} className="flex flex-col items-center gap-1">
                  <div className="flex h-12 w-full items-end justify-center rounded-lg bg-slate-50 px-1 pt-1">
                    <div
                      className={`w-full max-w-[16px] rounded-t-sm ${
                        d.label === 'Today'
                          ? 'bg-indigo-600'
                          : d.seconds > 0
                            ? 'bg-emerald-500'
                            : 'bg-slate-200'
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-medium text-slate-500">{d.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Mistakes quick pill (only when present) */}
      {mistakeIds.length > 0 && (
        <button
          type="button"
          onClick={() => onQuickStart('mistakes', 'study')}
          className="flex w-full items-center justify-between rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-left transition hover:bg-rose-100/70"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 text-rose-600" />
            <span className="text-xs font-bold text-rose-900">
              Review {mistakeIds.length} Missed {mistakeIds.length === 1 ? 'Question' : 'Questions'}
            </span>
          </div>
          <span className="text-xs font-semibold text-rose-700">Practice →</span>
        </button>
      )}

      {/* 3. Simple Subject Grid */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
          Choose Subject
        </h2>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {MCQ_CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            const count = categoryCounts[cat];
            return (
              <div
                key={cat}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs transition hover:border-slate-300"
              >
                <div>
                  <span
                    className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-bold ${meta.bg} ${meta.color} ${meta.border}`}
                  >
                    {meta.label}
                  </span>
                  <p className="mt-1.5 text-[11px] font-medium text-slate-500">
                    {count} {count === 1 ? 'MCQ' : 'MCQs'}
                  </p>
                </div>

                <div className="mt-3 flex gap-1.5">
                  <button
                    type="button"
                    disabled={count === 0}
                    onClick={() => onQuickStart('category', 'study', cat)}
                    className="flex-1 rounded-lg bg-slate-900 py-1.5 text-[11px] font-semibold text-white transition hover:bg-indigo-600 disabled:bg-slate-200 disabled:text-slate-400"
                  >
                    Study
                  </button>
                  <button
                    type="button"
                    disabled={count === 0}
                    onClick={() => onQuickStart('category', 'exam', cat)}
                    className="flex-1 rounded-lg border border-slate-200 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50 disabled:text-slate-300"
                  >
                    Exam
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Collapsible Chapter-wise Picker */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <button
          type="button"
          onClick={() => setShowChapters((s) => !s)}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left"
        >
          <div>
            <h2 className="text-sm font-bold text-slate-900">Chapter-wise Practice</h2>
            <p className="text-[11px] text-slate-500">Tap to pick a single topic or chapter</p>
          </div>
          {showChapters ? (
            <ChevronUp className="h-4 w-4 text-slate-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500" />
          )}
        </button>

        {showChapters && (
          <div className="space-y-3 border-t border-slate-100 p-4">
            <select
              value={chapterCategory}
              onChange={(e) => setChapterCategory(e.target.value as MCQCategory)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none"
            >
              {MCQ_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat} ({categoryCounts[cat]})
                </option>
              ))}
            </select>

            <div className="grid gap-2 sm:grid-cols-2">
              {chaptersForCategory.map(([topic, count]) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => onQuickStart('category', 'study', chapterCategory, topic)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left transition hover:border-indigo-300 hover:bg-indigo-50/50"
                >
                  <span className="truncate text-xs font-semibold text-slate-800">{topic}</span>
                  <span className="shrink-0 rounded-md bg-white px-1.5 py-0.5 text-[11px] font-bold text-indigo-700 ring-1 ring-slate-200">
                    {count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
