import { ALL_PROBLEM_ASSIGNMENTS, ROADMAP_DAYS } from '../data/roadmapData';
import type { ProblemAssignment, RoadmapDay } from '../types/roadmap';
import type {
  DayChecklistState,
  ProblemProgress,
  UserProgressState,
} from '../types/progress';

export const DEFAULT_PROBLEM_PROGRESS: ProblemProgress = {
  status: 'Not Started',
  approachUnderstood: false,
  codeImplemented: false,
  needsRevision: false,
  confidence: 'none',
  notes: '',
  complexity: '',
  lastUpdated: '',
  revisionCount: 0,
};

export const DEFAULT_DAY_STATE: DayChecklistState = {
  items: {},
  studyChecklist: {
    conceptsStudied: false,
    examplesPractised: false,
    problemsAttempted: false,
    problemsCompleted: false,
    revisionCompleted: false,
    dailyAssessmentCompleted: false,
  },
  dailyNotes: '',
  reflection: '',
};

export function getProblemProgress(
  state: UserProgressState,
  problemId: string
): ProblemProgress {
  return state.problems[problemId] ?? DEFAULT_PROBLEM_PROGRESS;
}

export function getDayState(
  state: UserProgressState,
  dayNumber: number
): DayChecklistState {
  return state.days[dayNumber] ?? DEFAULT_DAY_STATE;
}

export function isProblemCompleted(p: ProblemProgress, track: 'active-solve' | 'approach-based'): boolean {
  if (p.status === 'Solved') return true;
  if (track === 'active-solve') {
    return p.codeImplemented;
  }
  return p.approachUnderstood || p.status === 'Approach Understood';
}

export function isProblemInRevision(p: ProblemProgress): boolean {
  if (p.needsRevision || p.status === 'Needs Revision') return true;
  if (p.approachUnderstood && !p.codeImplemented) return true;
  if (p.status === 'In Progress' && p.lastUpdated) {
    const daysSince = (Date.now() - new Date(p.lastUpdated).getTime()) / (1000 * 60 * 60 * 24);
    if (daysSince >= 3) return true;
  }
  return false;
}

export function getCurrentRoadmapDay(now: Date = new Date()): {
  day: RoadmapDay;
  isWithinWindow: boolean;
  statusLabel: string;
} {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const dayNum = String(now.getDate()).padStart(2, '0');
  const todayIso = `${year}-${month}-${dayNum}`;

  const exact = ROADMAP_DAYS.find((d) => d.dateIso === todayIso);
  if (exact) {
    return { day: exact, isWithinWindow: true, statusLabel: 'Active Schedule' };
  }
  if (todayIso < ROADMAP_DAYS[0].dateIso) {
    return { day: ROADMAP_DAYS[0], isWithinWindow: false, statusLabel: 'Upcoming (Starts 11 Dec 2026)' };
  }
  return {
    day: ROADMAP_DAYS[ROADMAP_DAYS.length - 1],
    isWithinWindow: false,
    statusLabel: 'Schedule Complete',
  };
}

export function getDayCompletion(day: RoadmapDay, state: UserProgressState): {
  completedUnits: number;
  totalUnits: number;
  percentage: number;
  status: 'completed' | 'in-progress' | 'not-started';
} {
  const dayState = getDayState(state, day.dayNumber);

  if (day.type === 'core-java' && day.coreJava) {
    const allItems = [
      ...day.coreJava.learnInOrder,
      ...day.coreJava.codingDrills,
      ...day.coreJava.exitCriteria,
    ];
    const totalUnits = allItems.length;
    const completedUnits = allItems.filter((item) => Boolean(dayState.items[item.id])).length;
    const percentage = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;
    const status =
      percentage === 100 ? 'completed' : percentage > 0 ? 'in-progress' : 'not-started';
    return { completedUnits, totalUnits, percentage, status };
  }

  if (day.type === 'dsa' && day.dsa) {
    const problems = [...day.dsa.activeSolve, ...day.dsa.approachBased];
    const checklist = day.dsa.dailyChecklist;
    const totalUnits = problems.length + checklist.length;
    let completedUnits = 0;

    for (const prob of problems) {
      const prog = getProblemProgress(state, prob.id);
      if (isProblemCompleted(prog, prob.track)) {
        completedUnits++;
      }
    }
    for (const chk of checklist) {
      if (dayState.items[chk.id]) {
        completedUnits++;
      }
    }

    const percentage = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;
    const status =
      percentage === 100 ? 'completed' : percentage > 0 ? 'in-progress' : 'not-started';
    return { completedUnits, totalUnits, percentage, status };
  }

  return { completedUnits: 0, totalUnits: 0, percentage: 0, status: 'not-started' };
}

