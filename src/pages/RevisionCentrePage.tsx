import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, RotateCcw } from 'lucide-react';
import { ALL_PROBLEM_ASSIGNMENTS } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import type { Difficulty, Priority } from '../types/roadmap';
import { getProblemProgress, isProblemInRevision } from '../utils/progressCalculations';
import { DifficultyBadge, PriorityBadge, StatusBadge } from '../components/Badges';

export const RevisionCentrePage: React.FC = () => {
  const { state, updateProblemProgress } = useProgress();
  const [topicFilter, setTopicFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all');

  const revisionItems = useMemo(() => {
    return ALL_PROBLEM_ASSIGNMENTS.filter((p) => {
      const prog = getProblemProgress(state, p.id);
      if (!isProblemInRevision(prog)) return false;
      if (topicFilter !== 'all' && p.topic !== topicFilter) return false;
      if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) return false;
      if (priorityFilter !== 'all' && p.priority !== priorityFilter) return false;
      return true;
    });
  }, [state, topicFilter, difficultyFilter, priorityFilter]);

  const availableTopics = useMemo(() => {
    const set = new Set<string>();
    for (const p of ALL_PROBLEM_ASSIGNMENTS) {
      if (isProblemInRevision(getProblemProgress(state, p.id))) {
        set.add(p.topic);
      }
    }
    return Array.from(set);
  }, [state]);

  const handleMarkRevised = (problemId: string, currentCount: number) => {
    updateProblemProgress(problemId, {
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
            Collects problems marked Needs Revision, Approach Understood without code, or In Progress for 3+ days.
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
          {availableTopics.map((t) => (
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
          <option value="Must Solve">Must Solve</option>
          <option value="Need to Solve">Need to Solve</option>
          <option value="Should Solve">Should Solve</option>
          <option value="Stretch">Stretch</option>
          <option value="Good to Solve">Good to Solve</option>
          <option value="Good to Know">Good to Know</option>
        </select>
      </div>

      {/* Queue */}
      {revisionItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <RotateCcw className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600" />
          <h2 className="mt-3 text-sm font-semibold">Revision Queue is Empty</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Problems flagged as &ldquo;Needs Revision&rdquo; or &ldquo;Approach Understood&rdquo; without code will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {revisionItems.map((p) => {
            const prog = getProblemProgress(state, p.id);
            return (
              <div
                key={p.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/day/${p.dayNumber}`}
                      className="font-mono text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Day {String(p.dayNumber).padStart(2, '0')}
                    </Link>
                    <h3 className="text-sm font-semibold">{p.title}</h3>
                    <DifficultyBadge difficulty={p.difficulty} />
                    <PriorityBadge priority={p.priority} />
                    <StatusBadge status={prog.status} />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {p.topic} · Revised {prog.revisionCount} time{prog.revisionCount === 1 ? '' : 's'}
                    {prog.notes ? ` · Note: ${prog.notes}` : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="date"
                      value={prog.nextRevisionDate ?? ''}
                      onChange={(e) =>
                        updateProblemProgress(p.id, { nextRevisionDate: e.target.value })
                      }
                      aria-label={`Next revision date for ${p.title}`}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => handleMarkRevised(p.id, prog.revisionCount)}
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
