import { Play, Shuffle, Timer, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  MCQ_CATEGORIES,
  type MCQCategory,
  type MCQQuestion,
  type QuizConfig,
  type QuizMode,
  type QuizSource,
} from '../types/exam';

interface QuizSetupModalProps {
  questions: MCQQuestion[];
  mistakeIds: string[];
  bookmarkIds: string[];
  initialSource: QuizSource;
  initialMode: QuizMode;
  initialCategory?: MCQCategory;
  initialTopic?: string;
  onClose: () => void;
  onStart: (config: QuizConfig) => void;
}

export function QuizSetupModal({
  questions,
  mistakeIds,
  bookmarkIds,
  initialSource,
  initialMode,
  initialCategory,
  initialTopic,
  onClose,
  onStart,
}: QuizSetupModalProps) {
  const [source, setSource] = useState<QuizSource>(initialSource);
  const [mode, setMode] = useState<QuizMode>(initialMode);
  const [category, setCategory] = useState<MCQCategory>(initialCategory ?? 'BPSC');
  const [topic, setTopic] = useState<string>(initialTopic ?? '__ALL__');
  const [shuffle, setShuffle] = useState<boolean>(true);

  const sourceQuestions = useMemo(() => {
    if (source === 'mistakes') {
      const set = new Set(mistakeIds);
      return questions.filter((q) => set.has(q.id));
    }
    if (source === 'bookmarks') {
      const set = new Set(bookmarkIds);
      return questions.filter((q) => set.has(q.id));
    }
    if (source === 'category') {
      return questions.filter((q) => q.category === category);
    }
    return questions;
  }, [source, category, questions, mistakeIds, bookmarkIds]);

  const availableTopics = useMemo(() => {
    const unique = new Set<string>();
    sourceQuestions.forEach((q) => unique.add(q.topic));
    return Array.from(unique).sort();
  }, [sourceQuestions]);

  const filteredQuestions = useMemo(() => {
    if (topic === '__ALL__') return sourceQuestions;
    return sourceQuestions.filter((q) => q.topic === topic);
  }, [sourceQuestions, topic]);

  const maxCount = filteredQuestions.length;
  const [questionCount, setQuestionCount] = useState<number>(Math.min(10, Math.max(1, maxCount)));
  const [durationMinutes, setDurationMinutes] = useState<number>(
    Math.max(5, Math.min(120, Math.max(1, Math.min(10, maxCount)) * 1))
  );

  const effectiveCount = Math.min(Math.max(1, questionCount), Math.max(1, maxCount));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (maxCount === 0) return;
    onStart({
      mode,
      source,
      category: source === 'category' ? category : undefined,
      topic: topic === '__ALL__' ? undefined : topic,
      questionCount: effectiveCount,
      durationMinutes: Math.max(1, durationMinutes),
      shuffle,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Configure Quiz Session</h2>
            <p className="text-xs text-slate-500">
              {maxCount} {maxCount === 1 ? 'question' : 'questions'} available for this selection
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Mode Toggle */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Quiz Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode('study')}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                  mode === 'study'
                    ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <Play className="h-4 w-4 text-indigo-600" />
                  <span className="text-sm">Study Mode</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Instant right/wrong highlight + explanation box after each answer.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('exam')}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                  mode === 'exam'
                    ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <Timer className="h-4 w-4 text-indigo-600" />
                  <span className="text-sm">Exam Mode</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Timed test with no instant reveal; full review after submission.
                </p>
              </button>
            </div>
          </div>

          {/* Source Selection */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Source
              </label>
              <select
                value={source}
                onChange={(e) => {
                  setSource(e.target.value as QuizSource);
                  setTopic('__ALL__');
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              >
                <option value="all">All Categories ({questions.length})</option>
                <option value="category">Specific Category</option>
                <option value="mistakes">Mistakes Review ({mistakeIds.length})</option>
                <option value="bookmarks">Bookmarked ({bookmarkIds.length})</option>
              </select>
            </div>

            {source === 'category' && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as MCQCategory);
                    setTopic('__ALL__');
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                >
                  {MCQ_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat} ({questions.filter((q) => q.category === cat).length})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {availableTopics.length > 1 && (
              <div className={source === 'category' ? 'sm:col-span-2' : ''}>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Topic Filter
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="__ALL__">All Topics ({sourceQuestions.length})</option>
                  {availableTopics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Count & Timer */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Questions (1–{Math.max(1, maxCount)})
              </label>
              <input
                type="number"
                min={1}
                max={Math.max(1, maxCount)}
                value={effectiveCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                disabled={maxCount === 0}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
              />
            </div>

            {mode === 'exam' && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Time Limit (Minutes)
                </label>
                <input
                  type="number"
                  min={1}
                  max={180}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            )}
          </div>

          {/* Shuffle */}
          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Shuffle className="h-4 w-4 text-slate-500" />
              <span className="text-sm font-medium text-slate-700">Shuffle question order</span>
            </div>
            <input
              type="checkbox"
              checked={shuffle}
              onChange={(e) => setShuffle(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
          </label>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={maxCount === 0}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Start {mode === 'study' ? 'Study Session' : 'Timed Exam'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
