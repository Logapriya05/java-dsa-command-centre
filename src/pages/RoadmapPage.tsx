import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Search, ShieldCheck } from 'lucide-react';
import { ROADMAP_METADATA } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import { computeDashboardMetrics } from '../utils/progressCalculations';
import { TrackBadge } from '../components/Badges';
import { ProgressBar } from '../components/ProgressBar';

type RoadmapFilter = 'all' | 'core-java' | 'dsa' | 'completed' | 'in-progress' | 'not-started';

export const RoadmapPage: React.FC = () => {
  const { state, toggleCheckpoint } = useProgress();
  const [filter, setFilter] = useState<RoadmapFilter>('all');
  const [search, setSearch] = useState('');

  const metrics = useMemo(() => computeDashboardMetrics(state), [state]);

  const filteredDays = useMemo(() => {
    const q = search.trim().toLowerCase();
    return metrics.dayStats.filter((entry) => {
      if (filter === 'core-java' && entry.day.type !== 'core-java') return false;
      if (filter === 'dsa' && entry.day.type !== 'dsa') return false;
      if (filter === 'completed' && entry.status !== 'completed') return false;
      if (filter === 'in-progress' && entry.status !== 'in-progress') return false;
      if (filter === 'not-started' && entry.status !== 'not-started') return false;

      if (q) {
        const matchTopic = entry.day.topic.toLowerCase().includes(q);
        const matchDay = `day ${entry.day.dayNumber}`.includes(q) || String(entry.day.dayNumber) === q;
        const matchDate = entry.day.dateDisplay.toLowerCase().includes(q);
        return matchTopic || matchDay || matchDate;
      }
      return true;
    });
  }, [metrics.dayStats, filter, search]);

  const filterButtons: { id: RoadmapFilter; label: string }[] = [
    { id: 'all', label: 'All Days (50)' },
    { id: 'core-java', label: 'Core Java (6)' },
    { id: 'dsa', label: 'DSA (44)' },
    { id: 'completed', label: 'Completed' },
    { id: 'in-progress', label: 'In Progress' },
    { id: 'not-started', label: 'Not Started' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">50-Day Roadmap</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {ROADMAP_METADATA.schedule} · Click any day to open its daily learning workspace.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search day, date, or topic..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {filterButtons.map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setFilter(btn.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              filter === btn.id
                ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Timeline Grid */}
      {filteredDays.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          No roadmap days match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredDays.map(({ day, completedUnits, totalUnits, percentage, status }) => {
            const isCore = day.type === 'core-java';
            return (
              <Link
                key={day.dayNumber}
                to={`/day/${day.dayNumber}`}
                className={`group flex flex-col justify-between rounded-xl border bg-white p-5 shadow-xs transition-all hover:shadow-md dark:bg-slate-900 ${
                  isCore
                    ? 'border-purple-200/80 hover:border-purple-400 dark:border-purple-900/60 dark:hover:border-purple-700'
                    : 'border-slate-200 hover:border-blue-400 dark:border-slate-800 dark:hover:border-blue-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                      DAY {String(day.dayNumber).padStart(2, '0')} · {day.dateDisplay}
                    </span>
                    <TrackBadge type={day.type} />
                  </div>

                  <h2 className="mt-2.5 text-base font-semibold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                    {day.topic}
                  </h2>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {isCore && day.coreJava ? (
                      <>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {day.coreJava.learnInOrder.length} topics
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {day.coreJava.codingDrills.length} coding drills
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {day.coreJava.exitCriteria.length} exit criteria
                        </span>
                      </>
                    ) : (
                      day.dsa && (
                        <>
                          <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                            {day.dsa.activeSolve.length} Active Solve
                          </span>
                          <span className="rounded bg-teal-50 px-2 py-0.5 text-[11px] text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                            {day.dsa.approachBased.length} Approach-Based
                          </span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {day.dsa.dailyChecklist.length} checklist
                          </span>
                        </>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-400">
                      {status === 'completed' ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
                      )}
                      {status === 'completed'
                        ? 'Completed'
                        : status === 'in-progress'
                        ? 'In Progress'
                        : 'Not Started'}
                    </span>
                    <span className="tabular-nums text-slate-500 dark:text-slate-400">
                      {completedUnits}/{totalUnits} ({percentage}%)
                    </span>
                  </div>
                  <ProgressBar
                    value={percentage}
                    colorClass={
                      isCore
                        ? 'bg-purple-600 dark:bg-purple-500'
                        : 'bg-blue-600 dark:bg-blue-500'
                    }
                    heightClass="h-1.5"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Weekly Checkpoints & Quality Gates */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-base font-semibold">Weekly Checkpoints &amp; Quality Gates</h2>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {ROADMAP_METADATA.weeklyCheckpoints.map((cp) => {
            const done = Boolean(state.checkpoints[cp.afterDay]);
            return (
              <label
                key={cp.afterDay}
                className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/70 p-3.5 cursor-pointer hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800"
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => toggleCheckpoint(cp.afterDay)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600"
                />
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {cp.title}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {cp.requiredEvidence}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};
