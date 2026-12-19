import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  Link2,
  PlusCircle,
  RotateCcw,
} from 'lucide-react';
import { ROADMAP_DAYS } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import type { ProblemAssignment } from '../types/roadmap';
import type {
  AssignmentStatus,
  AttemptType,
  CoreJavaTopicStatus,
  DailyStudyChecklist,
} from '../types/progress';
import {
  getAssignmentProgress,
  getDayCompletion,
  getDayProgress,
  getRelatedAssignments,
} from '../utils/progressCalculations';
import {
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

const AssignmentRow: React.FC<{ assignment: ProblemAssignment }> = ({ assignment }) => {
  const { state, updateAssignmentProgress } = useProgress();
  const [expanded, setExpanded] = useState(false);
  const prog = getAssignmentProgress(state, assignment);
  const related = useMemo(() => getRelatedAssignments(assignment), [assignment]);

  const handleStatusChange = (status: AssignmentStatus) => {
    const patch: Partial<typeof prog> = { status };
    if (status === 'Solved') {
      patch.codeImplemented = true;
      patch.approachUnderstood = true;
    } else if (status === 'Approach understood') {
      patch.approachUnderstood = true;
    } else if (status === 'Needs revision') {
      patch.needsRevision = true;
    }
    updateAssignmentProgress(assignment.id, patch);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white transition-colors dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-slate-400">
              Slot {assignment.dailySlot} · #{assignment.assignmentNumber}
            </span>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {assignment.title}
            </h4>
            <DifficultyBadge difficulty={assignment.difficulty} />
            <PriorityBadge priority={assignment.priority} />
            <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {assignment.topic}
            </span>
            {related.length > 0 && (
              <span
                className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                title={`Also assigned on: ${related.map((r) => `DSA Day ${r.dsaDay}`).join(', ')}`}
              >
                <Link2 className="h-3 w-3" />
                {related.length} linked
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={assignment.leetcodeSearchLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <span>LeetCode</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <StatusBadge status={prog.status} />

          <select
            value={prog.status}
            onChange={(e) => handleStatusChange(e.target.value as AssignmentStatus)}
            aria-label={`Status for ${assignment.title}`}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="Not started">Not started</option>
            <option value="In progress">In progress</option>
            <option value="Approach understood">Approach understood</option>
            <option value="Solved">Solved</option>
            <option value="Needs revision">Needs revision</option>
          </select>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <span>Workspace</span>
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50/60 p-4 space-y-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={prog.approachUnderstood}
                onChange={(e) =>
                  updateAssignmentProgress(assignment.id, { approachUnderstood: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-teal-600"
              />
              Approach Understood
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={prog.codeImplemented}
                onChange={(e) =>
                  updateAssignmentProgress(assignment.id, { codeImplemented: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-emerald-600"
              />
              Code Implemented
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={prog.edgeCasesReviewed}
                onChange={(e) =>
                  updateAssignmentProgress(assignment.id, { edgeCasesReviewed: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              Edge Cases Reviewed
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={prog.needsRevision}
                onChange={(e) =>
                  updateAssignmentProgress(assignment.id, { needsRevision: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300 text-rose-600"
              />
              <RotateCcw className="h-3.5 w-3.5 text-rose-500" />
              Flag for Revision
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Attempt Type</label>
              <select
                value={prog.attemptType}
                onChange={(e) =>
                  updateAssignmentProgress(assignment.id, {
                    attemptType: e.target.value as AttemptType,
                  })
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="none">Not recorded</option>
                <option value="independent">Independent</option>
                <option value="hint">With hint</option>
                <option value="editorial">Editorial / Guided</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Mastery Score (0–5)
              </label>
              <input
                type="number"
                min={0}
                max={5}
                value={prog.masteryScore}
                onChange={(e) =>
                  updateAssignmentProgress(assignment.id, {
                    masteryScore: Math.max(0, Math.min(5, Number(e.target.value) || 0)),
                  })
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Time Complexity
              </label>
              <input
                type="text"
                value={prog.timeComplexity}
                onChange={(e) =>
                  updateAssignmentProgress(assignment.id, { timeComplexity: e.target.value })
                }
                placeholder="e.g. O(n)"
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Space Complexity / Revisit
              </label>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={prog.spaceComplexity}
                  onChange={(e) =>
                    updateAssignmentProgress(assignment.id, { spaceComplexity: e.target.value })
                  }
                  placeholder="O(1)"
                  className="w-1/2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                />
                <input
                  type="date"
                  value={prog.revisitDate}
                  onChange={(e) =>
                    updateAssignmentProgress(assignment.id, { revisitDate: e.target.value })
                  }
                  className="w-1/2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Brute-Force &amp; Optimised Approach
              </label>
              <textarea
                rows={2}
                value={prog.optimisedApproach}
                onChange={(e) =>
                  updateAssignmentProgress(assignment.id, { optimisedApproach: e.target.value })
                }
                placeholder="State invariant, data structure, and why brute-force is slower..."
                className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Attempt Notes / Mistakes / Java Snippet
              </label>
              <textarea
                rows={2}
                value={prog.attemptNotes}
                onChange={(e) =>
                  updateAssignmentProgress(assignment.id, { attemptNotes: e.target.value })
                }
                placeholder="Edge cases, bugs encountered, or Java code link..."
                className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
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
  const {
    state,
    toggleChecklistItem,
    setCoreJavaSubtopicStatus,
    toggleStudyChecklist,
    updateDayNotes,
    addNote,
  } = useProgress();
  const [savedNotice, setSavedNotice] = useState(false);

  const num = Math.max(1, Math.min(54, Number(dayNumber) || 1));
  const day = ROADMAP_DAYS.find((d) => d.prepDay === num) ?? ROADMAP_DAYS[0];
  const dayState = getDayProgress(state, day.prepDay);
  const completion = getDayCompletion(day, state);

  const handleSaveToJournal = () => {
    const content = [dayState.conceptNotes, dayState.dailyNotes, dayState.reflection]
      .filter(Boolean)
      .join('\n\n---\n\n');
    if (!content.trim()) return;
    addNote({
      title: `Prep Day ${String(day.prepDay).padStart(2, '0')} — ${day.topic}`,
      category: day.type === 'core-java' ? 'java' : 'daily-reflection',
      prepDay: day.prepDay,
      content,
      tags: [day.type, `day-${day.prepDay}`],
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={day.prepDay <= 1}
              onClick={() => navigate(`/day/${day.prepDay - 1}`)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>
            <select
              value={day.prepDay}
              onChange={(e) => navigate(`/day/${e.target.value}`)}
              aria-label="Jump to prep day"
              className="max-w-xs sm:max-w-md rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {ROADMAP_DAYS.map((d) => (
                <option key={d.prepDay} value={d.prepDay}>
                  Prep {String(d.prepDay).padStart(2, '0')}
                  {d.dsaDay ? ` (DSA ${String(d.dsaDay).padStart(2, '0')})` : ' (Java)'} — {d.dateDisplay}: {d.topic}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={day.prepDay >= 54}
              onClick={() => navigate(`/day/${day.prepDay + 1}`)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <TrackBadge type={day.type} />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Prep Day {String(day.prepDay).padStart(2, '0')} of 54
              {day.dsaDay ? ` · DSA Day ${String(day.dsaDay).padStart(2, '0')} of 50` : ' · Core Java Foundation'} ·{' '}
              {day.fullDateDisplay} ({day.weekday})
            </div>
            <h1 className="mt-1.5 text-xl font-bold tracking-tight sm:text-2xl">{day.topic}</h1>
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
      </div>

      {/* Core Java Day */}
      {day.type === 'core-java' && day.coreJava && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-purple-700 dark:text-purple-300">
              Foundation Topics
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{day.coreJava.focus}</p>
            <div className="space-y-2">
              {day.coreJava.subtopics.map((sub) => {
                const status = dayState.coreJavaSubtopicStatuses[sub.id] ?? 'Not started';
                return (
                  <div
                    key={sub.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 p-2.5 text-xs dark:border-slate-800"
                  >
                    <span className="font-medium">{sub.title}</span>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={status} />
                      <select
                        value={status}
                        aria-label={`Status for ${sub.title}`}
                        onChange={(e) =>
                          setCoreJavaSubtopicStatus(
                            day.prepDay,
                            sub.id,
                            e.target.value as CoreJavaTopicStatus
                          )
                        }
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] dark:border-slate-700 dark:bg-slate-800"
                      >
                        <option value="Not started">Not started</option>
                        <option value="Learning">Learning</option>
                        <option value="Practised">Practised</option>
                        <option value="Completed">Completed</option>
                        <option value="Needs revision">Needs revision</option>
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-semibold mb-3">Java Exercises</h2>
              <div className="space-y-2">
                {day.coreJava.exercises.map((ex) => {
                  const checked = Boolean(dayState.items[ex.id]);
                  return (
                    <label
                      key={ex.id}
                      className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-sm cursor-pointer dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklistItem(day.prepDay, ex.id)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-purple-600"
                      />
                      <span className={checked ? 'line-through text-slate-400' : ''}>{ex.text}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-semibold mb-3">Assessment &amp; Exit Checklist</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                Target: {day.coreJava.assessmentPrompt}
              </p>
              <div className="space-y-2">
                {day.coreJava.checklist.map((chk) => {
                  const checked = Boolean(dayState.items[chk.id]);
                  return (
                    <label
                      key={chk.id}
                      className="flex items-center gap-3 rounded-lg border border-slate-100 p-2.5 text-xs cursor-pointer dark:border-slate-800"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklistItem(day.prepDay, chk.id)}
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                      />
                      <span className={checked ? 'line-through text-slate-400' : ''}>{chk.text}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DSA Day */}
      {day.type === 'dsa' && day.dsa && (
        <div className="space-y-6">
          <div className="space-y-3">
            <div>
              <h2 className="text-base font-semibold text-blue-700 dark:text-blue-300">
                Active Solve — Slots 1–8 ({day.dsa.activeSolve.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Slots 1–3 Must solve · Slots 4–6 Need to solve · Slots 7–8 Should solve
              </p>
            </div>
            <div className="space-y-2.5">
              {day.dsa.activeSolve.map((a) => (
                <AssignmentRow key={a.id} assignment={a} />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h2 className="text-base font-semibold text-teal-700 dark:text-teal-300">
                Approach-Based — Slots 9–13 ({day.dsa.approachBased.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Slots 9–10 Must see approach · Slots 11–12 Should see approach · Slot 13 Stretch
              </p>
            </div>
            <div className="space-y-2.5">
              {day.dsa.approachBased.map((a) => (
                <AssignmentRow key={a.id} assignment={a} />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold mb-3">DSA Daily Checklist</h2>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {day.dsa.dailyChecklist.map((chk) => {
                const checked = Boolean(dayState.items[chk.id]);
                return (
                  <label
                    key={chk.id}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-100 p-3 text-xs cursor-pointer dark:border-slate-800"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleChecklistItem(day.prepDay, chk.id)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600"
                    />
                    <span className={checked ? 'line-through text-slate-400' : ''}>{chk.text}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Study Checklist & Notes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold mb-3">Study Checklist</h2>
          <div className="space-y-2">
            {STUDY_CHECKLIST_LABELS.map(({ key, label }) => (
              <label
                key={key}
                className="flex items-center gap-2.5 rounded-lg border border-slate-100 px-3 py-2 text-xs font-medium cursor-pointer dark:border-slate-800"
              >
                <input
                  type="checkbox"
                  checked={dayState.studyChecklist[key]}
                  onChange={() => toggleStudyChecklist(day.prepDay, key)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Concept Notes &amp; Daily Reflection</h2>
            <button
              type="button"
              onClick={handleSaveToJournal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>{savedNotice ? 'Saved to Journal!' : 'Save to Notes Journal'}</span>
            </button>
          </div>
          <textarea
            rows={3}
            value={dayState.conceptNotes}
            onChange={(e) => updateDayNotes(day.prepDay, { conceptNotes: e.target.value })}
            placeholder="Concept notes, patterns, or Java implementation details..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800/40"
          />
          <textarea
            rows={2}
            value={dayState.reflection}
            onChange={(e) => updateDayNotes(day.prepDay, { reflection: e.target.value })}
            placeholder="Daily reflection, mistakes, and items to revisit..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800/40"
          />
        </div>
      </div>
    </div>
  );
};
