import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee } from 'lucide-react';
import { ROADMAP_DAYS } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import { getDayCompletion, getDayState } from '../utils/progressCalculations';
import { ProgressBar } from '../components/ProgressBar';

export const CoreJavaTrackerPage: React.FC = () => {
  const { state, toggleChecklistItem } = useProgress();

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
            <span className="text-xs font-semibold uppercase tracking-wider">Part I · Days 1–6</span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Core Java Tracker</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track every Core Java topic, coding drill, and exit criterion from the roadmap.
          </p>
        </div>

        <div className="w-full sm:w-64">
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span>Core Java Completion</span>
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
          const dayState = getDayState(state, day.dayNumber);
          const comp = getDayCompletion(day, state);

          return (
            <div
              key={day.dayNumber}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                <div>
                  <span className="font-mono text-xs font-semibold text-purple-600 dark:text-purple-400">
                    DAY {String(day.dayNumber).padStart(2, '0')} · {day.fullDateDisplay}
                  </span>
                  <h2 className="mt-1 text-lg font-semibold">{day.topic}</h2>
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
                    to={`/day/${day.dayNumber}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <span>Workspace</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Subtopics ({cj.learnInOrder.filter((i) => dayState.items[i.id]).length}/{cj.learnInOrder.length})
                  </h3>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {cj.learnInOrder.map((item, idx) => {
                      const checked = Boolean(dayState.items[item.id]);
                      return (
                        <label
                          key={item.id}
                          className="flex items-start gap-2.5 rounded-lg border border-slate-100 p-2.5 text-xs cursor-pointer hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleChecklistItem(day.dayNumber, item.id)}
                            className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-purple-600"
                          />
                          <span className={checked ? 'line-through text-slate-400' : ''}>
                            {idx + 1}. {item.text}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Coding Drills
                    </h3>
                    <div className="space-y-1.5">
                      {cj.codingDrills.map((drill) => {
                        const checked = Boolean(dayState.items[drill.id]);
                        return (
                          <label
                            key={drill.id}
                            className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 py-2 text-xs cursor-pointer dark:border-slate-800 dark:bg-slate-800/40"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklistItem(day.dayNumber, drill.id)}
                              className="h-3.5 w-3.5 rounded border-slate-300 text-purple-600"
                            />
                            <span className={checked ? 'line-through text-slate-400' : ''}>
                              {drill.text}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Exit Criteria
                    </h3>
                    <div className="space-y-1.5">
                      {cj.exitCriteria.map((crit) => {
                        const checked = Boolean(dayState.items[crit.id]);
                        return (
                          <label
                            key={crit.id}
                            className="flex items-center gap-2 rounded-lg border border-slate-100 px-2.5 py-2 text-xs cursor-pointer dark:border-slate-800"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklistItem(day.dayNumber, crit.id)}
                              className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600"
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
            </div>
          );
        })}
      </div>
    </div>
  );
};
