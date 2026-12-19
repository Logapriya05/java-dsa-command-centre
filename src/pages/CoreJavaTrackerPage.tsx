import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee } from 'lucide-react';
import { ROADMAP_DAYS } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import type { CoreJavaTopicStatus } from '../types/progress';
import { getDayCompletion, getDayProgress } from '../utils/progressCalculations';
import { StatusBadge } from '../components/Badges';
import { ProgressBar } from '../components/ProgressBar';

const TOPIC_STATUSES: CoreJavaTopicStatus[] = [
  'Not started',
  'Learning',
  'Practised',
  'Completed',
  'Needs revision',
];

export const CoreJavaTrackerPage: React.FC = () => {
  const { state, toggleChecklistItem, setCoreJavaSubtopicStatus } = useProgress();

  const coreJavaDays = useMemo(
    () => ROADMAP_DAYS.filter((d) => d.type === 'core-java' && d.coreJava),
    []
  );

  const overall = useMemo(() => {
    let completed = 0;
    let total = 0;
    for (const d of coreJavaDays) {
      const comp = getDayCompletion(d, state);
      completed += comp.completedUnits;
      total += comp.totalUnits;
    }
    return {
      completed,
      total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [coreJavaDays, state]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-purple-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-purple-900/50 dark:bg-slate-900">
        <div>
          <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
            <Coffee className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Core Java Foundation · 19–22 December 2026 (4 Days)
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Core Java Foundation Tracker</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track each Java topic independently (Not started, Learning, Practised, Completed, Needs revision).
          </p>
        </div>

        <div className="w-full sm:w-64">
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span>Foundation Completion</span>
            <span className="tabular-nums font-semibold">
              {overall.completed}/{overall.total} ({overall.percentage}%)
            </span>
          </div>
          <ProgressBar value={overall.percentage} colorClass="bg-purple-600 dark:bg-purple-500" />
        </div>
      </div>

      <div className="space-y-5">
        {coreJavaDays.map((day) => {
          const cj = day.coreJava!;
          const dayState = getDayProgress(state, day.prepDay);
          const comp = getDayCompletion(day, state);

          return (
            <div
              key={day.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                <div>
                  <span className="font-mono text-xs font-semibold text-purple-600 dark:text-purple-400">
                    PREP DAY {String(day.prepDay).padStart(2, '0')} · {day.fullDateDisplay} ({day.weekday})
                  </span>
                  <h2 className="mt-1 text-lg font-semibold">{day.topic}</h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{cj.requiredOutcomes}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-36">
                    <ProgressBar
                      value={comp.percentage}
                      colorClass="bg-purple-600 dark:bg-purple-500"
                      showLabel
                    />
                  </div>
                  <Link
                    to={`/day/${day.prepDay}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <span>Workspace</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Subtopics ({cj.subtopics.filter((s) => dayState.coreJavaSubtopicStatuses[s.id] === 'Completed').length}/{cj.subtopics.length} completed)
                  </h3>
                  {cj.subtopics.map((sub) => {
                    const status = dayState.coreJavaSubtopicStatuses[sub.id] ?? 'Not started';
                    return (
                      <div
                        key={sub.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 p-2.5 text-xs dark:border-slate-800"
                      >
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {sub.title}
                        </span>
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
                            {TOPIC_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Java Exercises
                    </h3>
                    <div className="space-y-1.5">
                      {cj.exercises.map((ex) => {
                        const checked = Boolean(dayState.items[ex.id]);
                        return (
                          <label
                            key={ex.id}
                            className="flex items-start gap-2 rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 py-2 text-xs cursor-pointer dark:border-slate-800 dark:bg-slate-800/40"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklistItem(day.prepDay, ex.id)}
                              className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-purple-600"
                            />
                            <span className={checked ? 'line-through text-slate-400' : ''}>
                              {ex.text}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Daily Checklist
                    </h3>
                    <div className="space-y-1.5">
                      {cj.checklist.map((chk) => {
                        const checked = Boolean(dayState.items[chk.id]);
                        return (
                          <label
                            key={chk.id}
                            className="flex items-start gap-2 rounded-lg border border-slate-100 px-2.5 py-2 text-xs cursor-pointer dark:border-slate-800"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklistItem(day.prepDay, chk.id)}
                              className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-emerald-600"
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
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
