import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  ListChecks,
  RotateCcw,
  Target,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ALL_PROBLEM_ASSIGNMENTS, ROADMAP_DAYS, ROADMAP_VALIDATION } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import {
  computeDashboardMetrics,
  getCurrentRoadmapDay,
  getDayState,
  getProblemProgress,
  isProblemCompleted,
} from '../utils/progressCalculations';
import { DifficultyBadge, PriorityBadge, StatusBadge, TrackBadge } from '../components/Badges';
import { ProgressBar } from '../components/ProgressBar';

export const OverviewDashboard: React.FC = () => {
  const { state, toggleChecklistItem } = useProgress();
  const metrics = useMemo(() => computeDashboardMetrics(state), [state]);
  const currentInfo = useMemo(() => getCurrentRoadmapDay(), []);
  const today = currentInfo.day;
  const todayState = getDayState(state, today.dayNumber);

  const todayCompletion = useMemo(
    () => metrics.dayStats.find((d) => d.day.dayNumber === today.dayNumber)!,
    [metrics.dayStats, today.dayNumber]
  );

  const upcomingDays = useMemo(() => {
    return ROADMAP_DAYS.filter(
      (d) => d.dayNumber > today.dayNumber && d.dayNumber <= today.dayNumber + 5
    );
  }, [today.dayNumber]);

  const difficultyChartData = useMemo(() => {
    const counts = {
      Easy: { solved: 0, total: ROADMAP_VALIDATION.actualDifficulty.Easy },
      Medium: { solved: 0, total: ROADMAP_VALIDATION.actualDifficulty.Medium },
      Hard: { solved: 0, total: ROADMAP_VALIDATION.actualDifficulty.Hard },
    };
    for (const p of ALL_PROBLEM_ASSIGNMENTS) {
      const prog = getProblemProgress(state, p.id);
      if (isProblemCompleted(prog, p.track)) {
        counts[p.difficulty].solved++;
      }
    }
    return [
      {
        name: 'Easy',
        Solved: counts.Easy.solved,
        Pending: counts.Easy.total - counts.Easy.solved,
        Total: counts.Easy.total,
        color: '#10b981',
      },
      {
        name: 'Medium',
        Solved: counts.Medium.solved,
        Pending: counts.Medium.total - counts.Medium.solved,
        Total: counts.Medium.total,
        color: '#f59e0b',
      },
      {
        name: 'Hard',
        Solved: counts.Hard.solved,
        Pending: counts.Hard.total - counts.Hard.solved,
        Total: counts.Hard.total,
        color: '#f43f5e',
      },
    ];
  }, [state]);

  const trackChartData = [
    { name: 'Core Java', completion: metrics.coreJavaCompletion, fill: '#9333ea' },
    { name: 'DSA', completion: metrics.dsaCompletion, fill: '#2563eb' },
    { name: 'Active Solve', completion: metrics.activeSolveCompletion, fill: '#0284c7' },
    { name: 'Approach-Based', completion: metrics.approachBasedCompletion, fill: '#0d9488' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <TrackBadge type={today.type} />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              11 Dec 2026 – 29 Jan 2027 (50 Days)
            </span>
          </div>
          <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
            Day {String(today.dayNumber).padStart(2, '0')}: {today.topic}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {today.fullDateDisplay} ({today.weekday}) · {todayCompletion.completedUnits} of{' '}
            {todayCompletion.totalUnits} daily items completed ({todayCompletion.percentage}%)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to={`/day/${today.dayNumber}`}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xs hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <span>Open Today&apos;s Workspace</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Calendar className="h-4 w-4" />
            <span>Full 50-Day Plan</span>
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Roadmap Progress
            </span>
            <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold tabular-nums">{metrics.overallCompletion}%</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">overall</span>
          </div>
          <div className="mt-3">
            <ProgressBar value={metrics.overallCompletion} colorClass="bg-blue-600 dark:bg-blue-500" />
          </div>
          <div className="mt-2.5 flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{metrics.daysCompleted} days completed</span>
            <span>{metrics.daysRemaining} remaining</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Problem Assignments
            </span>
            <ListChecks className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold tabular-nums">{metrics.completedAssignments}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              / {metrics.totalAssignments} slots
            </span>
          </div>
          <div className="mt-3">
            <ProgressBar
              value={(metrics.completedAssignments / metrics.totalAssignments) * 100}
              colorClass="bg-emerald-600 dark:bg-emerald-500"
            />
          </div>
          <div className="mt-2.5 flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{metrics.pendingAssignments} pending</span>
            <span>{ROADMAP_VALIDATION.uniqueCanonicalProblems} unique titles</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Track Breakdown
            </span>
            <Layers className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="mt-3 space-y-2.5">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-purple-700 dark:text-purple-300">Core Java (Days 1–6)</span>
                <span className="tabular-nums font-semibold">{metrics.coreJavaCompletion}%</span>
              </div>
              <ProgressBar value={metrics.coreJavaCompletion} colorClass="bg-purple-600 dark:bg-purple-500" heightClass="h-1.5" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-blue-700 dark:text-blue-300">DSA (Days 7–50)</span>
                <span className="tabular-nums font-semibold">{metrics.dsaCompletion}%</span>
              </div>
              <ProgressBar value={metrics.dsaCompletion} colorClass="bg-blue-600 dark:bg-blue-500" heightClass="h-1.5" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Streak &amp; Revision
            </span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold tabular-nums">{metrics.currentStreak}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">day active streak</span>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/70">
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <RotateCcw className="h-3.5 w-3.5 text-rose-500" />
              Revision Backlog
            </span>
            <Link to="/revision" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
              {metrics.revisionBacklog} items
            </Link>
          </div>
        </div>
      </div>

      {/* Track Progress + Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold">DSA Difficulty Distribution (700 Slots)</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Solved vs. remaining across Easy (250), Medium (380), and Hard (70)
              </p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={difficultyChartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="Solved" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Pending" stackId="a" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold">Completion by Track</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Active Solve ({metrics.activeSolveCompleted}/350) vs Approach-Based ({metrics.approachBasedCompleted}/350)
              </p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trackChartData} layout="vertical" margin={{ top: 8, right: 24, left: 24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} unit="%" />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={105} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Bar dataKey="completion" radius={[0, 4, 4, 0]} barSize={24}>
                  {trackChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Today's Tasks & Upcoming Topics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold">
                Today&apos;s Tasks — Day {String(today.dayNumber).padStart(2, '0')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{today.topic}</p>
            </div>
            <Link
              to={`/day/${today.dayNumber}`}
              className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              View full workspace →
            </Link>
          </div>

          {today.type === 'core-java' && today.coreJava ? (
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-300 mb-2">
                  Required Coding Drills
                </h3>
                <div className="space-y-2">
                  {today.coreJava.codingDrills.map((drill) => {
                    const checked = Boolean(todayState.items[drill.id]);
                    return (
                      <label
                        key={drill.id}
                        className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2.5 text-sm cursor-pointer hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleChecklistItem(today.dayNumber, drill.id)}
                          className="h-4 w-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                        />
                        <span className={checked ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'}>
                          {drill.text}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Learn in Order ({today.coreJava.learnInOrder.filter((i) => todayState.items[i.id]).length}/{today.coreJava.learnInOrder.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {today.coreJava.learnInOrder.slice(0, 6).map((item) => {
                    const checked = Boolean(todayState.items[item.id]);
                    return (
                      <label
                        key={item.id}
                        className="flex items-start gap-2.5 rounded-lg border border-slate-100 px-3 py-2 text-xs cursor-pointer hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleChecklistItem(today.dayNumber, item.id)}
                          className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-purple-600"
                        />
                        <span className={checked ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}>
                          {item.text}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            today.dsa && (
              <div className="space-y-2.5">
                {today.dsa.activeSolve.map((prob) => {
                  const prog = getProblemProgress(state, prob.id);
                  return (
                    <Link
                      key={prob.id}
                      to={`/day/${today.dayNumber}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2.5 text-sm hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            isProblemCompleted(prog, 'active-solve')
                              ? 'text-emerald-500'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                        <span className="font-medium truncate">{prob.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DifficultyBadge difficulty={prob.difficulty} />
                        <PriorityBadge priority={prob.priority} />
                        <StatusBadge status={prog.status} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold">Upcoming Topics</h2>
            <Clock className="h-4 w-4 text-slate-400" />
          </div>
          <div className="space-y-3">
            {upcomingDays.map((d) => (
              <Link
                key={d.dayNumber}
                to={`/day/${d.dayNumber}`}
                className="block rounded-lg border border-slate-100 p-3 hover:border-slate-300 hover:bg-slate-50/70 transition-colors dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-800/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Day {String(d.dayNumber).padStart(2, '0')} · {d.dateDisplay}
                  </span>
                  <TrackBadge type={d.type} />
                </div>
                <div className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {d.topic}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
