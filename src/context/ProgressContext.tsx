import React, { createContext, useContext, useEffect, useState } from 'react';
import { ALL_PROBLEM_ASSIGNMENTS } from '../data/roadmapData';
import type {
  DailyStudyChecklist,
  DayChecklistState,
  NoteEntry,
  ProblemProgress,
  UserProgressState,
} from '../types/progress';
import {
  DEFAULT_DAY_STATE,
  DEFAULT_PROBLEM_PROGRESS,
} from '../utils/progressCalculations';

const STORAGE_KEY = 'java_dsa_command_centre_v1';

const INITIAL_STATE: UserProgressState = {
  version: 1,
  theme: 'light',
  problems: {},
  days: {},
  notes: [],
  checkpoints: {},
};

function loadInitialState(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    if (!parsed || typeof parsed !== 'object') return INITIAL_STATE;
    return {
      version: parsed.version ?? 1,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      problems: parsed.problems && typeof parsed.problems === 'object' ? parsed.problems : {},
      days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {},
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      checkpoints:
        parsed.checkpoints && typeof parsed.checkpoints === 'object' ? parsed.checkpoints : {},
    };
  } catch {
    return INITIAL_STATE;
  }
}

interface ProgressContextValue {
  state: UserProgressState;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  updateProblemProgress: (problemId: string, patch: Partial<ProblemProgress>) => void;
  toggleChecklistItem: (dayNumber: number, itemId: string) => void;
  toggleStudyChecklist: (dayNumber: number, key: keyof DailyStudyChecklist) => void;
  updateDayNotes: (dayNumber: number, dailyNotes: string, reflection?: string) => void;
  addNote: (note: Omit<NoteEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, patch: Partial<Omit<NoteEntry, 'id' | 'createdAt'>>) => void;
  deleteNote: (id: string) => void;
  toggleCheckpoint: (afterDay: number) => void;
  exportJson: () => string;
  importJson: (jsonStr: string) => { ok: boolean; error?: string };
  exportCsv: () => string;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserProgressState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const setTheme = (theme: 'light' | 'dark') => {
    setState((prev) => ({ ...prev, theme }));
  };

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const updateProblemProgress = (problemId: string, patch: Partial<ProblemProgress>) => {
    setState((prev) => {
      const existing = prev.problems[problemId] ?? DEFAULT_PROBLEM_PROGRESS;
      const updated: ProblemProgress = {
        ...existing,
        ...patch,
        lastUpdated: new Date().toISOString(),
      };
      return {
        ...prev,
        problems: {
          ...prev.problems,
          [problemId]: updated,
        },
      };
    });
  };

  const toggleChecklistItem = (dayNumber: number, itemId: string) => {
    setState((prev) => {
      const existing: DayChecklistState = prev.days[dayNumber] ?? DEFAULT_DAY_STATE;
      const currentVal = Boolean(existing.items[itemId]);
      return {
        ...prev,
        days: {
          ...prev.days,
          [dayNumber]: {
            ...existing,
            items: {
              ...existing.items,
              [itemId]: !currentVal,
            },
          },
        },
      };
    });
  };

  const toggleStudyChecklist = (dayNumber: number, key: keyof DailyStudyChecklist) => {
    setState((prev) => {
      const existing: DayChecklistState = prev.days[dayNumber] ?? DEFAULT_DAY_STATE;
      return {
        ...prev,
        days: {
          ...prev.days,
          [dayNumber]: {
            ...existing,
            studyChecklist: {
              ...existing.studyChecklist,
              [key]: !existing.studyChecklist[key],
            },
          },
        },
      };
    });
  };

  const updateDayNotes = (dayNumber: number, dailyNotes: string, reflection?: string) => {
    setState((prev) => {
      const existing: DayChecklistState = prev.days[dayNumber] ?? DEFAULT_DAY_STATE;
      return {
        ...prev,
        days: {
          ...prev.days,
          [dayNumber]: {
            ...existing,
            dailyNotes,
            reflection: reflection !== undefined ? reflection : existing.reflection,
          },
        },
      };
    });
  };

  const addNote = (note: Omit<NoteEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const entry: NoteEntry = {
      ...note,
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({ ...prev, notes: [entry, ...prev.notes] }));
  };

  const updateNote = (id: string, patch: Partial<Omit<NoteEntry, 'id' | 'createdAt'>>) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n
      ),
    }));
  };

  const deleteNote = (id: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  };

  const toggleCheckpoint = (afterDay: number) => {
    setState((prev) => ({
      ...prev,
      checkpoints: {
        ...prev.checkpoints,
        [afterDay]: !prev.checkpoints[afterDay],
      },
    }));
  };

  const exportJson = () => {
    return JSON.stringify(state, null, 2);
  };

  const importJson = (jsonStr: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonStr) as Partial<UserProgressState>;
      if (!parsed || typeof parsed !== 'object' || typeof parsed.problems !== 'object') {
        return { ok: false, error: 'Invalid progress backup format. Expected exported JSON object.' };
      }
      setState({
        version: parsed.version ?? 1,
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        problems: parsed.problems ?? {},
        days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {},
        notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        checkpoints:
          parsed.checkpoints && typeof parsed.checkpoints === 'object' ? parsed.checkpoints : {},
      });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Failed to parse JSON.' };
    }
  };

  const exportCsv = () => {
    const headers = [
      'Day',
      'Date',
      'Topic',
      'Track',
      'Order',
      'Problem Title',
      'Canonical Title',
      'Difficulty',
      'Priority',
      'Status',
      'Approach Understood',
      'Code Implemented',
      'Needs Revision',
      'Confidence',
      'Next Revision Date',
      'Notes',
    ];
    const escape = (val: string | number | boolean) => {
      const s = String(val ?? '');
      if (s.includes(',') || s.includes('"') || s.includes('\n')) {
        return `"${s.replace(/"/g, '""')}"`;
      }
      return s;
    };
    const rows = ALL_PROBLEM_ASSIGNMENTS.map((p) => {
      const prog = state.problems[p.id] ?? DEFAULT_PROBLEM_PROGRESS;
      return [
        p.dayNumber,
        p.dateIso,
        p.topic,
        p.track === 'active-solve' ? 'Active Solve' : 'Approach-Based',
        p.order,
        p.title,
        p.canonicalTitle,
        p.difficulty,
        p.priority,
        prog.status,
        prog.approachUnderstood,
        prog.codeImplemented,
        prog.needsRevision,
        prog.confidence,
        prog.nextRevisionDate ?? '',
        prog.notes,
      ]
        .map(escape)
        .join(',');
    });
    return [headers.join(','), ...rows].join('\n');
  };

  const resetProgress = () => {
    setState((prev) => ({
      ...INITIAL_STATE,
      theme: prev.theme,
    }));
  };

  return (
    <ProgressContext.Provider
      value={{
        state,
        setTheme,
        toggleTheme,
        updateProblemProgress,
        toggleChecklistItem,
        toggleStudyChecklist,
        updateDayNotes,
        addNote,
        updateNote,
        deleteNote,
        toggleCheckpoint,
        exportJson,
        importJson,
        exportCsv,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
