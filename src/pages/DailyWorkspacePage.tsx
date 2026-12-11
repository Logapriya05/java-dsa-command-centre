import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Info,
  Link2,
  PlusCircle,
  RotateCcw,
} from 'lucide-react';
import { ROADMAP_DAYS, ROADMAP_METADATA } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import type { ProblemAssignment } from '../types/roadmap';
import type { DailyStudyChecklist, ProblemConfidence, ProblemStatus } from '../types/progress';
import {
  getDayCompletion,
  getDayState,
  getProblemProgress,
  getRelatedAssignments,
} from '../utils/progressCalculations';
import {
  ConfidenceDot,
  DifficultyBadge,
  PriorityBadge,
  StatusBadge,
  TrackBadge,
} from '../components/Badges';
import { ProgressBar } from '../components/ProgressBar';

const STUDY_CHECKLIST_LABELS: { key: keyof DailyStudyChecklist; label: string }[] = [
  { key: 'conceptsStudied', label: 'Concepts studied' },
  { key: 'examplesPractised', label: 'Examples practised' },
  { key: 'problemsAttempted', label: 'Problems attempted' },
  { key: 'problemsCompleted', label: 'Problems completed' },
  { key: 'revisionCompleted', label: 'Revision completed' },
  { key: 'dailyAssessmentCompleted', label: 'Daily assessment completed' },
];

