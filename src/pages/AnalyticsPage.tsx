import React, { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ALL_PROBLEM_ASSIGNMENTS, ROADMAP_VALIDATION } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import type { Priority } from '../types/roadmap';
import {
  computeDashboardMetrics,
  getAssignmentProgress,
  isAssignmentCompleted,
} from '../utils/progressCalculations';
import { ProgressBar } from '../components/ProgressBar';

const PRIORITIES: Priority[] = [
  'Must solve',
  'Need to solve',
  'Should solve',
  'Must see approach',
  'Should see approach',
  'Stretch',
];

export const AnalyticsPage: React.FC = () => {
  const { state } = useProgress();
  const metrics = useMemo(() => computeDashboardMetrics(state), [state]);

  const dailyTrendData = useMemo(
    () =>
      metrics.dayStats.map((d) => ({
        day: `P${d.day.prepDay}`,
        completion: d.percentage,
        topic: d.day.topic,
      })),
    [metrics.dayStats]
  );

  const priorityStats = useMemo(() => {
    return PRIORITIES.map((priority) => {
      const matching = ALL_PROBLEM_ASSIGNMENTS.filter((a) => a.priority === priority);
      const completed = matching.filter((a) =>
        isAssignmentCompleted(getAssignmentProgress(state, a), a.mode)
      ).length;
      return {
        priority,
        completed,
        total: matching.length,
        percentage: matching.length > 0 ? Math.round((completed / matching.length) * 100) : 0,
      };
    });
  }, [state]);

  const difficultyData = useMemo(() => {
    return (['Easy', 'Medium', 'Hard'] as const).map((diff) => {
      const matching = ALL_PROBLEM_ASSIGNMENTS.filter((a) => a.difficulty === diff);
      const completed = matching.filter((a) =>
        isAssignmentCompleted(getAssignmentProgress(state, a), a.mode)
      ).length;
      return {
        name: diff,
        Completed: completed,
        Remaining: matching.length - completed,
      };
    });
  }, [state]);

  const topicStats = useMemo(() => {
    return ROADMAP_VALIDATION.uniqueTopics.map((topic) => {
      const matching = ALL_PROBLEM_ASSIGNMENTS.filter((a) => a.topic === topic);
      const completed = matching.filter((a) =>
        isAssignmentCompleted(getAssignmentProgress(state, a), a.mode)
      ).length;
      return {
        topic,
        completed,
        total: matching.length,
        percentage: matching.length > 0 ? Math.round((completed / matching.length) * 100) : 0,
      };
    });
  }, [state]);

  const daysPieData = [
    { name: 'Completed', value: metrics.daysCompleted, color: '#10b981' },
    { name: 'Remaining', value: metrics.daysRemaining, color: '#cbd5e1' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analytics &amp; Performance</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Computed strictly from your saved 54-day roadmap and 650-assignment states.
        </p>
      </div>

      {/* Top Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">Overall 54-Day Progress</div>
          <div className="mt-1 text-2xl font-bold tabular-nums">{metrics.overallCompletion}%</div>
          <div className="mt-2">
            <ProgressBar value={metrics.overallCompletion} />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">Active Solve</div>
          <div className="mt-1 text-2xl font-bold tabular-nums">
            {metrics.activeSolveCompleted} / {metrics.activeSolveTotal}
          </div>
          <div className="mt-2">
            <ProgressBar value={metrics.activeSolveCompletion} colorClass="bg-blue-600" />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">Approach-Based</div>
          <div className="mt-1 text-2xl font-bold tabular-nums">
            {metrics.approachBasedCompleted} / {metrics.approachBasedTotal}
          </div>
          <div className="mt-2">
            <ProgressBar value={metrics.approachBasedCompletion} colorClass="bg-teal-600" />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">Revision Backlog</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-rose-600 dark:text-rose-400">
            {metrics.revisionBacklog}
          </div>
          <div className="mt-2 text-xs text-slate-500">assignments flagged for review</div>
        </div>
      </div>

      {/* Daily Trend + Days Pie */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold mb-1">Daily Completion Trend (54 Days)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Percentage completed per preparation day (P1–P54)
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyTrendData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} interval={5} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
                <Tooltip formatter={(v) => `${v}%`} />
                <Area
                  type="monotone"
                  dataKey="completion"
                  stroke="#2563eb"
                  fill="#3b82f6"
                  fillOpacity={0.18}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold mb-1">Days Completed vs Remaining</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            {metrics.daysCompleted} completed · {metrics.daysRemaining} remaining
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={daysPieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                >
                  {daysPieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Priority Breakdown & Difficulty */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold mb-4">Priority-Wise Completion</h2>
          <div className="space-y-3.5">
            {priorityStats.map((item) => (
              <div key={item.priority}>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span>{item.priority}</span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    {item.completed} / {item.total} ({item.percentage}%)
                  </span>
                </div>
                <ProgressBar value={item.percentage} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold mb-4">Difficulty-Wise Completion</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={difficultyData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="Completed" stackId="a" fill="#10b981" />
                <Bar dataKey="Remaining" stackId="a" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Topic-wise performance */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-semibold mb-4">Topic-Wise Performance (CSV Topics)</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {topicStats.map((t) => (
            <div key={t.topic} className="rounded-lg border border-slate-100 p-3 dark:border-slate-800">
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="truncate pr-2">{t.topic}</span>
                <span className="tabular-nums text-slate-500 shrink-0">
                  {t.completed}/{t.total} ({t.percentage}%)
                </span>
              </div>
              <ProgressBar value={t.percentage} heightClass="h-1.5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
