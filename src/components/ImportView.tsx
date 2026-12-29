import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileJson,
  FileText,
  Loader2,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { generateMCQsWithGemini } from '../services/mcqGenerator';
import { extractTextFromFile } from '../services/pdfExtractor';
import { exportQuestionsAsJson } from '../services/storage';
import {
  MCQ_CATEGORIES,
  type AppSettings,
  type MCQCategory,
  type MCQQuestion,
} from '../types/exam';
import { parseAndValidateMCQJson } from '../utils/mcqValidator';

interface ImportViewProps {
  questions: MCQQuestion[];
  settings: AppSettings;
  onAddQuestions: (incoming: MCQQuestion[], replace?: boolean) => number;
  onOpenSettings: () => void;
}

const SCHEMA_EXAMPLE = `[
  {
    "id": "unique_id",
    "category": "BPSC | PW Notes | ALGORITHAMS STET | IT 402 | IGNOU | Python | Semesters",
    "topic": "Topic or Chapter Name",
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 2,
    "explanation": "2-3 clear sentences explaining why the correct option is right and why key distractors are wrong."
  }
]`;

export function ImportView({
  questions,
  settings,
  onAddQuestions,
  onOpenSettings,
}: ImportViewProps) {
  const [subTab, setSubTab] = useState<'json' | 'ai'>('json');

  // JSON Import state
  const [jsonInput, setJsonInput] = useState('');
  const [replaceExisting, setReplaceExisting] = useState(false);
  const [jsonMessage, setJsonMessage] = useState<{
    type: 'success' | 'error';
    title: string;
    details?: string[];
  } | null>(null);
  const jsonFileRef = useRef<HTMLInputElement>(null);

  // AI Notes-to-MCQ state
  const [aiCategory, setAiCategory] = useState<MCQCategory>('BPSC');
  const [aiTopic, setAiTopic] = useState('');
  const [aiCount, setAiCount] = useState(5);
  const [notesText, setNotesText] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [generatedPreview, setGeneratedPreview] = useState<MCQQuestion[]>([]);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);
  const noteFileRef = useRef<HTMLInputElement>(null);

  const handleJsonFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setJsonInput(text);
    setJsonMessage(null);
    e.target.value = '';
  };

  const handleValidateAndImport = () => {
    const result = parseAndValidateMCQJson(jsonInput);
    if (!result.valid) {
      setJsonMessage({
        type: 'error',
        title: `Validation failed (${result.errors.length} ${result.errors.length === 1 ? 'issue' : 'issues'})`,
        details: result.errors.slice(0, 10),
      });
      return;
    }

    const added = onAddQuestions(result.questions, replaceExisting);
    setJsonMessage({
      type: 'success',
      title: replaceExisting
        ? `Replaced bank with ${result.questions.length} validated MCQs.`
        : `Imported ${added} new MCQs (${result.questions.length - added} duplicates skipped).`,
    });
    setJsonInput('');
  };

  const handleNotesFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAiError(null);
    setIsExtracting(true);
    try {
      const { text, pageCount } = await extractTextFromFile(file);
      if (!text.trim()) {
        throw new Error('Could not extract readable text from this file (it may be a scanned image PDF).');
      }
      setNotesText(text);
      setUploadedFileName(
        pageCount ? `${file.name} (${pageCount} pages extracted)` : file.name
      );
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Failed to read file.');
    } finally {
      setIsExtracting(false);
      e.target.value = '';
    }
  };

  const handleGenerate = async () => {
    setAiError(null);
    setSavedBanner(null);
    if (!settings.geminiApiKey.trim()) {
      setAiError('No Gemini API key configured yet. Add one in Settings first.');
      return;
    }

    setIsGenerating(true);
    try {
      const { questions: generated } = await generateMCQsWithGemini({
        apiKey: settings.geminiApiKey,
        model: settings.geminiModel,
        sourceText: notesText,
        category: aiCategory,
        topic: aiTopic,
        count: aiCount,
      });
      setGeneratedPreview(generated);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Failed to generate MCQs.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveGenerated = () => {
    if (generatedPreview.length === 0) return;
    const added = onAddQuestions(generatedPreview, false);
    setSavedBanner(`Saved ${added} generated MCQs into "${aiCategory}" offline bank.`);
    setGeneratedPreview([]);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Import &amp; AI Generator</h1>
          <p className="text-sm text-slate-500">
            Load zero-cost offline JSON banks or turn PDF/TXT lecture notes into structured MCQs.
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportQuestionsAsJson(questions)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
        >
          <Download className="h-4 w-4" />
          Export Bank ({questions.length} JSON)
        </button>
      </div>

      {/* Mode Switch */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-slate-100 p-1.5">
        <button
          type="button"
          onClick={() => setSubTab('json')}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            subTab === 'json'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileJson className="h-4 w-4 text-indigo-600" />
          Import JSON Bank
        </button>
        <button
          type="button"
          onClick={() => setSubTab('ai')}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            subTab === 'ai'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Sparkles className="h-4 w-4 text-emerald-600" />
          Generate from PDF / Notes
        </button>
      </div>

      {subTab === 'json' ? (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Upload or Paste JSON</h2>
                <p className="text-xs text-slate-500">
                  Strictly validated against the MyExam MCQ schema (including Ollama script outputs).
                </p>
              </div>
              <input
                ref={jsonFileRef}
                type="file"
                accept=".json,application/json"
                onChange={handleJsonFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => jsonFileRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-600"
              >
                <Upload className="h-3.5 w-3.5" />
                Choose .json File
              </button>
            </div>

            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              rows={9}
              placeholder="Paste your JSON array here or upload a .json file..."
              className="mt-4 w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 font-mono text-xs text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={replaceExisting}
                  onChange={(e) => setReplaceExisting(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                Replace existing bank (unchecked = merge &amp; skip duplicate IDs)
              </label>

              <button
                type="button"
                onClick={handleValidateAndImport}
                disabled={!jsonInput.trim()}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Validate &amp; Import
              </button>
            </div>

            {jsonMessage && (
              <div
                className={`mt-4 rounded-xl border p-4 text-sm ${
                  jsonMessage.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-rose-200 bg-rose-50 text-rose-900'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {jsonMessage.type === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-rose-600" />
                  )}
                  <span>{jsonMessage.title}</span>
                </div>
                {jsonMessage.details && jsonMessage.details.length > 0 && (
                  <ul className="mt-2 list-inside list-disc space-y-1 text-xs">
                    {jsonMessage.details.map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Schema Reference */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Required Academy School JSON Schema
            </h3>
            <pre className="mt-2.5 overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
              {SCHEMA_EXAMPLE}
            </pre>
            <p className="mt-2.5 text-xs text-slate-500">
              Tip: You can generate zero-cost offline banks from your folders using{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">
                python scripts/generate_mcqs_ollama.py --root &quot;path/to/notes&quot;
              </code>
              .
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {!settings.geminiApiKey.trim() && (
            <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5 text-sm text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="font-semibold">Gemini API key required for in-app generation</p>
                  <p className="text-xs text-amber-800">
                    Your key is stored locally in your browser only — never sent anywhere except Google Gemini API.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenSettings}
                className="shrink-0 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-500"
              >
                Add API Key
              </button>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Target Category
                </label>
                <select
                  value={aiCategory}
                  onChange={(e) => setAiCategory(e.target.value as MCQCategory)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                >
                  {MCQ_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Topic (Optional)
                </label>
                <input
                  type="text"
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="e.g., Sorting, DBMS, LEGB"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Number of MCQs
                </label>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={aiCount}
                  onChange={(e) => setAiCount(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Source Notes (Upload PDF / TXT or Paste Text)
                </label>
                <input
                  ref={noteFileRef}
                  type="file"
                  accept=".pdf,.txt,.md,application/pdf,text/plain"
                  onChange={handleNotesFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => noteFileRef.current?.click()}
                  disabled={isExtracting}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  {isExtracting ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <FileText className="h-3.5 w-3.5" />
                  )}
                  {isExtracting ? 'Extracting...' : 'Upload PDF / TXT'}
                </button>
              </div>
              {uploadedFileName && (
                <p className="mb-2 text-xs font-medium text-emerald-700">
                  Loaded: {uploadedFileName}
                </p>
              )}
              <textarea
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                rows={8}
                placeholder="Paste notes from BPSC, PW Notes, ALGORITHAMS STET, IT 402, IGNOU, Learning Python, or Semester PDFs..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
              <p className="mt-1 text-right text-[11px] text-slate-400">
                {notesText.length.toLocaleString()} characters
                {notesText.length > 45000 ? ' (first 45,000 sent per batch)' : ''}
              </p>
            </div>

            {aiError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800">
                {aiError}
              </div>
            )}

            {savedBanner && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                {savedBanner}
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs text-slate-500">
                Model: <strong className="text-slate-700">{settings.geminiModel}</strong>
              </span>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating || notesText.trim().length < 40}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isGenerating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {isGenerating ? 'Generating MCQs...' : `Generate ${aiCount} MCQs`}
              </button>
            </div>
          </div>

          {/* Preview Generated */}
          {generatedPreview.length > 0 && (
            <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Generated {generatedPreview.length} MCQs Ready to Save
                  </h3>
                  <p className="text-xs text-slate-500">
                    Validated against the strict MyExam JSON schema.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => exportQuestionsAsJson(generatedPreview, `${aiCategory.toLowerCase().replace(/\s+/g, '_')}_mcqs.json`)}
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Download JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveGenerated}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                  >
                    Save to Offline Bank
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {generatedPreview.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm"
                  >
                    <p className="font-semibold text-slate-900">
                      {idx + 1}. {q.question}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{q.topic}</p>
                    <ul className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
                      {q.options.map((opt, oi) => (
                        <li
                          key={oi}
                          className={
                            oi === q.correctIndex
                              ? 'font-semibold text-emerald-700'
                              : 'text-slate-600'
                          }
                        >
                          {['A', 'B', 'C', 'D'][oi]}. {opt}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-xs text-slate-700">
                      <strong>Why:</strong> {q.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
