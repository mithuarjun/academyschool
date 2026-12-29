import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Lightbulb,
  Timer,
  Trash2,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORY_META, type MCQQuestion, type QuizAttempt } from '../types/exam';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface HistoryViewProps {
  attempts: QuizAttempt[];
  questions: MCQQuestion[];
  onClearHistory: () => void;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export function HistoryView({ attempts, questions, onClearHistory }: HistoryViewProps) {
  const [view, setView] = useState<'quizzes' | 'questions'>('questions');
  const [expandedAttemptId, setExpandedAttemptId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'correct' | 'wrong'>('all');

  const questionMap = useMemo(() => {
    const map = new Map<string, MCQQuestion>();
    for (const q of questions) map.set(q.id, q);
    return map;
  }, [questions]);

  // Unique studied questions (most recent attempt first)
  const studiedEntries = useMemo(() => {
    const seen = new Set<string>();
    const list: {
      question: MCQQuestion;
      selectedIndex: number | null;
      isCorrect: boolean;
      timestamp: string;
    }[] = [];
    for (const a of attempts) {
      for (const ans of a.answers) {
        if (ans.selectedIndex === null) continue;
        if (seen.has(ans.questionId)) continue;
        const q = questionMap.get(ans.questionId);
        if (!q) continue;
        seen.add(ans.questionId);
        list.push({
          question: q,
          selectedIndex: ans.selectedIndex,
          isCorrect: ans.isCorrect,
          timestamp: a.timestamp,
        });
      }
    }
    return list;
  }, [attempts, questionMap]);

  const filteredStudied = useMemo(() => {
    if (filter === 'correct') return studiedEntries.filter((e) => e.isCorrect);
    if (filter === 'wrong') return studiedEntries.filter((e) => !e.isCorrect);
    return studiedEntries;
  }, [studiedEntries, filter]);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Study History</h1>
          <p className="text-xs text-slate-500 sm:text-sm">
            Review every question you have studied and every past quiz attempt.
          </p>
        </div>

        {attempts.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Clear all saved quiz history?')) {
                onClearHistory();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:border-rose-300 hover:text-rose-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* View Switch */}
      {attempts.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setView('questions')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                view === 'questions'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Studied Questions ({studiedEntries.length})
            </button>
            <button
              type="button"
              onClick={() => setView('quizzes')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                view === 'quizzes'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Quizzes ({attempts.length})
            </button>
          </div>

          {view === 'questions' && (
            <div className="flex gap-1.5">
              {(['all', 'correct', 'wrong'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize transition ${
                    filter === f
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {attempts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
            <Trophy className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-base font-bold text-slate-900">No studied questions yet</h3>
          <p className="mt-1 text-sm text-slate-500">
            Finish a Study or Exam quiz — every question you answered will appear here automatically.
          </p>
        </div>
      ) : view === 'questions' ? (
        <div className="space-y-3">
          {filteredStudied.map(({ question: q, selectedIndex, isCorrect, timestamp }) => {
            const meta = CATEGORY_META[q.category];
            const dateStr = new Date(timestamp).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
            });
            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${meta.bg} ${meta.color} ${meta.border}`}
                    >
                      {q.category}
                    </span>
                    <span className="text-[11px] text-slate-500">{dateStr}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isCorrect ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" /> Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3" /> Wrong
                      </>
                    )}
                  </span>
                </div>

                <p className="mt-2 whitespace-pre-line text-sm font-semibold text-slate-900">
                  {q.question}
                </p>

                <div className="mt-2.5 space-y-1 text-xs">
                  {selectedIndex !== null && !isCorrect && (
                    <p className="text-rose-700">
                      <strong>Your answer:</strong> {LETTERS[selectedIndex]}. {q.options[selectedIndex]}
                    </p>
                  )}
                  <p className="text-emerald-700">
                    <strong>Correct answer:</strong> {LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
                  </p>
                </div>

                <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3 text-xs text-slate-700">
                  <div className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-indigo-800">
                    <Lightbulb className="h-3 w-3" />
                    Explanation
                  </div>
                  <p className="whitespace-pre-line leading-relaxed">{q.explanation}</p>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {attempts.map((a) => {
            const isExpanded = expandedAttemptId === a.id;
            const dateStr = new Date(a.timestamp).toLocaleString(undefined, {
              dateStyle: 'medium',
              timeStyle: 'short',
            });
            const scoreBadge =
              a.accuracy >= 80
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : a.accuracy >= 50
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-rose-50 text-rose-700 border-rose-200';

            return (
              <div
                key={a.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setExpandedAttemptId(isExpanded ? null : a.id)}
                  className="flex w-full flex-col gap-3 p-4 text-left sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">{a.label}</span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-600">
                        {a.mode === 'exam' ? <Timer className="h-3 w-3" /> : null}
                        {a.mode}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {dateStr}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {formatDuration(a.durationSeconds)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-900">
                        {a.correctCount}/{a.totalQuestions}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {a.wrongCount} wrong
                      </p>
                    </div>
                    <span
                      className={`inline-flex h-11 w-14 items-center justify-center rounded-xl border text-xs font-bold ${scoreBadge}`}
                    >
                      {a.accuracy}%
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="space-y-2 border-t border-slate-100 bg-slate-50 p-4">
                    {a.answers.map((ans, idx) => {
                      const q = questionMap.get(ans.questionId);
                      if (!q) return null;
                      return (
                        <div
                          key={ans.questionId}
                          className="rounded-xl border border-slate-200 bg-white p-3 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-500">Q{idx + 1}</span>
                            <span
                              className={`font-semibold ${
                                ans.isCorrect
                                  ? 'text-emerald-700'
                                  : ans.selectedIndex === null
                                    ? 'text-amber-600'
                                    : 'text-rose-700'
                              }`}
                            >
                              {ans.isCorrect
                                ? 'Correct'
                                : ans.selectedIndex === null
                                  ? 'Skipped'
                                  : 'Wrong'}
                            </span>
                          </div>
                          <p className="mt-1 whitespace-pre-line font-semibold text-slate-900">
                            {q.question}
                          </p>
                          <p className="mt-1 text-emerald-700">
                            <strong>Answer:</strong> {LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
