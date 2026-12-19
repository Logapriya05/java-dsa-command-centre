export type TrackType = 'core-java' | 'dsa';
export type AssignmentMode = 'Active solve' | 'Approach-based';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type ActiveSolvePriority = 'Must solve' | 'Need to solve' | 'Should solve';
export type ApproachBasedPriority = 'Must see approach' | 'Should see approach' | 'Stretch';
export type Priority = ActiveSolvePriority | ApproachBasedPriority;

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface CoreJavaSubtopic {
  id: string;
  title: string;
}

export interface CoreJavaDayData {
  focus: string;
  requiredOutcomes: string;
  subtopics: CoreJavaSubtopic[];
  exercises: ChecklistItem[];
  checklist: ChecklistItem[];
  assessmentPrompt: string;
}

export interface ProblemAssignment {
  id: string;
  assignmentNumber: number;
  dateIso: string;
  dateDisplay: string;
  prepDay: number;
  dsaDay: number;
  dailySlot: number;
  mode: AssignmentMode;
  priority: Priority;
  title: string;
  canonicalTitle: string;
  difficulty: Difficulty;
  topic: string;
  leetcodeSearchLink: string;
}

export interface DsaDayData {
  dsaDay: number;
  topicSequence: string;
  topics: string[];
  assignments: ProblemAssignment[];
  activeSolve: ProblemAssignment[];
  approachBased: ProblemAssignment[];
  dailyChecklist: ChecklistItem[];
}

export interface RoadmapDay {
  id: string;
  prepDay: number;
  dsaDay?: number;
  dateIso: string;
  dateDisplay: string;
  weekday: string;
  fullDateDisplay: string;
  topic: string;
  type: TrackType;
  coreJava?: CoreJavaDayData;
  dsa?: DsaDayData;
}

export interface RoadmapMetadata {
  roadmapVersion: string;
  title: string;
  schedule: string;
  startDateIso: string;
  endDateIso: string;
  coreJavaStartIso: string;
  coreJavaEndIso: string;
  dsaStartIso: string;
  dsaEndIso: string;
  totalDays: number;
  coreJavaDays: number;
  dsaDays: number;
  totalAssignments: number;
  activeSolveCount: number;
  approachBasedCount: number;
}

export interface ValidationReport {
  roadmapVersion: string;
  totalDays: number;
  coreJavaDays: number;
  dsaDays: number;
  totalAssignments: number;
  activeSolveCount: number;
  approachBasedCount: number;
  difficultyCounts: Record<Difficulty, number>;
  priorityCounts: Record<Priority, number>;
  uniqueTopics: string[];
  warnings: string[];
  isValidStructure: boolean;
}
