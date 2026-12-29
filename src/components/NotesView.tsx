import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  HelpCircle,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { CS_NOTES } from '../data/csNotes';
import { GK_GS_NOTES } from '../data/gkGsNotes';
import { IGNOU_EBOOKS_NOTES } from '../data/ignouEbooksNotes';
import {
  CATEGORY_META,
  type CSNote,
  type MCQCategory,
  type MCQQuestion,
} from '../types/exam';

interface NotesViewProps {
  questions: MCQQuestion[];
  onPracticeCategory: (category: MCQCategory, topic?: string) => void;
}

const ALL_CS_NOTES: CSNote[] = [...CS_NOTES, ...IGNOU_EBOOKS_NOTES];
const ALL_NOTES: CSNote[] = [...ALL_CS_NOTES, ...GK_GS_NOTES];

const NOTE_CATEGORIES: ('ALL' | MCQCategory)[] = [
  'ALL',
  'GK GS',
  'BPSC',
  'PW Notes',
  'ALGORITHAMS STET',
  'IGNOU',
  'Python',
  'IT 402',
  'Semesters',
];

const QUICK_CHIPS = [
  'BCNF',
  'Dijkstra',
  'Paging',
  'Article 32',
  'चंपारण',
  'कोसी',
  'chmod',
  'yield',
];

