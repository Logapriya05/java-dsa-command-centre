export type ProblemStatus =
  | 'Not Started'
  | 'In Progress'
  | 'Solved'
  | 'Approach Understood'
  | 'Needs Revision';

export type ProblemConfidence = 'none' | 'green' | 'yellow' | 'red';

export interface ProblemProgress {
  status: ProblemStatus;
  approachUnderstood: boolean;
  codeImplemented: boolean;
  needsRevision: boolean;
  confidence: ProblemConfidence;
  notes: string;
  complexity?: string;
  lastUpdated: string;
  nextRevisionDate?: string;
  revisionCount: number;
}

export interface DailyStudyChecklist {
  conceptsStudied: boolean;
  examplesPractised: boolean;
  problemsAttempted: boolean;
  problemsCompleted: boolean;
  revisionCompleted: boolean;
  dailyAssessmentCompleted: boolean;
}

export interface DayChecklistState {
  items: Record<string, boolean>;
  studyChecklist: DailyStudyChecklist;
  dailyNotes: string;
  reflection: string;
}

export type NoteCategory =
  | 'java-concept'
  | 'dsa-pattern'
  | 'approach'
  | 'mistake'
  | 'optimized-solution'
  | 'interview-explanation'
  | 'daily-reflection';

export interface NoteEntry {
  id: string;
  title: string;
  category: NoteCategory;
  dayNumber?: number;
  problemId?: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface UserProgressState {
  version: number;
  theme: 'light' | 'dark';
  problems: Record<string, ProblemProgress>;
  days: Record<number, DayChecklistState>;
  notes: NoteEntry[];
  checkpoints: Record<number, boolean>;
}
