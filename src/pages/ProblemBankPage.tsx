import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, ExternalLink, Link2, Search } from 'lucide-react';
import { ALL_PROBLEM_ASSIGNMENTS, ROADMAP_DAYS, ROADMAP_VALIDATION } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import type { AssignmentMode, Difficulty, Priority } from '../types/roadmap';
import type { AssignmentStatus } from '../types/progress';
import { getAssignmentProgress } from '../utils/progressCalculations';
import { DifficultyBadge, PriorityBadge, StatusBadge } from '../components/Badges';

type SortField = 'sequence' | 'difficulty' | 'priority' | 'status';

const DIFFICULTY_RANK: Record<Difficulty, number> = { Easy: 1, Medium: 2, Hard: 3 };
const PRIORITY_RANK: Record<Priority, number> = {
  'Must solve': 1,
  'Need to solve': 2,
  'Should solve': 3,
  'Must see approach': 4,
  'Should see approach': 5,
  Stretch: 6,
};
const STATUS_RANK: Record<AssignmentStatus, number> = {
  'Needs revision': 1,
  'In progress': 2,
  'Not started': 3,
  'Approach understood': 4,
  Solved: 5,
};

const PAGE_SIZE = 50;

export const ProblemBankPage: React.FC = () => {
  const { state, updateAssignmentProgress } = useProgress();
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all');
  const [modeFilter, setModeFilter] = useState<'all' | AssignmentMode>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AssignmentStatus>('all');
  const [dsaDayFilter, setDsaDayFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortField>('sequence');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);

  const dsaDays = useMemo(() => ROADMAP_DAYS.filter((d) => d.type === 'dsa'), []);

  const canonicalCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const a of ALL_PROBLEM_ASSIGNMENTS) {
      const k = a.canonicalTitle.toLowerCase();
      map.set(k, (map.get(k) ?? 0) + 1);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = ALL_PROBLEM_ASSIGNMENTS.filter((a) => {
      if (q && !a.title.toLowerCase().includes(q) && !a.canonicalTitle.toLowerCase().includes(q)) {
        return false;
      }
      if (topicFilter !== 'all' && a.topic !== topicFilter) return false;
      if (difficultyFilter !== 'all' && a.difficulty !== difficultyFilter) return false;
      if (priorityFilter !== 'all' && a.priority !== priorityFilter) return false;
      if (modeFilter !== 'all' && a.mode !== modeFilter) return false;
      if (dsaDayFilter !== 'all' && a.dsaDay !== Number(dsaDayFilter)) return false;

      const prog = getAssignmentProgress(state, a);
      if (statusFilter !== 'all' && prog.status !== statusFilter) return false;

      return true;
    });

    list.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'sequence') {
        cmp = a.assignmentNumber - b.assignmentNumber;
      } else if (sortBy === 'difficulty') {
        cmp = DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
      } else if (sortBy === 'priority') {
        cmp = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      } else if (sortBy === 'status') {
        const sa = getAssignmentProgress(state, a).status;
        const sb = getAssignmentProgress(state, b).status;
        cmp = STATUS_RANK[sa] - STATUS_RANK[sb];
      }
      return sortAsc ? cmp : -cmp;
    });

    return list;
  }, [
    search,
    topicFilter,
    difficultyFilter,
    priorityFilter,
    modeFilter,
    statusFilter,
    dsaDayFilter,
    sortBy,
    sortAsc,
    state,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortAsc((v) => !v);
    } else {
      setSortBy(field);
      setSortAsc(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">DSA Problem Bank (650 Assignments)</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            400 Active solve + 250 Approach-based across 50 DSA days (13 slots/day).
          </p>
        </div>
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Showing {filtered.length} of {ALL_PROBLEM_ASSIGNMENTS.length} assignments
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search problem title..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <select
            value={topicFilter}
            onChange={(e) => {
              setTopicFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by topic"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All Topics ({ROADMAP_VALIDATION.uniqueTopics.length})</option>
            {ROADMAP_VALIDATION.uniqueTopics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={modeFilter}
            onChange={(e) => {
              setModeFilter(e.target.value as 'all' | AssignmentMode);
              setPage(1);
            }}
            aria-label="Filter by mode"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All Modes (Active + Approach)</option>
            <option value="Active solve">Active solve (400)</option>
            <option value="Approach-based">Approach-based (250)</option>
          </select>

          <select
            value={dsaDayFilter}
            onChange={(e) => {
              setDsaDayFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by DSA day"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All DSA Days (1–50)</option>
            {dsaDays.map((d) => (
              <option key={d.prepDay} value={d.dsaDay}>
                DSA Day {String(d.dsaDay).padStart(2, '0')} ({d.dateDisplay}) — {d.topic}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <select
            value={difficultyFilter}
            onChange={(e) => {
              setDifficultyFilter(e.target.value as 'all' | Difficulty);
              setPage(1);
            }}
            aria-label="Filter by difficulty"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All Difficulties</option>
            <option value="Easy">Easy (150)</option>
            <option value="Medium">Medium (420)</option>
            <option value="Hard">Hard (80)</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value as 'all' | Priority);
              setPage(1);
            }}
            aria-label="Filter by priority"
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

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'all' | AssignmentStatus);
              setPage(1);
            }}
            aria-label="Filter by status"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All Statuses</option>
            <option value="Not started">Not started</option>
            <option value="In progress">In progress</option>
            <option value="Approach understood">Approach understood</option>
            <option value="Solved">Solved</option>
            <option value="Needs revision">Needs revision</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setSearch('');
              setTopicFilter('all');
              setDifficultyFilter('all');
              setPriorityFilter('all');
              setModeFilter('all');
              setStatusFilter('all');
              setDsaDayFilter('all');
              setPage(1);
            }}
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => handleSort('sequence')} className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white">
                    # / Day <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">Problem &amp; Topic</th>
                <th className="px-4 py-3 font-semibold">Mode</th>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => handleSort('difficulty')} className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white">
                    Difficulty <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => handleSort('priority')} className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white">
                    Priority <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">
                  <button type="button" onClick={() => handleSort('status')} className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white">
                    Status <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {pageItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No assignments match your filters.
                  </td>
                </tr>
              ) : (
                pageItems.map((a) => {
                  const prog = getAssignmentProgress(state, a);
                  const occurrences = canonicalCounts.get(a.canonicalTitle.toLowerCase()) ?? 1;
                  return (
                    <tr key={a.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Link
                          to={`/day/${a.prepDay}`}
                          className="font-mono font-semibold text-blue-600 hover:underline dark:text-blue-400"
                        >
                          #{a.assignmentNumber} · DSA {String(a.dsaDay).padStart(2, '0')}
                        </Link>
                        <div className="text-[11px] text-slate-400">
                          {a.dateDisplay} · Slot {a.dailySlot}
                        </div>
                      </td>
                      <td className="px-4 py-3 max-w-md">
                        <div className="flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-100">
                          <span>{a.title}</span>
                          <a
                            href={a.leetcodeSearchLink}
                            target="_blank"
                            rel="noreferrer"
                            className="text-slate-400 hover:text-blue-600"
                            title="Search on LeetCode"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          {occurrences > 1 && (
                            <span
                              className="inline-flex items-center gap-0.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                              title={`Appears ${occurrences} times across roadmap`}
                            >
                              <Link2 className="h-2.5 w-2.5" />
                              {occurrences}x
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {a.topic}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                            a.mode === 'Active solve'
                              ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                              : 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300'
                          }`}
                        >
                          {a.mode}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <DifficultyBadge difficulty={a.difficulty} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <PriorityBadge priority={a.priority} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <StatusBadge status={prog.status} />
                          <select
                            value={prog.status}
                            aria-label={`Change status for ${a.title}`}
                            onChange={(e) => {
                              const status = e.target.value as AssignmentStatus;
                              updateAssignmentProgress(a.id, {
                                status,
                                codeImplemented: status === 'Solved' ? true : prog.codeImplemented,
                                approachUnderstood:
                                  status === 'Solved' || status === 'Approach understood'
                                    ? true
                                    : prog.approachUnderstood,
                                needsRevision:
                                  status === 'Needs revision' ? true : prog.needsRevision,
                              });
                            }}
                            className="rounded border border-slate-200 bg-white px-1.5 py-1 text-[11px] dark:border-slate-700 dark:bg-slate-800"
                          >
                            <option value="Not started">Not started</option>
                            <option value="In progress">In progress</option>
                            <option value="Approach understood">Approach understood</option>
                            <option value="Solved">Solved</option>
                            <option value="Needs revision">Needs revision</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs dark:border-slate-800">
          <span className="text-slate-500 dark:text-slate-400">
            Page {safePage} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:opacity-40 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:opacity-40 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
