import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, Link2, Search } from 'lucide-react';
import { ALL_PROBLEM_ASSIGNMENTS, ROADMAP_DAYS } from '../data/roadmapData';
import { useProgress } from '../context/ProgressContext';
import type { Difficulty, Priority, ProblemTrack } from '../types/roadmap';
import type { ProblemStatus } from '../types/progress';
import { getProblemProgress } from '../utils/progressCalculations';
import { DifficultyBadge, PriorityBadge, StatusBadge } from '../components/Badges';

type SortField = 'sequence' | 'difficulty' | 'priority' | 'status';

const DIFFICULTY_RANK: Record<Difficulty, number> = { Easy: 1, Medium: 2, Hard: 3 };
const PRIORITY_RANK: Record<Priority, number> = {
  'Must Solve': 1,
  'Need to Solve': 2,
  'Should Solve': 3,
  Stretch: 4,
  'Good to Solve': 5,
  'Good to Know': 6,
};
const STATUS_RANK: Record<ProblemStatus, number> = {
  'Needs Revision': 1,
  'In Progress': 2,
  'Not Started': 3,
  'Approach Understood': 4,
  Solved: 5,
};

const PAGE_SIZE = 50;

export const ProblemBankPage: React.FC = () => {
  const { state, updateProblemProgress } = useProgress();
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all');
  const [trackFilter, setTrackFilter] = useState<'all' | ProblemTrack>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ProblemStatus>('all');
  const [dayFilter, setDayFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortField>('sequence');
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);

  const dsaDays = useMemo(() => ROADMAP_DAYS.filter((d) => d.type === 'dsa'), []);
  const topics = useMemo(() => Array.from(new Set(dsaDays.map((d) => d.topic))), [dsaDays]);

  const canonicalCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of ALL_PROBLEM_ASSIGNMENTS) {
      const k = p.canonicalTitle.toLowerCase();
      map.set(k, (map.get(k) ?? 0) + 1);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = ALL_PROBLEM_ASSIGNMENTS.filter((p) => {
      if (q && !p.title.toLowerCase().includes(q) && !p.canonicalTitle.toLowerCase().includes(q)) {
        return false;
      }
      if (topicFilter !== 'all' && p.topic !== topicFilter) return false;
      if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) return false;
      if (priorityFilter !== 'all' && p.priority !== priorityFilter) return false;
      if (trackFilter !== 'all' && p.track !== trackFilter) return false;
      if (dayFilter !== 'all' && p.dayNumber !== Number(dayFilter)) return false;

      const prog = getProblemProgress(state, p.id);
      if (statusFilter !== 'all' && prog.status !== statusFilter) return false;

      return true;
    });

    list.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'sequence') {
        cmp = a.dayNumber !== b.dayNumber ? a.dayNumber - b.dayNumber : a.order - b.order;
        if (cmp === 0) cmp = a.track === 'active-solve' ? -1 : 1;
      } else if (sortBy === 'difficulty') {
        cmp = DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
      } else if (sortBy === 'priority') {
        cmp = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      } else if (sortBy === 'status') {
        const sa = getProblemProgress(state, a.id).status;
        const sb = getProblemProgress(state, b.id).status;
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
    trackFilter,
    statusFilter,
    dayFilter,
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
          <h1 className="text-2xl font-bold tracking-tight">DSA Problem Bank</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            All {ALL_PROBLEM_ASSIGNMENTS.length} roadmap assignments (350 Active-Solve + 350 Approach-Based).
          </p>
        </div>
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Showing {filtered.length} of {ALL_PROBLEM_ASSIGNMENTS.length} slots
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
              placeholder="Search problem name..."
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
            <option value="all">All Topics</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={trackFilter}
            onChange={(e) => {
              setTrackFilter(e.target.value as 'all' | ProblemTrack);
              setPage(1);
            }}
            aria-label="Filter by track"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All Tracks (Active + Approach)</option>
            <option value="active-solve">Active Solve (350)</option>
            <option value="approach-based">Approach-Based (350)</option>
          </select>

          <select
            value={dayFilter}
            onChange={(e) => {
              setDayFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by roadmap day"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All DSA Days (7–50)</option>
            {dsaDays.map((d) => (
              <option key={d.dayNumber} value={d.dayNumber}>
                Day {String(d.dayNumber).padStart(2, '0')} — {d.topic}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-4">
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
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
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
            <option value="Must Solve">Must Solve</option>
            <option value="Need to Solve">Need to Solve</option>
            <option value="Should Solve">Should Solve</option>
            <option value="Stretch">Stretch</option>
            <option value="Good to Solve">Good to Solve</option>
            <option value="Good to Know">Good to Know</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'all' | ProblemStatus);
              setPage(1);
            }}
            aria-label="Filter by status"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All Statuses</option>
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Approach Understood">Approach Understood</option>
            <option value="Solved">Solved</option>
            <option value="Needs Revision">Needs Revision</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setSearch('');
              setTopicFilter('all');
              setDifficultyFilter('all');
              setPriorityFilter('all');
              setTrackFilter('all');
              setStatusFilter('all');
              setDayFilter('all');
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
                    Day <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">Problem</th>
                <th className="px-4 py-3 font-semibold">Track</th>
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
                    No problems match your filters.
                  </td>
                </tr>
              ) : (
                pageItems.map((p) => {
                  const prog = getProblemProgress(state, p.id);
                  const occurrences = canonicalCounts.get(p.canonicalTitle.toLowerCase()) ?? 1;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Link
                          to={`/day/${p.dayNumber}`}
                          className="font-mono font-semibold text-blue-600 hover:underline dark:text-blue-400"
                        >
                          Day {String(p.dayNumber).padStart(2, '0')}
                        </Link>
                        <div className="text-[11px] text-slate-400">{p.dateDisplay}</div>
                      </td>
                      <td className="px-4 py-3 max-w-md">
                        <div className="flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-100">
                          <span>{p.title}</span>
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
                          {p.topic}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                            p.track === 'active-solve'
                              ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                              : 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300'
                          }`}
                        >
                          {p.track === 'active-solve' ? 'Active Solve' : 'Approach-Based'}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <DifficultyBadge difficulty={p.difficulty} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <PriorityBadge priority={p.priority} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <StatusBadge status={prog.status} />
                          <select
                            value={prog.status}
                            aria-label={`Change status for ${p.title}`}
                            onChange={(e) => {
                              const status = e.target.value as ProblemStatus;
                              updateProblemProgress(p.id, {
                                status,
                                codeImplemented: status === 'Solved' ? true : prog.codeImplemented,
                                approachUnderstood:
                                  status === 'Solved' || status === 'Approach Understood'
                                    ? true
                                    : prog.approachUnderstood,
                                needsRevision:
                                  status === 'Needs Revision' ? true : prog.needsRevision,
                              });
                            }}
                            className="rounded border border-slate-200 bg-white px-1.5 py-1 text-[11px] dark:border-slate-700 dark:bg-slate-800"
                          >
                            <option value="Not Started">Not Started</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Approach Understood">Approach Understood</option>
                            <option value="Solved">Solved</option>
                            <option value="Needs Revision">Needs Revision</option>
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
