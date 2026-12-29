import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  Play,
  Timer,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CATEGORY_META,
  MCQ_CATEGORIES,
  type MCQCategory,
  type MCQQuestion,
  type QuizMode,
  type QuizSource,
} from '../types/exam';

interface MistakesViewProps {
  questions: MCQQuestion[];
  mistakeIds: string[];
  bookmarkIds: string[];
  onStartQuiz: (source: QuizSource, mode: QuizMode) => void;
  onRemoveMistake: (id: string) => void;
  onClearMistakes: () => void;
  onToggleBookmark: (id: string) => void;
}

export function MistakesView({
  questions,
  mistakeIds,
  bookmarkIds,
  onStartQuiz,
  onRemoveMistake,
  onClearMistakes,
  onToggleBookmark,
}: MistakesViewProps) {
  const [view, setView] = useState<'mistakes' | 'bookmarks'>('mistakes');
  const [catFilter, setCatFilter] = useState<'ALL' | MCQCategory>('ALL');

  const items = useMemo(() => {
    const idSet = new Set(view === 'mistakes' ? mistakeIds : bookmarkIds);
    return questions.filter((q) => {
      if (!idSet.has(q.id)) return false;
      if (catFilter !== 'ALL' && q.category !== catFilter) return false;
      return true;
    });
  }, [view, mistakeIds, bookmarkIds, questions, catFilter]);

  const activeSource: QuizSource = view === 'mistakes' ? 'mistakes' : 'bookmarks';

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Revision &amp; Mistakes Review</h1>
          <p className="text-sm text-slate-500">
            Missed questions are collected automatically. Answering one right in a quiz removes it from Mistakes.
          </p>
        </div>

        {items.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onStartQuiz(activeSource, 'study')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-rose-500"
            >
              <Play className="h-3.5 w-3.5" />
              Review in Study Mode
            </button>
            <button
              type="button"
              onClick={() => onStartQuiz(activeSource, 'exam')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Timer className="h-3.5 w-3.5" />
              Timed Retest
            </button>
          </div>
        )}
      </div>

      {/* Tabs + filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setView('mistakes')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              view === 'mistakes' ? 'bg-rose-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <AlertCircle className="h-3.5 w-3.5" />
            Mistakes ({mistakeIds.length})
          </button>
          <button
            type="button"
            onClick={() => setView('bookmarks')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              view === 'bookmarks'
                ? 'bg-amber-500 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Bookmarked ({bookmarkIds.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value as 'ALL' | MCQCategory)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
          >
            <option value="ALL">All Categories</option>
            {MCQ_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {view === 'mistakes' && mistakeIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Clear all questions from your Mistakes Review list?')) {
                  onClearMistakes();
                }
              }}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:border-rose-300 hover:text-rose-700"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Empty state */}
      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-base font-bold text-slate-900">
            {view === 'mistakes' ? 'No mistakes to review right now!' : 'No bookmarked questions yet'}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {view === 'mistakes'
              ? 'Take a Study or Exam quiz — any missed question will appear here automatically.'
              : 'Tap the Save button during any quiz to bookmark tricky questions here.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((q) => {
            const meta = CATEGORY_META[q.category];
            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.bg} ${meta.color} ${meta.border}`}
                    >
                      {q.category}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{q.topic}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      view === 'mistakes' ? onRemoveMistake(q.id) : onToggleBookmark(q.id)
                    }
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {view === 'mistakes' ? 'Mark Mastered' : 'Remove Bookmark'}
                  </button>
                </div>

                <h3 className="mt-3 whitespace-pre-line text-base font-semibold text-slate-900">{q.question}</h3>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border px-3 py-2 text-xs ${
                        idx === q.correctIndex
                          ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      {['A', 'B', 'C', 'D'][idx]}. {opt}
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-indigo-800">
                    <Lightbulb className="h-3.5 w-3.5" />
                    Why this answer is correct
                  </div>
                  <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700">{q.explanation}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
