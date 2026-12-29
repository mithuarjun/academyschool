import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Code2,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CS_NOTES } from '../data/csNotes';
import { GK_GS_NOTES } from '../data/gkGsNotes';
import { IGNOU_EBOOKS_NOTES } from '../data/ignouEbooksNotes';
import {
  CATEGORY_META,
  type CSNote,
  type MCQCategory,
} from '../types/exam';

interface NotesViewProps {
  onPracticeCategory: (category: MCQCategory) => void;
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

export function NotesView({ onPracticeCategory }: NotesViewProps) {
  const [section, setSection] = useState<'all' | 'cs' | 'gkgs'>('all');
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | MCQCategory>('ALL');
  const [expandedId, setExpandedId] = useState<string>(CS_NOTES[0]?.id ?? '');

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_NOTES.filter((note) => {
      if (section === 'cs' && note.category === 'GK GS') return false;
      if (section === 'gkgs' && note.category !== 'GK GS') return false;
      if (selectedCategory !== 'ALL' && note.category !== selectedCategory) return false;
      if (!q) return true;
      const haystack = [
        note.title,
        note.subject,
        note.category,
        note.sourceBook,
        note.summary,
        ...note.keyPoints,
        ...note.keywords,
        ...note.examTraps,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [section, query, selectedCategory]);

  const toggleExpand = (note: CSNote) => {
    setExpandedId((prev) => (prev === note.id ? '' : note.id));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
            <Sparkles className="h-3 w-3" />
            Academy School Offline Encyclopedia
          </div>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Structured Notes: CS &amp; GK/GS
          </h1>
          <p className="text-sm text-slate-500">
            Search any Computer Science or GK/GS topic (Polity, History, Geography, Science, Maths, Reasoning, Bihar GK).
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-500">
          {filteredNotes.length} {filteredNotes.length === 1 ? 'topic' : 'topics'} found
        </span>
      </div>

      {/* Section Switcher: All | Computer Science | GK & GS */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200 bg-slate-100 p-1">
        {(
          [
            { id: 'all', label: `All (${ALL_NOTES.length})` },
            { id: 'cs', label: `CS Notes (${ALL_CS_NOTES.length})` },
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
            className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
              section === tab.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any topic (e.g., Article 32, Champaran, Kosi, BCNF, Dijkstra, Paging, LEGB...)"
          className="w-full rounded-2xl border border-slate-300 bg-white py-3 pr-10 pl-10 text-sm text-slate-900 shadow-xs focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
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

      {/* Notes Accordion */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <BookOpen className="mx-auto h-8 w-8 text-slate-300" />
          <h3 className="mt-2 text-sm font-bold text-slate-800">No matching notes found</h3>
          <p className="mt-1 text-xs text-slate-500">
            Try searching a broader term like &quot;SQL&quot;, &quot;OS&quot;, &quot;Python&quot;, or &quot;Graph&quot;.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotes.map((note) => {
            const meta = CATEGORY_META[note.category];
            const isOpen = expandedId === note.id || query.trim().length > 0;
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
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.bg} ${meta.color} ${meta.border}`}
                      >
                        {note.category}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">{note.subject}</span>
                    </div>
                    <h2 className="text-base font-bold text-slate-900">{note.title}</h2>
                    <p className="text-xs text-slate-500">Source: {note.sourceBook}</p>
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
                    <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">{note.summary}</p>

                    {/* Key points */}
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        High-Yield Exam Points
                      </h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-800">
                        {note.keyPoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Optional formula / code */}
                    {note.formulaOrCode && (
                      <div className="rounded-xl bg-slate-900 p-3.5 text-slate-100">
                        <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-300">
                          <Code2 className="h-3.5 w-3.5" />
                          Formula / Code Snippet
                        </div>
                        <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-emerald-300">
                          {note.formulaOrCode}
                        </pre>
                      </div>
                    )}

                    {/* Optional comparison table */}
                    {note.table && (
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        <table className="w-full min-w-[420px] border-collapse text-left text-xs">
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

                    {/* Exam Traps */}
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-900">
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                        BPSC Exam Traps to Watch
                      </div>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-amber-950">
                        {note.examTraps.map((trap, i) => (
                          <li key={i}>{trap}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Practice button */}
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
    </div>
  );
}