export function NotesView({ questions, onPracticeCategory }: NotesViewProps) {
  const [section, setSection] = useState<'all' | 'cs' | 'gkgs'>('all');
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | MCQCategory>('ALL');
  const [expandedId, setExpandedId] = useState<string>(CS_NOTES[0]?.id ?? '');
  const [revealedMcqIds, setRevealedMcqIds] = useState<Set<string>>(() => new Set());
  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredNotes = useMemo(() => {
    return ALL_NOTES.filter((note) => {
      if (section === 'cs' && note.category === 'GK GS') return false;
      if (section === 'gkgs' && note.category !== 'GK GS') return false;
      if (selectedCategory !== 'ALL' && note.category !== selectedCategory) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        note.title,
        note.subject,
        note.category,
        note.sourceBook,
        note.summary,
        ...note.keyPoints,
        ...note.keywords,
        ...note.examTraps,
        ...(note.formulaOrCode ? [note.formulaOrCode] : []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [section, normalizedQuery, selectedCategory]);

  const matchingMcqs = useMemo(() => {
    if (!normalizedQuery) return [];
    return questions.filter((q) => {
      if (section === 'cs' && q.category === 'GK GS') return false;
      if (section === 'gkgs' && q.category !== 'GK GS') return false;
      if (selectedCategory !== 'ALL' && q.category !== selectedCategory) return false;
      const text = [q.question, q.topic, q.category, q.explanation, ...q.options]
        .join(' ')
        .toLowerCase();
      return text.includes(normalizedQuery);
    });
  }, [questions, section, selectedCategory, normalizedQuery]);

  const toggleExpand = (note: CSNote) => {
    setExpandedId((prev) => (prev === note.id ? '' : note.id));
  };

  const toggleMcqReveal = (id: string) => {
    setRevealedMcqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
            <Sparkles className="h-3 w-3" />
            Offline Encyclopedia &amp; Search
          </div>
          <h1 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            Short Notes &amp; Topic Search
          </h1>
        </div>
        <span className="text-xs font-semibold text-slate-500">
          {filteredNotes.length} notes
          {normalizedQuery ? ` • ${matchingMcqs.length} MCQs` : ''}
        </span>
      </div>

      {/* Unified Search Input (Keyboard-friendly, English & Hindi) */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                inputRef.current?.blur();
              } else if (e.key === 'Escape') {
                setQuery('');
              }
            }}
            placeholder="Search any topic in English or हिंदी..."
            className="w-full rounded-2xl border border-slate-300 bg-white py-3 pr-10 pl-10 text-sm text-slate-900 shadow-xs focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Quick Search Chips */}
        {!normalizedQuery && (
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip)}
                className="shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {chip}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Section Switcher */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200 bg-slate-100 p-1">
        {(
          [
            { id: 'all', label: `All (${ALL_NOTES.length})` },
            { id: 'cs', label: `CS (${ALL_CS_NOTES.length})` },
            { id: 'gkgs', label: `GK & GS (${GK_GS_NOTES.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setSection(tab.id);
              setSelectedCategory('ALL');
            }}
            className={`rounded-xl px-2 py-2 text-xs font-semibold transition ${
              section === tab.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Category Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {NOTE_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat === 'ALL' ? 'All Subjects' : cat}
            </button>
          );
        })}
      </div>

      {/* Matching Notes */}
      {filteredNotes.length === 0 && matchingMcqs.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <BookOpen className="mx-auto h-8 w-8 text-slate-300" />
          <h3 className="mt-2 text-sm font-bold text-slate-800">No matching results</h3>
          <p className="mt-1 text-xs text-slate-500">
            Try shorter words like &quot;SQL&quot;, &quot;OS&quot;, &quot;Python&quot;, &quot;कोसी&quot;, or &quot;संविधान&quot;.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotes.map((note) => {
            const meta = CATEGORY_META[note.category];
            const isOpen = expandedId === note.id || normalizedQuery.length > 0;
            return (
              <article
                key={note.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(note)}
                  className="flex w-full items-start justify-between gap-3 p-4 text-left sm:p-5"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.bg} ${meta.color} ${meta.border}`}
                      >
                        {note.category}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">{note.subject}</span>
                    </div>
                    <h2 className="text-sm font-bold text-slate-900 sm:text-base">{note.title}</h2>
                    <p className="text-[11px] text-slate-500">{note.sourceBook}</p>
                  </div>
                  <div className="mt-1 shrink-0 rounded-lg bg-slate-100 p-1.5 text-slate-600">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="space-y-4 border-t border-slate-100 bg-slate-50/50 p-4 sm:p-5">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                      {note.summary}
                    </p>

                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Short Revision Points
                      </h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-800">
                        {note.keyPoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    {note.formulaOrCode && (
                      <div className="rounded-xl bg-slate-900 p-3.5 text-slate-100">
                        <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-300">
                          <Code2 className="h-3.5 w-3.5" />
                          Formula / Code
                        </div>
                        <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-emerald-300">
                          {note.formulaOrCode}
                        </pre>
                      </div>
                    )}

                    {note.table && (
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        <table className="w-full min-w-[400px] border-collapse text-left text-xs">
                          <thead className="bg-slate-100 text-slate-700">
                            <tr>
                              {note.table.headers.map((h, i) => (
                                <th key={i} className="px-3 py-2 font-bold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-slate-700">
                            {note.table.rows.map((row, ri) => (
                              <tr key={ri}>
                                {row.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className={`px-3 py-2 ${ci === 0 ? 'font-semibold text-slate-900' : ''}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-900">
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                        Exam Traps to Watch
                      </div>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-amber-950">
                        {note.examTraps.map((trap, i) => (
                          <li key={i}>{trap}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => onPracticeCategory(note.category)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-500"
                      >
                        <Play className="h-3.5 w-3.5" />
                        Practice {note.category} MCQs
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Matching MCQs (shown automatically when searching) */}
      {normalizedQuery && matchingMcqs.length > 0 && (
        <section className="space-y-3 pt-2">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-indigo-600" />
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-700">
              Matching MCQs ({matchingMcqs.length})
            </h2>
          </div>

          <div className="space-y-2.5">
            {matchingMcqs.slice(0, 15).map((mcq) => {
              const revealed = revealedMcqIds.has(mcq.id);
              const meta = CATEGORY_META[mcq.category];
              return (
                <article
                  key={mcq.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${meta.bg} ${meta.color} ${meta.border}`}
                    >
                      {mcq.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleMcqReveal(mcq.id)}
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-500"
                    >
                      {revealed ? 'Hide Answer' : 'Show Answer'}
                    </button>
                  </div>

                  <p className="mt-2 whitespace-pre-line text-sm font-semibold text-slate-900">
                    {mcq.question}
                  </p>

                  {revealed && (
                    <div className="mt-3 space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        Answer: {['A', 'B', 'C', 'D'][mcq.correctIndex]}. {mcq.options[mcq.correctIndex]}
                      </div>
                      <p className="whitespace-pre-line leading-relaxed text-slate-700">
                        {mcq.explanation}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