export function computeDashboardMetrics(state: UserProgressState) {
  const dayStats = ROADMAP_DAYS.map((day) => ({
    day,
    ...getDayCompletion(day, state),
  }));

  const daysCompleted = dayStats.filter((d) => d.status === 'completed').length;
  const daysRemaining = ROADMAP_DAYS.length - daysCompleted;
  const overallCompletion = Math.round(
    dayStats.reduce((sum, d) => sum + d.percentage, 0) / ROADMAP_DAYS.length
  );

  const coreJavaStats = dayStats.filter((d) => d.day.type === 'core-java');
  const coreJavaCompletion = Math.round(
    coreJavaStats.reduce((sum, d) => sum + d.percentage, 0) / coreJavaStats.length
  );

  const dsaStats = dayStats.filter((d) => d.day.type === 'dsa');
  const dsaCompletion = Math.round(
    dsaStats.reduce((sum, d) => sum + d.percentage, 0) / dsaStats.length
  );

  const activeSolveProblems = ALL_PROBLEM_ASSIGNMENTS.filter((p) => p.track === 'active-solve');
  const approachBasedProblems = ALL_PROBLEM_ASSIGNMENTS.filter((p) => p.track === 'approach-based');

  const activeSolveCompleted = activeSolveProblems.filter((p) =>
    isProblemCompleted(getProblemProgress(state, p.id), 'active-solve')
  ).length;

  const approachBasedCompleted = approachBasedProblems.filter((p) =>
    isProblemCompleted(getProblemProgress(state, p.id), 'approach-based')
  ).length;

  const totalAssignments = ALL_PROBLEM_ASSIGNMENTS.length;
  const completedAssignments = activeSolveCompleted + approachBasedCompleted;
  const pendingAssignments = totalAssignments - completedAssignments;

  const activeSolveCompletion = Math.round((activeSolveCompleted / activeSolveProblems.length) * 100);
  const approachBasedCompletion = Math.round(
    (approachBasedCompleted / approachBasedProblems.length) * 100
  );

  // Streak: consecutive days with >0% completion starting from latest active day or Day 1
  let currentStreak = 0;
  let running = 0;
  for (const d of dayStats) {
    if (d.percentage > 0) {
      running++;
      if (running > currentStreak) currentStreak = running;
    } else {
      running = 0;
    }
  }

  // Revision backlog
  const revisionBacklog = ALL_PROBLEM_ASSIGNMENTS.filter((p) =>
    isProblemInRevision(getProblemProgress(state, p.id))
  ).length;

  return {
    dayStats,
    daysCompleted,
    daysRemaining,
    overallCompletion,
    coreJavaCompletion,
    dsaCompletion,
    activeSolveCompleted,
    activeSolveTotal: activeSolveProblems.length,
    activeSolveCompletion,
    approachBasedCompleted,
    approachBasedTotal: approachBasedProblems.length,
    approachBasedCompletion,
    totalAssignments,
    completedAssignments,
    pendingAssignments,
    currentStreak,
    revisionBacklog,
  };
}

export function getRelatedAssignments(problem: ProblemAssignment): ProblemAssignment[] {
  const key = problem.canonicalTitle.toLowerCase();
  return ALL_PROBLEM_ASSIGNMENTS.filter(
    (p) => p.canonicalTitle.toLowerCase() === key && p.id !== problem.id
  );
}