const ProblemRow: React.FC<{ problem: ProblemAssignment }> = ({ problem }) => {
  const { state, updateProblemProgress } = useProgress();
  const [expanded, setExpanded] = useState(false);
  const prog = getProblemProgress(state, problem.id);
  const related = useMemo(() => getRelatedAssignments(problem), [problem]);

  const handleStatusChange = (status: ProblemStatus) => {
    const patch: Partial<typeof prog> = { status };
    if (status === 'Solved') {
      patch.codeImplemented = true;
      patch.approachUnderstood = true;
    } else if (status === 'Approach Understood') {
      patch.approachUnderstood = true;
    } else if (status === 'Needs Revision') {
      patch.needsRevision = true;
    }
    updateProblemProgress(problem.id, patch);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white transition-colors dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-slate-400">#{problem.order}</span>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {problem.title}
            </h4>
            <DifficultyBadge difficulty={problem.difficulty} />
            <PriorityBadge priority={problem.priority} />
            {related.length > 0 && (
              <span
                className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                title={`Also assigned on: ${related.map((r) => `Day ${r.dayNumber} (${r.track})`).join(', ')}`}
              >
                <Link2 className="h-3 w-3" />
                {related.length} linked slot{related.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
          {problem.expectedOutput && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Expected: {problem.expectedOutput}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ConfidenceDot confidence={prog.confidence} />
          <StatusBadge status={prog.status} />
          <select
            value={prog.status}
            onChange={(e) => handleStatusChange(e.target.value as ProblemStatus)}
            aria-label={`Status for ${problem.title}`}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Approach Understood">Approach Understood</option>
            <option value="Solved">Solved</option>
            <option value="Needs Revision">Needs Revision</option>
          </select>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <span>Details</span>
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50/60 p-4 space-y-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={prog.approachUnderstood}
                onChange={(e) =>
                  updateProblemProgress(problem.id, { approachUnderstood: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-teal-600"
              />
              Approach Understood
            </label>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={prog.codeImplemented}
                onChange={(e) =>
                  updateProblemProgress(problem.id, { codeImplemented: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-emerald-600"
              />
              Code Implemented
            </label>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={prog.needsRevision}
                onChange={(e) =>
                  updateProblemProgress(problem.id, { needsRevision: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-rose-600"
              />
              <RotateCcw className="h-3.5 w-3.5 text-rose-500" />
              Needs Revision / Revisit
            </label>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">Confidence:</span>
              {(['green', 'yellow', 'red', 'none'] as ProblemConfidence[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => updateProblemProgress(problem.id, { confidence: c })}
                  className={`rounded-md px-2 py-1 text-xs font-medium capitalize border ${
                    prog.confidence === c
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {c === 'none' ? 'Clear' : c}
                </button>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs dark:border-slate-700 dark:bg-slate-900">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Linked assignments for &ldquo;{problem.canonicalTitle}&rdquo;:{' '}
              </span>
              {related.map((r, idx) => (
                <React.Fragment key={r.id}>
                  {idx > 0 && ', '}
                  <Link
                    to={`/day/${r.dayNumber}`}
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Day {r.dayNumber} ({r.track === 'active-solve' ? 'Active Solve' : 'Approach-Based'})
                  </Link>
                </React.Fragment>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Time &amp; Space Complexity
              </label>
              <input
                type="text"
                value={prog.complexity ?? ''}
                onChange={(e) =>
                  updateProblemProgress(problem.id, { complexity: e.target.value })
                }
                placeholder="e.g. O(n) time, O(1) space"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Approach, Edge Cases &amp; Mistake Notes
              </label>
              <textarea
                rows={2}
                value={prog.notes}
                onChange={(e) => updateProblemProgress(problem.id, { notes: e.target.value })}
                placeholder="Write invariant, dry-run, bug type, or one-line lesson..."
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const DailyWorkspacePage: React.FC = () => {
  const { dayNumber } = useParams<{ dayNumber: string }>();
  const navigate = useNavigate();
  const { state, toggleChecklistItem, toggleStudyChecklist, updateDayNotes, addNote } =
    useProgress();
  const [showProtocol, setShowProtocol] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const num = Math.max(1, Math.min(50, Number(dayNumber) || 1));
  const day = ROADMAP_DAYS.find((d) => d.dayNumber === num) ?? ROADMAP_DAYS[0];
  const dayState = getDayState(state, day.dayNumber);
  const completion = getDayCompletion(day, state);

  const handleSaveToJournal = () => {
    if (!dayState.dailyNotes.trim() && !dayState.reflection.trim()) return;
    addNote({
      title: `Day ${String(day.dayNumber).padStart(2, '0')} — ${day.topic}`,
      category: day.type === 'core-java' ? 'java-concept' : 'daily-reflection',
      dayNumber: day.dayNumber,
      content: [dayState.dailyNotes, dayState.reflection].filter(Boolean).join('\n\n---\n\n'),
      tags: [day.type, `day-${day.dayNumber}`],
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Navigation & Header */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={day.dayNumber <= 1}
              onClick={() => navigate(`/day/${day.dayNumber - 1}`)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>
            <select
              value={day.dayNumber}
              onChange={(e) => navigate(`/day/${e.target.value}`)}
              aria-label="Jump to roadmap day"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {ROADMAP_DAYS.map((d) => (
                <option key={d.dayNumber} value={d.dayNumber}>
                  Day {String(d.dayNumber).padStart(2, '0')} — {d.dateDisplay}: {d.topic}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={day.dayNumber >= 50}
              onClick={() => navigate(`/day/${day.dayNumber + 1}`)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowProtocol((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Info className="h-3.5 w-3.5" />
            <span>{showProtocol ? 'Hide' : 'Show'} Execution Protocol &amp; Java Rules</span>
          </button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <TrackBadge type={day.type} />
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {day.fullDateDisplay} ({day.weekday})
              </span>
            </div>
            <h1 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
              Day {String(day.dayNumber).padStart(2, '0')}: {day.topic}
            </h1>
          </div>
          <div className="w-full sm:w-56">
            <div className="flex justify-between text-xs font-medium mb-1">
              <span>Daily Progress</span>
              <span className="tabular-nums">
                {completion.completedUnits}/{completion.totalUnits} ({completion.percentage}%)
              </span>
            </div>
            <ProgressBar
              value={completion.percentage}
              colorClass={
                day.type === 'core-java'
                  ? 'bg-purple-600 dark:bg-purple-500'
                  : 'bg-blue-600 dark:bg-blue-500'
              }
            />
          </div>
        </div>

        {showProtocol && (
          <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 md:grid-cols-2 dark:border-slate-800">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Daily Execution Protocol
              </h3>
              <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600 dark:text-slate-400">
                {ROADMAP_METADATA.dailyExecutionProtocol.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Recommended Java Rules
              </h3>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-400">
                {ROADMAP_METADATA.javaImplementationRules.map((rule, i) => (
                  <li key={i}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Core Java Day Layout */}
      {day.type === 'core-java' && day.coreJava && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-purple-700 dark:text-purple-300 mb-3">
              Learn in This Order
            </h2>
            <div className="space-y-2">
              {day.coreJava.learnInOrder.map((item, idx) => {
                const checked = Boolean(dayState.items[item.id]);
                return (
                  <label
                    key={item.id}
                    className="flex items-start gap-3 rounded-lg border border-slate-100 p-2.5 text-sm cursor-pointer hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleChecklistItem(day.dayNumber, item.id)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-purple-600"
                    />
                    <span className={checked ? 'line-through text-slate-400' : ''}>
                      <span className="font-mono text-xs text-slate-400 mr-1.5">{idx + 1}.</span>
                      {item.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-semibold mb-3">Required Coding Drills</h2>
              <div className="space-y-2">
                {day.coreJava.codingDrills.map((drill) => {
                  const checked = Boolean(dayState.items[drill.id]);
                  return (
                    <label
                      key={drill.id}
                      className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-sm cursor-pointer hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklistItem(day.dayNumber, drill.id)}
                        className="h-4 w-4 rounded border-slate-300 text-purple-600"
                      />
                      <span className={checked ? 'line-through text-slate-400' : ''}>
                        {drill.text}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-semibold mb-3">Day-End Exit Criteria</h2>
              <div className="space-y-2">
                {day.coreJava.exitCriteria.map((crit) => {
                  const checked = Boolean(dayState.items[crit.id]);
                  return (
                    <label
                      key={crit.id}
                      className="flex items-center gap-3 rounded-lg border border-slate-100 p-2.5 text-sm cursor-pointer hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklistItem(day.dayNumber, crit.id)}
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                      />
                      <span className={checked ? 'line-through text-slate-400' : ''}>
                        {crit.text}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DSA Day Layout */}
      {day.type === 'dsa' && day.dsa && (
        <div className="space-y-6">
          {/* Concepts to Master */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold mb-3">Concepts to Master</h2>
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {day.dsa.conceptsToMaster.map((c, idx) => (
                <li
                  key={idx}
                  className="rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Active Solve Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-blue-700 dark:text-blue-300">
                  Active-Solve — Implement &amp; Submit ({day.dsa.activeSolve.length})
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Includes Must Solve, Need to Solve, and Should Solve assignments.
                </p>
              </div>
            </div>
            <div className="space-y-2.5">
              {day.dsa.activeSolve.map((p) => (
                <ProblemRow key={p.id} problem={p} />
              ))}
            </div>
          </div>

          {/* Approach-Based Section */}
          <div className="space-y-3">
            <div>
              <h2 className="text-base font-semibold text-teal-700 dark:text-teal-300">
                Approach-Based — Derive &amp; Dry-Run ({day.dsa.approachBased.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Includes Stretch, Good to Solve, and Good to Know assignments.
              </p>
            </div>
            <div className="space-y-2.5">
              {day.dsa.approachBased.map((p) => (
                <ProblemRow key={p.id} problem={p} />
              ))}
            </div>
          </div>

          {/* Roadmap Daily Completion Checklist */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold mb-3">Roadmap Daily Completion Checklist</h2>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {day.dsa.dailyChecklist.map((chk) => {
                const checked = Boolean(dayState.items[chk.id]);
                return (
                  <label
                    key={chk.id}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-100 p-3 text-xs cursor-pointer hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleChecklistItem(day.dayNumber, chk.id)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600"
                    />
                    <span className={checked ? 'line-through text-slate-400' : ''}>
                      {chk.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Study Checklist & Daily Notes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold mb-3">Daily Study Checklist</h2>
          <div className="space-y-2">
            {STUDY_CHECKLIST_LABELS.map(({ key, label }) => (
              <label
                key={key}
                className="flex items-center gap-2.5 rounded-lg border border-slate-100 px-3 py-2 text-xs font-medium cursor-pointer hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
              >
                <input
                  type="checkbox"
                  checked={dayState.studyChecklist[key]}
                  onChange={() => toggleStudyChecklist(day.dayNumber, key)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Daily Notes &amp; Reflection</h2>
            <button
              type="button"
              onClick={handleSaveToJournal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>{savedNotice ? 'Saved to Journal!' : 'Copy to Notes Journal'}</span>
            </button>
          </div>
          <textarea
            rows={4}
            value={dayState.dailyNotes}
            onChange={(e) => updateDayNotes(day.dayNumber, e.target.value)}
            placeholder="Summarize today's pattern, key Java concepts, or edge cases..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800/40"
          />
          <textarea
            rows={2}
            value={dayState.reflection}
            onChange={(e) => updateDayNotes(day.dayNumber, dayState.dailyNotes, e.target.value)}
            placeholder="End-of-day 20-minute closed-book recall & mistakes to revisit tomorrow..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800/40"
          />
        </div>
      </div>
    </div>
  );
};
