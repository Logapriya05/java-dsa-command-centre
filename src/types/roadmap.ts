export type TrackType = 'core-java' | 'dsa';
export type ProblemTrack = 'active-solve' | 'approach-based';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type ActiveSolvePriority = 'Must Solve' | 'Need to Solve' | 'Should Solve';
export type ApproachBasedPriority = 'Stretch' | 'Good to Solve' | 'Good to Know';
export type Priority = ActiveSolvePriority | ApproachBasedPriority;

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface ProblemAssignment {
  id: string;
  dayNumber: number;
  dateIso: string;
  dateDisplay: string;
  topic: string;
  track: ProblemTrack;
  order: number;
  title: string;
  canonicalTitle: string;
  isReviewOrVariant: boolean;
  difficulty: Difficulty;
  priority: Priority;
  expectedOutput?: string;
  link?: string;
}

export interface CoreJavaDayData {
  learnInOrder: ChecklistItem[];
  codingDrills: ChecklistItem[];
  exitCriteria: ChecklistItem[];
}

export interface DsaDayData {
  conceptsToMaster: string[];
  activeSolve: ProblemAssignment[];
  approachBased: ProblemAssignment[];
  dailyChecklist: ChecklistItem[];
}

export interface RoadmapDay {
  dayNumber: number;
  dateIso: string;
  dateDisplay: string;
  weekday: string;
  fullDateDisplay: string;
  topic: string;
  subtopics: string[];
  type: TrackType;
  coreJava?: CoreJavaDayData;
  dsa?: DsaDayData;
}

export interface WeeklyCheckpoint {
  afterDay: number;
  title: string;
  requiredEvidence: string;
}

export interface RoadmapMetadata {
  title: string;
  schedule: string;
  startDateIso: string;
  endDateIso: string;
  target: string;
  totalDays: number;
  coreJavaDays: number;
  dsaDays: number;
  dailyExecutionProtocol: string[];
  javaImplementationRules: string[];
  weeklyCheckpoints: WeeklyCheckpoint[];
}

export interface ValidationReport {
  totalDays: number;
  coreJavaDays: number;
  dsaDays: number;
  activeSolveCount: number;
  approachBasedCount: number;
  totalAssignments: number;
  uniqueCanonicalProblems: number;
  statedDifficulty: {
    Easy: number;
    Medium: number;
    Hard: number;
    Total: number;
  };
  actualDifficulty: {
    Easy: number;
    Medium: number;
    Hard: number;
    Total: number;
  };
  priorityCounts: Record<Priority, number>;
  dateMismatches: string[];
  warnings: string[];
  isValidStructure: boolean;
}
