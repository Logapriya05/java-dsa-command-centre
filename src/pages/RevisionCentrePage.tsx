import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, ExternalLink, RotateCcw } from 'lucide-react';
import { ALL_PROBLEM_ASSIGNMENTS, ROADMAP_VALIDATION } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import type { Difficulty, Priority } from '../types/roadmap';
import { getAssignmentProgress, isAssignmentInRevision } from '../utils/progressCalculations';
import { DifficultyBadge, PriorityBadge, StatusBadge } from '../components/Badges';

export const RevisionCentrePage: React.FC = () => {
  const { state, updateAssignmentProgress } = useProgress();
  const [topicFilter, setTopicFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all');

  const revisionItems = useMemo(() => {
    return ALL_PROBLEM_ASSIGNMENTS.filter((a) => {
      const prog = getAssignmentProgress(state, a);
      if (!isAssignmentInRevision(prog)) return false;
      if (topicFilter !== 'all' && a.topic !== topicFilter) return false;
      if (difficultyFilter !== 'all' && a.difficulty !== difficultyFilter) return false;
      if (priorityFilter !== 'all' && a.priority !== priorityFilter) return false;
      return true;
    });
  }, [state, topicFilter, difficultyFilter, priorityFilter]);

  const handleMarkRevised = (assignmentId: string, currentCount: number) => {
    updateAssignmentProgress(assignmentId, {
      needsRevision: false,
      status: 'Solved',
      codeImplemented: true,
      approachUnderstood: true,
      revisionCount: currentCount + 1,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Revision Centre</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Collects assignments marked Needs revision, In progress, or Approach understood without code implemented.
          </p>
        </div>
        <div className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
          {revisionItems.length} item{revisionItems.length === 1 ? '' : 's'} in queue
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-900">
        <select
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
          aria-label="Filter revision by topic"
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="all">All Topics</option>
          {ROADMAP_VALIDATION.uniqueTopics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value as 'all' | Difficulty)}
          aria-label="Filter revision by difficulty"
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="all">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value as 'all' | Priority)}
          aria-label="Filter revision by priority"
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="all">All Priorities</option>
          <option value="Must solve">Must solve</option>
          <option value="Need to solve">Need to solve</option>
          <option value="Should solve">Should solve</option>
          <option value="Must see approach">Must see approach</option>
          <option value="Should see approach">Should see approach</option>
          <option value="Stretch">Stretch</option>
        </select>
      </div>

      {/* Queue */}
      {revisionItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <RotateCcw className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600" />
          <h2 className="mt-3 text-sm font-semibold">Revision Queue is Empty</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Assignments flagged for revision or in progress will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {revisionItems.map((a) => {
            const prog = getAssignmentProgress(state, a);
            return (
              <div
                key={a.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/day/${a.prepDay}`}
                      className="font-mono text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      #{a.assignmentNumber} · DSA {String(a.dsaDay).padStart(2, '0')}
                    </Link>
                    <h3 className="text-sm font-semibold">{a.title}</h3>
                    <a
                      href={a.leetcodeSearchLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-blue-600"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <DifficultyBadge difficulty={a.difficulty} />
                    <PriorityBadge priority={a.priority} />
                    <StatusBadge status={prog.status} />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {a.topic} · Revised {prog.revisionCount} time{prog.revisionCount === 1 ? '' : 's'}
                    {prog.attemptNotes ? ` · Note: ${prog.attemptNotes}` : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="date"
                      value={prog.revisitDate}
                      onChange={(e) =>
                        updateAssignmentProgress(a.id, { revisitDate: e.target.value })
                      }
                      aria-label={`Revisit date for ${a.title}`}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => handleMarkRevised(a.id, prog.revisionCount)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-500"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mark Revised
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
