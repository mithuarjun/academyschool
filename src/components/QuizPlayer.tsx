import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Flag,
  Lightbulb,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CATEGORY_META,
  type AnswerRecord,
  type MCQCategory,
  type MCQQuestion,
  type QuizAttempt,
  type QuizMode,
} from '../types/exam';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface QuizPlayerProps {
  questions: MCQQuestion[];
  mode: QuizMode;
  label: string;
  category?: MCQCategory;
  durationMinutes: number;
  bookmarkIds: string[];
  onToggleBookmark: (id: string) => void;
  onComplete: (attempt: QuizAttempt) => void;
  onExit: () => void;
}

function formatTime(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function QuizPlayer({
  questions,
  mode,
  label,
  category,
  durationMinutes,
  bookmarkIds,
  onToggleBookmark,
  onComplete,
  onExit,
}: QuizPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Set<string>>(() => new Set());
  const [submitted, setSubmitted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');
  const startedAtRef = useRef<number>(Date.now());
  const completedRef = useRef(false);

  const currentQuestion = questions[currentIndex];
  const bookmarkSet = useMemo(() => new Set(bookmarkIds), [bookmarkIds]);
  const totalSecondsLimit = Math.max(60, durationMinutes * 60);
  const remainingSeconds = totalSecondsLimit - elapsedSeconds;

  const finalizeQuiz = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    const durationSeconds = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));

    const answers: AnswerRecord[] = questions.map((q) => {
      const selected =
        Object.prototype.hasOwnProperty.call(selectedAnswers, q.id)
          ? selectedAnswers[q.id]
          : null;
      return {
        questionId: q.id,
        selectedIndex: selected,
        correctIndex: q.correctIndex,
        isCorrect: selected === q.correctIndex,
      };
    });

    const answeredCount = answers.filter((a) => a.selectedIndex !== null).length;
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const wrongCount = answers.filter((a) => a.selectedIndex !== null && !a.isCorrect).length;
    const accuracy =
      questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

    const attempt: QuizAttempt = {
      id: `attempt_${Date.now().toString(36)}`,
      timestamp: new Date().toISOString(),
      mode,
      label,
      category,
      totalQuestions: questions.length,
      answeredCount,
      correctCount,
      wrongCount,
      accuracy,
      durationSeconds,
      answers,
    };

    setSubmitted(true);
    onComplete(attempt);
  }, [questions, selectedAnswers, mode, label, category, onComplete]);

  // Timer tick
  useEffect(() => {
    if (submitted) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [submitted]);

  // Auto-submit on Exam timer expiry
  useEffect(() => {
    if (mode === 'exam' && !submitted && remainingSeconds <= 0) {
      finalizeQuiz();
    }
  }, [mode, submitted, remainingSeconds, finalizeQuiz]);

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (submitted || !currentQuestion) return;
      // In Study Mode, lock once chosen so the explanation stays clear
      if (mode === 'study' && Object.prototype.hasOwnProperty.call(selectedAnswers, currentQuestion.id)) {
        return;
      }
      setSelectedAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: optionIndex,
      }));
    },
    [submitted, currentQuestion, mode, selectedAnswers]
  );

  // Keyboard shortcuts (A-D / 1-4 to answer, arrows to navigate)
  useEffect(() => {
    if (submitted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === 'a' || key === '1') handleSelectOption(0);
      else if (key === 'b' || key === '2') handleSelectOption(1);
      else if (key === 'c' || key === '3') handleSelectOption(2);
      else if (key === 'd' || key === '4') handleSelectOption(3);
      else if (key === 'arrowright' && currentIndex < questions.length - 1) {
        setCurrentIndex((i) => i + 1);
      } else if (key === 'arrowleft' && currentIndex > 0) {
        setCurrentIndex((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitted, currentIndex, questions.length, handleSelectOption]);

  const toggleFlag = (id: string) => {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-700">No questions matched this quiz selection.</p>
        <button
          type="button"
          onClick={onExit}
          className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  // Results & Review Screen
  if (submitted) {
    const correctCount = questions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;
    const answeredCount = Object.keys(selectedAnswers).length;
    const wrongCount = answeredCount - correctCount;
    const skippedCount = questions.length - answeredCount;
    const accuracy = Math.round((correctCount / questions.length) * 100);

    const reviewItems = questions.filter((q) => {
      const isCorrect = selectedAnswers[q.id] === q.correctIndex;
      if (reviewFilter === 'correct') return isCorrect;
      if (reviewFilter === 'wrong') return !isCorrect;
      return true;
    });

    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-amber-300">
                <Trophy className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wide">
                  {mode === 'study' ? 'Study Session Complete' : 'Exam Submitted'}
                </span>
              </div>
              <h2 className="text-2xl font-bold">{label}</h2>
              <p className="text-sm text-slate-300">
                Completed in {formatTime(Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000)))} • Saved locally to History
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                <RotateCcw className="h-4 w-4" />
                Back to Dashboard
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-white/10 p-3.5">
              <p className="text-xs text-slate-300">Score</p>
              <p className="mt-1 text-2xl font-bold">
                {correctCount}/{questions.length}
              </p>
            </div>
            <div className="rounded-xl bg-white/10 p-3.5">
              <p className="text-xs text-slate-300">Accuracy</p>
              <p className="mt-1 text-2xl font-bold text-emerald-300">{accuracy}%</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3.5">
              <p className="text-xs text-slate-300">Wrong</p>
              <p className="mt-1 text-2xl font-bold text-rose-300">{wrongCount}</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3.5">
              <p className="text-xs text-slate-300">Unanswered</p>
              <p className="mt-1 text-2xl font-bold text-amber-200">{skippedCount}</p>
            </div>
          </div>
        </div>

        {/* Review filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900">Full Answer &amp; Explanation Review</h3>
          <div className="flex rounded-xl border border-slate-200 bg-white p-1">
            {(['all', 'wrong', 'correct'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setReviewFilter(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  reviewFilter === tab
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'all'
                  ? `All (${questions.length})`
                  : tab === 'wrong'
                    ? `Missed (${questions.length - correctCount})`
                    : `Correct (${correctCount})`}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {reviewItems.map((q) => {
            const origIndex = questions.findIndex((item) => item.id === q.id);
            const selected = selectedAnswers[q.id];
            const isCorrect = selected === q.correctIndex;
            const meta = CATEGORY_META[q.category];

            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-500">Q{origIndex + 1}</span>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.bg} ${meta.color} ${meta.border}`}
                    >
                      {q.category}
                    </span>
                    <span className="text-xs text-slate-500">{q.topic}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      isCorrect
                        ? 'bg-emerald-50 text-emerald-700'
                        : selected === undefined
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                      </>
                    ) : selected === undefined ? (
                      'Unanswered'
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" /> Incorrect
                      </>
                    )}
                  </span>
                </div>

                <p className="mt-3 whitespace-pre-line text-base font-semibold text-slate-900">{q.question}</p>

                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const isRight = idx === q.correctIndex;
                    const isPicked = idx === selected;
                    let cls = 'border-slate-200 bg-slate-50 text-slate-700';
                    if (isRight) cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-medium';
                    else if (isPicked) cls = 'border-rose-300 bg-rose-50 text-rose-900';

                    return (
                      <div
                        key={idx}
                        className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-sm ${cls}`}
                      >
                        <span className="font-bold">{LETTERS[idx]}.</span>
                        <span>{opt}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-indigo-800">
                    <Lightbulb className="h-3.5 w-3.5" />
                    Why this answer is correct
                  </div>
                  <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-700">{q.explanation}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Quiz Player
  const selectedOption = selectedAnswers[currentQuestion.id];
  const hasAnswered = selectedOption !== undefined;
  const showStudyReveal = mode === 'study' && hasAnswered;
  const isBookmarked = bookmarkSet.has(currentQuestion.id);
  const isFlagged = flagged.has(currentQuestion.id);
  const answeredCount = Object.keys(selectedAnswers).length;
  const meta = CATEGORY_META[currentQuestion.category];
  const isLast = currentIndex === questions.length - 1;
  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (
                answeredCount === 0 ||
                window.confirm('Exit this session? Progress won’t be recorded until you submit.')
              ) {
                onExit();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Exit
          </button>
          <div className="h-4 w-px bg-slate-200" />
          <div>
            <p className="text-sm font-bold text-slate-900">{label}</p>
            <p className="text-[11px] text-slate-500">
              {mode === 'study' ? 'Study Mode — Instant Reveal' : 'Exam Mode — Timed'} •{' '}
              {answeredCount}/{questions.length} answered
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold ${
              mode === 'exam' && remainingSeconds <= 60
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {mode === 'exam' ? formatTime(remainingSeconds) : formatTime(elapsedSeconds)}
          </div>
          <button
            type="button"
            onClick={() => {
              if (
                mode === 'study' ||
                answeredCount === questions.length ||
                window.confirm(
                  `Submit exam now? You have answered ${answeredCount} of ${questions.length} questions.`
                )
              ) {
                finalizeQuiz();
              }
            }}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
          >
            {mode === 'study' ? 'Finish & Review' : 'Submit Exam'}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span
              className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${meta.bg} ${meta.color} ${meta.border}`}
            >
              {currentQuestion.category}
            </span>
            <span className="text-xs font-medium text-slate-500">{currentQuestion.topic}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {mode === 'exam' && (
              <button
                type="button"
                onClick={() => toggleFlag(currentQuestion.id)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                  isFlagged
                    ? 'border-amber-300 bg-amber-50 text-amber-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {isFlagged ? 'Flagged' : 'Flag'}
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggleBookmark(currentQuestion.id)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                isBookmarked
                  ? 'border-amber-300 bg-amber-50 text-amber-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              aria-label="Toggle bookmark"
            >
              {isBookmarked ? (
                <BookmarkCheck className="h-3.5 w-3.5" />
              ) : (
                <Bookmark className="h-3.5 w-3.5" />
              )}
              {isBookmarked ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>

        <h2 className="mt-5 whitespace-pre-line text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
          {currentQuestion.question}
        </h2>

        {/* Options A-D */}
        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOpt = idx === currentQuestion.correctIndex;

            let cardStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40';
            let badgeStyle = 'bg-slate-100 text-slate-700';

            if (showStudyReveal) {
              if (isCorrectOpt) {
                cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                badgeStyle = 'bg-emerald-600 text-white';
              } else if (isSelected && !isCorrectOpt) {
                cardStyle = 'border-rose-500 bg-rose-50 text-rose-950 ring-1 ring-rose-500';
                badgeStyle = 'bg-rose-600 text-white';
              } else {
                cardStyle = 'border-slate-200 bg-slate-50 text-slate-500 opacity-75';
              }
            } else if (isSelected) {
              cardStyle = 'border-indigo-600 bg-indigo-50 text-indigo-950 ring-1 ring-indigo-600';
              badgeStyle = 'bg-indigo-600 text-white';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`flex w-full items-center gap-3.5 rounded-xl border p-4 text-left transition ${cardStyle}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${badgeStyle}`}
                >
                  {LETTERS[idx]}
                </span>
                <span className="flex-1 text-sm leading-relaxed sm:text-base">{option}</span>
                {showStudyReveal && isCorrectOpt && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                )}
                {showStudyReveal && isSelected && !isCorrectOpt && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                )}
              </button>
            );
          })}
        </div>

        {/* Study Mode Explanation Box */}
        {showStudyReveal && (
          <div className="mt-6 rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-indigo-700" />
              <h3 className="text-xs font-bold uppercase tracking-wide text-indigo-900">
                Why this answer is correct
              </h3>
              <span
                className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  selectedOption === currentQuestion.correctIndex
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {selectedOption === currentQuestion.correctIndex
                  ? 'Correct!'
                  : `Answer: ${LETTERS[currentQuestion.correctIndex]}`}
              </span>
            </div>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-800">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Footer nav */}
        <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => i - 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          <span className="hidden text-xs text-slate-400 sm:inline">
            Shortcuts: A–D / 1–4 to select, ← / → to navigate
          </span>

          {isLast ? (
            <button
              type="button"
              onClick={finalizeQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
            >
              Finish &amp; See Results
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => i + 1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Question Navigator Palette */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Question Navigator
        </p>
        <div className="flex flex-wrap gap-2">
          {questions.map((q, idx) => {
            const ans = selectedAnswers[q.id];
            const isCurr = idx === currentIndex;
            const isFlg = flagged.has(q.id);
            let btnCls = 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100';
            if (mode === 'study' && ans !== undefined) {
              btnCls =
                ans === q.correctIndex
                  ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
                  : 'border-rose-300 bg-rose-100 text-rose-800';
            } else if (ans !== undefined) {
              btnCls = 'border-indigo-300 bg-indigo-100 text-indigo-800';
            } else if (isFlg) {
              btnCls = 'border-amber-300 bg-amber-100 text-amber-800';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-8 w-8 rounded-lg border text-xs font-bold transition ${btnCls} ${
                  isCurr ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
