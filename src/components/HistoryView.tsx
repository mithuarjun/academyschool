import { Calendar, Clock, Timer, Trash2, Trophy } from 'lucide-react';
import type { QuizAttempt } from '../types/exam';

interface HistoryViewProps {
  attempts: QuizAttempt[];
  onClearHistory: () => void;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export function HistoryView({ attempts, onClearHistory }: HistoryViewProps) {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Quiz History</h1>
          <p className="text-sm text-slate-500">
            All scores and timing stats are stored privately on this device.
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
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-rose-300 hover:text-rose-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear History
          </button>
        )}
      </div>

      {attempts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
            <Trophy className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-base font-bold text-slate-900">No attempts logged yet</h3>
          <p className="mt-1 text-sm text-slate-500">
            Complete a Study or timed Exam session to track your progress over time.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {attempts.map((a) => {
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
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{a.label}</span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-600">
                      {a.mode === 'exam' ? <Timer className="h-3 w-3" /> : null}
                      {a.mode}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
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
                    <p className="text-base font-bold text-slate-900">
                      {a.correctCount}/{a.totalQuestions}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {a.wrongCount} wrong • {a.totalQuestions - a.answeredCount} skipped
                    </p>
                  </div>
                  <span
                    className={`inline-flex h-12 w-16 items-center justify-center rounded-xl border text-sm font-bold ${scoreBadge}`}
                  >
                    {a.accuracy}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
