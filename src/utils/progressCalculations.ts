import { ALL_PROBLEM_ASSIGNMENTS, ROADMAP_DAYS, ROADMAP_METADATA } from '../data/roadmapData';
import type { AssignmentMode, ProblemAssignment, RoadmapDay } from '../types/roadmap';
import type {
  AssignmentProgress,
  DayProgress,
  UserProgressState,
} from '../types/progress';

export function createDefaultAssignmentProgress(assignment: ProblemAssignment): AssignmentProgress {
  return {
    assignmentId: assignment.id,
    assignmentNumber: assignment.assignmentNumber,
    status: 'Not started',
    approachUnderstood: false,
    codeImplemented: false,
    needsRevision: false,
    attemptType: 'none',
    masteryScore: 0,
    attemptNotes: '',
    bruteForceApproach: '',
    optimisedApproach: '',
    javaCodeNotes: '',
    timeComplexity: '',
    spaceComplexity: '',
    edgeCasesReviewed: false,
    revisitDate: '',
    revisionCount: 0,
    updatedAt: '',
  };
}

export function createDefaultDayProgress(prepDay: number): DayProgress {
  return {
    prepDay,
    items: {},
    coreJavaSubtopicStatuses: {},
    studyChecklist: {
      conceptsStudied: false,
      examplesPractised: false,
      problemsAttempted: false,
      problemsCompleted: false,
      revisionCompleted: false,
      dailyAssessmentCompleted: false,
    },
    conceptNotes: '',
    dailyNotes: '',
    assessmentNotes: '',
    reflection: '',
    updatedAt: '',
  };
}

export function getAssignmentProgress(
  state: UserProgressState,
  assignment: ProblemAssignment
): AssignmentProgress {
  return state.assignments[assignment.id] ?? createDefaultAssignmentProgress(assignment);
}

export function getDayProgress(state: UserProgressState, prepDay: number): DayProgress {
  return state.days[prepDay] ?? createDefaultDayProgress(prepDay);
}

export function isAssignmentCompleted(p: AssignmentProgress, mode: AssignmentMode): boolean {
  if (p.status === 'Solved') return true;
  if (mode === 'Active solve') {
    return p.codeImplemented;
  }
  return p.approachUnderstood || p.status === 'Approach understood';
}

export function isAssignmentInRevision(p: AssignmentProgress): boolean {
  if (p.needsRevision || p.status === 'Needs revision') return true;
  if (p.approachUnderstood && !p.codeImplemented) return true;
  if (p.status === 'In progress') return true;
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
    return {
      day: exact,
      isWithinWindow: true,
      statusLabel:
        exact.type === 'core-java'
          ? `Core Java Foundation (Day ${exact.prepDay}/4)`
          : `DSA Challenge (DSA Day ${exact.dsaDay}/50)`,
    };
  }
  if (todayIso < ROADMAP_DAYS[0].dateIso) {
    return {
      day: ROADMAP_DAYS[0],
      isWithinWindow: false,
      statusLabel: 'Upcoming (Starts 19 Dec 2026)',
    };
  }
  return {
    day: ROADMAP_DAYS[ROADMAP_DAYS.length - 1],
    isWithinWindow: false,
    statusLabel: 'Schedule Window Complete',
  };
}

