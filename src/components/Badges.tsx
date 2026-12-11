import React from 'react';
import type { Difficulty, Priority, TrackType } from '../types/roadmap';
import type { ProblemConfidence, ProblemStatus } from '../types/progress';

export const TrackBadge: React.FC<{ type: TrackType }> = ({ type }) => {
  if (type === 'core-java') {
    return (
      <span className="inline-flex items-center rounded-md bg-purple-50 px-2 py-0.5 text-xs font-medium text-purple-700 ring-1 ring-inset ring-purple-700/15 dark:bg-purple-950/50 dark:text-purple-300 dark:ring-purple-400/20">
        Core Java
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/15 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-400/20">
      DSA
    </span>
  );
};

export const DifficultyBadge: React.FC<{ difficulty: Difficulty }> = ({ difficulty }) => {
  const styles: Record<Difficulty, string> = {
    Easy: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-400/20',
    Medium: 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-400/20',
    Hard: 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-400/20',
  };
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[difficulty]}`}>
      {difficulty}
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const styles: Record<Priority, string> = {
    'Must Solve': 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-400/20',
    'Need to Solve': 'bg-orange-50 text-orange-700 ring-orange-600/20 dark:bg-orange-950/50 dark:text-orange-300 dark:ring-orange-400/20',
    'Should Solve': 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-400/20',
    Stretch: 'bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-950/50 dark:text-purple-300 dark:ring-purple-400/20',
    'Good to Solve': 'bg-teal-50 text-teal-700 ring-teal-600/20 dark:bg-teal-950/50 dark:text-teal-300 dark:ring-teal-400/20',
    'Good to Know': 'bg-slate-100 text-slate-700 ring-slate-600/15 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-400/20',
  };
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[priority]}`}>
      {priority}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: ProblemStatus }> = ({ status }) => {
  const styles: Record<ProblemStatus, string> = {
    'Not Started': 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    'In Progress': 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
    'Approach Understood': 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300',
    Solved: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
    'Needs Revision': 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300',
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
};

export const ConfidenceDot: React.FC<{ confidence: ProblemConfidence }> = ({ confidence }) => {
  const colors: Record<ProblemConfidence, string> = {
    none: 'bg-slate-300 dark:bg-slate-600',
    green: 'bg-emerald-500',
    yellow: 'bg-amber-400',
    red: 'bg-rose-500',
  };
  const labels: Record<ProblemConfidence, string> = {
    none: 'Unrated',
    green: 'Green (Independent)',
    yellow: 'Yellow (With Hint)',
    red: 'Red (Needs Redo)',
  };
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400" title={labels[confidence]}>
      <span className={`h-2 w-2 rounded-full ${colors[confidence]}`} />
      <span className="hidden sm:inline">{confidence === 'none' ? '—' : confidence.charAt(0).toUpperCase() + confidence.slice(1)}</span>
    </span>
  );
};
