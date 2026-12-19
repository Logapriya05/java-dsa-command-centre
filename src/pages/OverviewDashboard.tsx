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
import { ALL_PROBLEM_ASSIGNMENTS, ROADMAP_DAYS, ROADMAP_METADATA, ROADMAP_VALIDATION } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import {
  computeDashboardMetrics,
  getAssignmentProgress,
  getCurrentRoadmapDay,
  getDayProgress,
  isAssignmentCompleted,
} from '../utils/progressCalculations';
import { DifficultyBadge, PriorityBadge, StatusBadge, TrackBadge } from '../components/Badges';
import { ProgressBar } from '../components/ProgressBar';

export const OverviewDashboard: React.FC = () => {
  const { state, setCoreJavaSubtopicStatus } = useProgress();
  const metrics = useMemo(() => computeDashboardMetrics(state), [state]);
  const currentInfo = useMemo(() => getCurrentRoadmapDay(), []);
  const today = currentInfo.day;
  const todayState = getDayProgress(state, today.prepDay);

  const todayCompletion = useMemo(
    () => metrics.dayStats.find((d) => d.day.prepDay === today.prepDay)!,
    [metrics.dayStats, today.prepDay]
  );

  const upcomingDays = useMemo(
    () => ROADMAP_DAYS.filter((d) => d.prepDay > today.prepDay && d.prepDay <= today.prepDay + 5),
    [today.prepDay]
  );

  const difficultyChartData = useMemo(() => {
    const counts = {
      Easy: { solved: 0, total: ROADMAP_VALIDATION.difficultyCounts.Easy },
      Medium: { solved: 0, total: ROADMAP_VALIDATION.difficultyCounts.Medium },
      Hard: { solved: 0, total: ROADMAP_VALIDATION.difficultyCounts.Hard },
    };
    for (const a of ALL_PROBLEM_ASSIGNMENTS) {
      const prog = getAssignmentProgress(state, a);
      if (isAssignmentCompleted(prog, a.mode)) {
        counts[a.difficulty].solved++;
      }
    }
    return [
      { name: 'Easy', Solved: counts.Easy.solved, Pending: counts.Easy.total - counts.Easy.solved },
      { name: 'Medium', Solved: counts.Medium.solved, Pending: counts.Medium.total - counts.Medium.solved },
      { name: 'Hard', Solved: counts.Hard.solved, Pending: counts.Hard.total - counts.Hard.solved },
    ];
  }, [state]);

  const trackChartData = [
    { name: 'Core Java (4d)', completion: metrics.coreJavaCompletion, fill: '#9333ea' },
    { name: 'DSA (50d)', completion: metrics.dsaCompletion, fill: '#2563eb' },
    { name: 'Active Solve (400)', completion: metrics.activeSolveCompletion, fill: '#0284c7' },
    { name: 'Approach-Based (250)', completion: metrics.approachBasedCompletion, fill: '#0d9488' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <TrackBadge type={today.type} />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {ROADMAP_METADATA.schedule} · {currentInfo.statusLabel}
            </span>
          </div>
          <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
            Prep Day {String(today.prepDay).padStart(2, '0')}
            {today.dsaDay ? ` (DSA Day ${String(today.dsaDay).padStart(2, '0')})` : ''}: {today.topic}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {today.fullDateDisplay} ({today.weekday}) · {todayCompletion.completedUnits} of{' '}
            {todayCompletion.totalUnits} daily items completed ({todayCompletion.percentage}%)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to={`/day/${today.prepDay}`}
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
            <span>Full 54-Day Plan</span>
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              54-Day Journey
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
              DSA Assignments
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
            <span>{metrics.activeSolveCompleted}/400 Active</span>
            <span>{metrics.approachBasedCompleted}/250 Approach</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Phase Progress
            </span>
            <Layers className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="mt-3 space-y-2.5">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-purple-700 dark:text-purple-300">Core Java (19–22 Dec)</span>
                <span className="tabular-nums font-semibold">{metrics.coreJavaCompletion}%</span>
              </div>
              <ProgressBar value={metrics.coreJavaCompletion} colorClass="bg-purple-600 dark:bg-purple-500" heightClass="h-1.5" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-blue-700 dark:text-blue-300">DSA (23 Dec–10 Feb)</span>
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

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold">DSA Difficulty Distribution (650 Slots)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Solved vs. remaining across Easy (150), Medium (420), and Hard (80)
          </p>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={difficultyChartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="Solved" stackId="a" fill="#10b981" />
                <Bar dataKey="Pending" stackId="a" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold">Completion by Phase &amp; Mode</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Active Solve ({metrics.activeSolveCompleted}/400) vs Approach-Based ({metrics.approachBasedCompleted}/250)
          </p>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trackChartData} layout="vertical" margin={{ top: 8, right: 24, left: 28, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} unit="%" />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={130} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Bar dataKey="completion" radius={[0, 4, 4, 0]} barSize={22}>
                  {trackChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Today's Focus + Recent Activity + Upcoming */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold">
                Today&apos;s Focus — Prep Day {String(today.prepDay).padStart(2, '0')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{today.topic}</p>
            </div>
            <Link
              to={`/day/${today.prepDay}`}
              className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              Open workspace →
            </Link>
          </div>

          {today.type === 'core-java' && today.coreJava ? (
            <div className="space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-300 bg-purple-50/60 dark:bg-purple-950/30 rounded-lg p-3">
                <span className="font-semibold">Required outcomes:</span> {today.coreJava.requiredOutcomes}
              </p>
              <div className="space-y-2">
                {today.coreJava.subtopics.map((sub) => {
                  const status = todayState.coreJavaSubtopicStatuses[sub.id] ?? 'Not started';
                  return (
                    <div
                      key={sub.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 px-3 py-2 text-xs dark:border-slate-800"
                    >
                      <span className="font-medium text-slate-800 dark:text-slate-200">{sub.title}</span>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={status} />
                        <select
                          value={status}
                          aria-label={`Status for ${sub.title}`}
                          onChange={(e) =>
                            setCoreJavaSubtopicStatus(today.prepDay, sub.id, e.target.value as typeof status)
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
          ) : (
            today.dsa && (
              <div className="space-y-2">
                {today.dsa.activeSolve.slice(0, 8).map((a) => {
                  const prog = getAssignmentProgress(state, a);
                  return (
                    <Link
                      key={a.id}
                      to={`/day/${today.prepDay}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2 text-xs hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            isAssignmentCompleted(prog, 'Active solve')
                              ? 'text-emerald-500'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                        <span className="font-mono text-slate-400">#{a.dailySlot}</span>
                        <span className="font-medium truncate">{a.title}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <DifficultyBadge difficulty={a.difficulty} />
                        <PriorityBadge priority={a.priority} />
                        <StatusBadge status={prog.status} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold">Upcoming Days</h2>
              <Clock className="h-4 w-4 text-slate-400" />
            </div>
            <div className="space-y-2.5">
              {upcomingDays.map((d) => (
                <Link
                  key={d.prepDay}
                  to={`/day/${d.prepDay}`}
                  className="block rounded-lg border border-slate-100 p-2.5 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-slate-500">
                      Prep {String(d.prepDay).padStart(2, '0')}
                      {d.dsaDay ? ` · DSA ${String(d.dsaDay).padStart(2, '0')}` : ''} · {d.dateDisplay}
                    </span>
                    <TrackBadge type={d.type} />
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-900 dark:text-slate-100 line-clamp-1">
                    {d.topic}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold mb-3">Recent Activity</h2>
            {metrics.recentAssignments.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No assignment updates yet. Start tracking problems in Today&apos;s Workspace.
              </p>
            ) : (
              <div className="space-y-2">
                {metrics.recentAssignments.map((a) => {
                  const prog = getAssignmentProgress(state, a);
                  return (
                    <Link
                      key={a.id}
                      to={`/day/${a.prepDay}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 px-3 py-2 text-xs dark:border-slate-800"
                    >
                      <span className="font-medium truncate">{a.title}</span>
                      <StatusBadge status={prog.status} />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