export function getDayCompletion(
  day: RoadmapDay,
  state: UserProgressState
): {
  completedUnits: number;
  totalUnits: number;
  percentage: number;
  status: 'completed' | 'in-progress' | 'not-started';
} {
  const dayState = getDayProgress(state, day.prepDay);

  if (day.type === 'core-java' && day.coreJava) {
    const subtopics = day.coreJava.subtopics;
    const exercisesAndChecks = [...day.coreJava.exercises, ...day.coreJava.checklist];
    const totalUnits = subtopics.length + exercisesAndChecks.length;
    let completedUnits = 0;

    for (const sub of subtopics) {
      if (dayState.coreJavaSubtopicStatuses[sub.id] === 'Completed') {
        completedUnits++;
      }
    }
    for (const item of exercisesAndChecks) {
      if (dayState.items[item.id]) {
        completedUnits++;
      }
    }

    const percentage = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;
    const status =
      percentage === 100 ? 'completed' : percentage > 0 ? 'in-progress' : 'not-started';
    return { completedUnits, totalUnits, percentage, status };
  }

  if (day.type === 'dsa' && day.dsa) {
    const assignments = day.dsa.assignments;
    const checklist = day.dsa.dailyChecklist;
    const totalUnits = assignments.length + checklist.length;
    let completedUnits = 0;

    for (const a of assignments) {
      const prog = getAssignmentProgress(state, a);
      if (isAssignmentCompleted(prog, a.mode)) {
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
  const daysRemaining = ROADMAP_METADATA.totalDays - daysCompleted;
  const overallCompletion = Math.round(
    dayStats.reduce((sum, d) => sum + d.percentage, 0) / ROADMAP_METADATA.totalDays
  );

  const coreJavaStats = dayStats.filter((d) => d.day.type === 'core-java');
  const coreJavaCompletedDays = coreJavaStats.filter((d) => d.status === 'completed').length;
  const coreJavaCompletion = Math.round(
    coreJavaStats.reduce((sum, d) => sum + d.percentage, 0) / coreJavaStats.length
  );

  const dsaStats = dayStats.filter((d) => d.day.type === 'dsa');
  const dsaCompletedDays = dsaStats.filter((d) => d.status === 'completed').length;
  const dsaCompletion = Math.round(
    dsaStats.reduce((sum, d) => sum + d.percentage, 0) / dsaStats.length
  );

  const activeSolveAssignments = ALL_PROBLEM_ASSIGNMENTS.filter((a) => a.mode === 'Active solve');
  const approachBasedAssignments = ALL_PROBLEM_ASSIGNMENTS.filter(
    (a) => a.mode === 'Approach-based'
  );

  const activeSolveCompleted = activeSolveAssignments.filter((a) =>
    isAssignmentCompleted(getAssignmentProgress(state, a), 'Active solve')
  ).length;

  const approachBasedCompleted = approachBasedAssignments.filter((a) =>
    isAssignmentCompleted(getAssignmentProgress(state, a), 'Approach-based')
  ).length;

  const totalAssignments = ALL_PROBLEM_ASSIGNMENTS.length;
  const completedAssignments = activeSolveCompleted + approachBasedCompleted;
  const pendingAssignments = totalAssignments - completedAssignments;

  const activeSolveCompletion = Math.round(
    (activeSolveCompleted / activeSolveAssignments.length) * 100
  );
  const approachBasedCompletion = Math.round(
    (approachBasedCompleted / approachBasedAssignments.length) * 100
  );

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

  const revisionBacklog = ALL_PROBLEM_ASSIGNMENTS.filter((a) =>
    isAssignmentInRevision(getAssignmentProgress(state, a))
  ).length;

  const recentAssignments = ALL_PROBLEM_ASSIGNMENTS.filter(
    (a) => Boolean(state.assignments[a.id]?.updatedAt)
  )
    .sort((a, b) =>
      (state.assignments[b.id]?.updatedAt ?? '').localeCompare(
        state.assignments[a.id]?.updatedAt ?? ''
      )
    )
    .slice(0, 5);

  return {
    dayStats,
    daysCompleted,
    daysRemaining,
    overallCompletion,
    coreJavaCompletedDays,
    coreJavaCompletion,
    dsaCompletedDays,
    dsaCompletion,
    activeSolveCompleted,
    activeSolveTotal: activeSolveAssignments.length,
    activeSolveCompletion,
    approachBasedCompleted,
    approachBasedTotal: approachBasedAssignments.length,
    approachBasedCompletion,
    totalAssignments,
    completedAssignments,
    pendingAssignments,
    currentStreak,
    revisionBacklog,
    recentAssignments,
  };
}

export function getRelatedAssignments(assignment: ProblemAssignment): ProblemAssignment[] {
  const key = assignment.canonicalTitle.toLowerCase();
  return ALL_PROBLEM_ASSIGNMENTS.filter(
    (a) => a.canonicalTitle.toLowerCase() === key && a.id !== assignment.id
  );
}
