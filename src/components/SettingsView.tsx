import { CheckCircle2, Download, Eye, EyeOff, KeyRound, RotateCcw, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { AVAILABLE_GEMINI_MODELS } from '../services/mcqGenerator';
import { exportQuestionsAsJson } from '../services/storage';
import type { AppSettings, MCQQuestion } from '../types/exam';

interface SettingsViewProps {
  settings: AppSettings;
  questions: MCQQuestion[];
  onSaveSettings: (next: AppSettings) => void;
  onResetAll: () => void;
}

export function SettingsView({
  settings,
  questions,
  onSaveSettings,
  onResetAll,
}: SettingsViewProps) {
  const [apiKey, setApiKey] = useState(settings.geminiApiKey);
  const [model, setModel] = useState(settings.geminiModel);
  const [showKey, setShowKey] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      geminiApiKey: apiKey.trim(),
      geminiModel: model,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings &amp; Local Storage</h1>
        <p className="text-sm text-slate-500">
          Configure your Gemini API key for in-app MCQ generation or back up your offline bank.
        </p>
      </div>

      {/* Gemini API Config */}
      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Gemini API Configuration</h2>
            <p className="text-xs text-slate-500">
              Used only when you click Generate in the Import &amp; AI tab. Stored exclusively in your browser’s localStorage.
            </p>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Gemini API Key
          </label>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Paste your Gemini API key (AIza...)"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 pr-11 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
            <button
              type="button"
              onClick={() => setShowKey((s) => !s)}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700"
              aria-label={showKey ? 'Hide key' : 'Show key'}
            >
              {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Gemini Model
          </label>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            {AVAILABLE_GEMINI_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Zero cloud tracking, no login, no ads
          </div>
          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Saved locally
              </span>
            )}
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Save Settings
            </button>
          </div>
        </div>
      </form>

      {/* Offline Backup & Reset */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900">Data Backup &amp; Reset</h2>
        <p className="text-xs text-slate-500">
          Export your question bank as a portable JSON file before switching browsers or clearing site data.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => exportQuestionsAsJson(questions)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Download className="h-4 w-4" />
            Export Question Bank ({questions.length} MCQs)
          </button>

          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  'Reset Academy School to default starter questions and clear all history, bookmarks, mistakes, and saved settings?'
                )
              ) {
                onResetAll();
                setApiKey('');
                setModel('gemini-helium');
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            <RotateCcw className="h-4 w-4" />
            Reset All Local Data
          </button>
        </div>
      </div>

      {/* Ollama offline note */}
      <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-slate-100">
        <h2 className="text-sm font-bold text-white">Zero-Cost Offline Generation with Ollama</h2>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
          To process your entire local study folder (<code className="text-indigo-300">BPSC/</code>,{' '}
          <code className="text-indigo-300">PW Notes/</code>,{' '}
          <code className="text-indigo-300">ALGORITHAMS STET/</code>,{' '}
          <code className="text-indigo-300">e-Books (Pdf)/</code>) for free without using API credits,
          run the included Python script:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-black/40 p-3.5 text-xs text-emerald-300">
          {`pip install pypdf requests
python scripts/generate_mcqs_ollama.py --root "D:/MyStudyNotes" --model gemma4:e4b --out ./output_banks`}
        </pre>
      </div>
    </div>
  );
}
