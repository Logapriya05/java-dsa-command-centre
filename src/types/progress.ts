export type AssignmentStatus =
  | 'Not started'
  | 'In progress'
  | 'Approach understood'
  | 'Solved'
  | 'Needs revision';

export type CoreJavaTopicStatus =
  | 'Not started'
  | 'Learning'
  | 'Practised'
  | 'Completed'
  | 'Needs revision';

export type AttemptType = 'none' | 'independent' | 'hint' | 'editorial';

export interface AssignmentProgress {
  assignmentId: string;
  assignmentNumber: number;
  status: AssignmentStatus;
  approachUnderstood: boolean;
  codeImplemented: boolean;
  needsRevision: boolean;
  attemptType: AttemptType;
  masteryScore: number; // 0..5
  attemptNotes: string;
  bruteForceApproach: string;
  optimisedApproach: string;
  javaCodeNotes: string;
  timeComplexity: string;
  spaceComplexity: string;
  edgeCasesReviewed: boolean;
  revisitDate: string; // YYYY-MM-DD or ''
  revisionCount: number;
  updatedAt: string;
}

export interface DailyStudyChecklist {
  conceptsStudied: boolean;
  examplesPractised: boolean;
  problemsAttempted: boolean;
  problemsCompleted: boolean;
  revisionCompleted: boolean;
  dailyAssessmentCompleted: boolean;
}

export interface DayProgress {
  prepDay: number;
  items: Record<string, boolean>;
  coreJavaSubtopicStatuses: Record<string, CoreJavaTopicStatus>;
  studyChecklist: DailyStudyChecklist;
  conceptNotes: string;
  dailyNotes: string;
  assessmentNotes: string;
  reflection: string;
  updatedAt: string;
}

export type NoteCategory =
  | 'java'
  | 'dsa'
  | 'pattern'
  | 'mistake'
  | 'complexity'
  | 'interview-explanation'
  | 'daily-reflection';

export interface NoteEntry {
  id: string;
  title: string;
  category: NoteCategory;
  prepDay?: number;
  assignmentId?: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface UserProgressState {
  version: number;
  roadmapVersion: string;
  theme: 'light' | 'dark';
  assignments: Record<string, AssignmentProgress>;
  days: Record<number, DayProgress>;
  notes: NoteEntry[];
  updatedAt: string;
}

export type SyncStatus = 'local-only' | 'syncing' | 'synced' | 'offline-queued' | 'error';
