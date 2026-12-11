import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Moon,
  RotateCcw,
  Sun,
  Upload,
} from 'lucide-react';
import { ROADMAP_METADATA, ROADMAP_VALIDATION } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';

function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const SettingsPage: React.FC = () => {
  const { state, setTheme, exportJson, importJson, exportCsv, resetProgress } = useProgress();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importFeedback, setImportFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importJson(text);
    if (res.ok) {
      setImportFeedback({ ok: true, msg: 'Progress backup imported successfully.' });
    } else {
      setImportFeedback({ ok: false, msg: res.error ?? 'Invalid JSON file.' });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings &amp; Data Management</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Manage theme, export/import your local progress, or inspect roadmap validation.
        </p>
      </div>

      {/* Appearance & Data Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold">Appearance</h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium ${
                state.theme === 'light'
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Sun className="h-4 w-4" />
              Light Theme (Default)
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium ${
                state.theme === 'dark'
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Moon className="h-4 w-4" />
              Dark Theme
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold">Backup, Export &amp; Reset</h2>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() =>
                downloadTextFile(
                  `java-dsa-progress-${new Date().toISOString().slice(0, 10)}.json`,
                  exportJson(),
                  'application/json'
                )
              }
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Download className="h-4 w-4" />
              Export Progress (JSON)
            </button>

            <button
              type="button"
              onClick={() =>
                downloadTextFile(
                  `java-dsa-problem-bank-${new Date().toISOString().slice(0, 10)}.csv`,
                  exportCsv(),
                  'text/csv'
                )
              }
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <FileSpreadsheet className="h-4 w-4" />
              Export Problem Bank (CSV)
            </button>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Upload className="h-4 w-4" />
              Import Progress (JSON)
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </label>
          </div>

          {importFeedback && (
            <div
              className={`rounded-lg px-3 py-2 text-xs font-medium ${
                importFeedback.ok
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
              }`}
            >
              {importFeedback.msg}
            </div>
          )}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset All Progress
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 dark:border-rose-900/50 dark:bg-rose-950/30">
                <AlertTriangle className="h-4 w-4 text-rose-600" />
                <span className="text-xs font-medium text-rose-700 dark:text-rose-300">
                  Clear all saved problem statuses, checklists, and notes?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-md bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-500"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Roadmap Metadata & Validation */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold">Roadmap Metadata &amp; Integrity Validation</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {ROADMAP_METADATA.title} · {ROADMAP_METADATA.schedule}
            </p>
          </div>
          {ROADMAP_VALIDATION.isValidStructure && ROADMAP_VALIDATION.warnings.length === 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              100% Validated
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
              <AlertTriangle className="h-3.5 w-3.5" />
              Warnings Present
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="text-[11px] text-slate-500">Total Days</div>
            <div className="mt-0.5 text-lg font-bold tabular-nums">
              {ROADMAP_VALIDATION.totalDays} ({ROADMAP_VALIDATION.coreJavaDays} Java +{' '}
              {ROADMAP_VALIDATION.dsaDays} DSA)
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="text-[11px] text-slate-500">Assigned Slots</div>
            <div className="mt-0.5 text-lg font-bold tabular-nums">
              {ROADMAP_VALIDATION.totalAssignments} ({ROADMAP_VALIDATION.activeSolveCount} +{' '}
              {ROADMAP_VALIDATION.approachBasedCount})
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="text-[11px] text-slate-500">Unique Canonical Titles</div>
            <div className="mt-0.5 text-lg font-bold tabular-nums">
              {ROADMAP_VALIDATION.uniqueCanonicalProblems}
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="text-[11px] text-slate-500">Difficulty (E / M / H)</div>
            <div className="mt-0.5 text-lg font-bold tabular-nums">
              {ROADMAP_VALIDATION.actualDifficulty.Easy} / {ROADMAP_VALIDATION.actualDifficulty.Medium} /{' '}
              {ROADMAP_VALIDATION.actualDifficulty.Hard}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
