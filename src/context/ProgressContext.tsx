import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { ALL_PROBLEM_ASSIGNMENTS, ROADMAP_METADATA } from '../data/roadmapData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  getOfflineSyncPending,
  loadProgressFromIdb,
  saveProgressToIdb,
  setOfflineSyncPending,
} from '../lib/indexedDb';
import type {
  AssignmentProgress,
  CoreJavaTopicStatus,
  DailyStudyChecklist,
  DayProgress,
  NoteEntry,
  SyncStatus,
  UserProgressState,
} from '../types/progress';
import {
  createDefaultAssignmentProgress,
  createDefaultDayProgress,
} from '../utils/progressCalculations';

const STORAGE_KEY_V2 = 'java_dsa_command_centre_v2';
const LEGACY_STORAGE_KEY_V1 = 'java_dsa_command_centre_v1';

const INITIAL_STATE: UserProgressState = {
  version: 2,
  roadmapVersion: ROADMAP_METADATA.roadmapVersion,
  theme: 'light',
  assignments: {},
  days: {},
  notes: [],
  updatedAt: new Date(0).toISOString(),
};

function readLocalStorageFallback(): UserProgressState {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<UserProgressState>;
      if (parsed && typeof parsed === 'object') {
        return {
          version: 2,
          roadmapVersion: ROADMAP_METADATA.roadmapVersion,
          theme: parsed.theme === 'dark' ? 'dark' : 'light',
          assignments: parsed.assignments ?? {},
          days: parsed.days ?? {},
          notes: Array.isArray(parsed.notes) ? parsed.notes : [],
          updatedAt: parsed.updatedAt ?? new Date().toISOString(),
        };
      }
    }
    // Migrate legacy v1 notes/theme without wiping existing user data
    const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY_V1);
    if (rawV1) {
      const legacy = JSON.parse(rawV1) as { theme?: string; notes?: NoteEntry[] };
      return {
        ...INITIAL_STATE,
        theme: legacy.theme === 'dark' ? 'dark' : 'light',
        notes: Array.isArray(legacy.notes) ? legacy.notes : [],
        updatedAt: new Date().toISOString(),
      };
    }
  } catch {
    // Ignore parse errors
  }
  return INITIAL_STATE;
}

function mergeStates(local: UserProgressState, cloud: UserProgressState): UserProgressState {
  const mergedAssignments: Record<string, AssignmentProgress> = { ...cloud.assignments };
  for (const [id, loc] of Object.entries(local.assignments)) {
    const cld = mergedAssignments[id];
    if (!cld || (loc.updatedAt && loc.updatedAt > (cld.updatedAt ?? ''))) {
      mergedAssignments[id] = loc;
    }
  }

  const mergedDays: Record<number, DayProgress> = { ...cloud.days };
  for (const [dayKey, loc] of Object.entries(local.days)) {
    const num = Number(dayKey);
    const cld = mergedDays[num];
    if (!cld || (loc.updatedAt && loc.updatedAt > (cld.updatedAt ?? ''))) {
      mergedDays[num] = loc;
    }
  }

  const noteMap = new Map<string, NoteEntry>();
  for (const n of cloud.notes) noteMap.set(n.id, n);
  for (const n of local.notes) {
    const existing = noteMap.get(n.id);
    if (!existing || n.updatedAt > existing.updatedAt) {
      noteMap.set(n.id, n);
    }
  }

  return {
    version: 2,
    roadmapVersion: ROADMAP_METADATA.roadmapVersion,
    theme: local.updatedAt > cloud.updatedAt ? local.theme : cloud.theme,
    assignments: mergedAssignments,
    days: mergedDays,
    notes: Array.from(noteMap.values()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    updatedAt: local.updatedAt > cloud.updatedAt ? local.updatedAt : cloud.updatedAt,
  };
}

interface ProgressContextValue {
  state: UserProgressState;
  isLoading: boolean;
  syncStatus: SyncStatus;
  syncError: string | null;
  lastSavedAt: string | null;
  user: User | null;
  authLoading: boolean;
  isCloudConfigured: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  retrySync: () => Promise<void>;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  updateAssignmentProgress: (assignmentId: string, patch: Partial<AssignmentProgress>) => void;
  toggleChecklistItem: (prepDay: number, itemId: string) => void;
  setCoreJavaSubtopicStatus: (
    prepDay: number,
    subtopicId: string,
    status: CoreJavaTopicStatus
  ) => void;
  toggleStudyChecklist: (prepDay: number, key: keyof DailyStudyChecklist) => void;
  updateDayNotes: (
    prepDay: number,
    patch: Partial<Pick<DayProgress, 'conceptNotes' | 'dailyNotes' | 'assessmentNotes' | 'reflection'>>
  ) => void;
  addNote: (note: Omit<NoteEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, patch: Partial<Omit<NoteEntry, 'id' | 'createdAt'>>) => void;
  deleteNote: (id: string) => void;
  exportJson: () => string;
  importJson: (jsonStr: string) => { ok: boolean; error?: string };
  exportCsv: () => string;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserProgressState>(readLocalStorageFallback);
  const [isLoading, setIsLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isSupabaseConfigured ? 'syncing' : 'local-only'
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);

  const syncTimerRef = useRef<number | null>(null);

  // Hydrate from IndexedDB on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const idbState = await loadProgressFromIdb();
      if (active && idbState && idbState.updatedAt) {
        setState((prev) => mergeStates(prev, idbState));
      }
      if (active) setIsLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Theme class sync
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Persist locally to IndexedDB + localStorage mirror
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
    void saveProgressToIdb(state).then(() => {
      setLastSavedAt(new Date().toISOString());
    });
  }, [state]);

  // Cloud sync function
  const pushToSupabase = useCallback(
    async (targetState: UserProgressState, currentUser: User) => {
      if (!supabase) return;
      if (!navigator.onLine) {
        await setOfflineSyncPending(true);
        setSyncStatus('offline-queued');
        return;
      }
      setSyncStatus('syncing');
      setSyncError(null);
      try {
        await supabase.from('user_preferences').upsert({
          user_id: currentUser.id,
          theme: targetState.theme,
          roadmap_version: targetState.roadmapVersion,
          updated_at: targetState.updatedAt,
        });

        const dayRows = Object.values(targetState.days).map((d) => ({
          user_id: currentUser.id,
          prep_day: d.prepDay,
          items: d.items,
          core_java_subtopic_statuses: d.coreJavaSubtopicStatuses,
          study_checklist: d.studyChecklist,
          concept_notes: d.conceptNotes,
          daily_notes: d.dailyNotes,
          assessment_notes: d.assessmentNotes,
          reflection: d.reflection,
          updated_at: d.updatedAt || new Date().toISOString(),
        }));
        if (dayRows.length > 0) {
          const { error } = await supabase.from('day_progress').upsert(dayRows);
          if (error) throw error;
        }

        const assignmentRows = Object.values(targetState.assignments).map((a) => ({
          user_id: currentUser.id,
          assignment_id: a.assignmentId,
          assignment_number: a.assignmentNumber,
          status: a.status,
          approach_understood: a.approachUnderstood,
          code_implemented: a.codeImplemented,
          needs_revision: a.needsRevision,
          attempt_type: a.attemptType,
          mastery_score: a.masteryScore,
          attempt_notes: a.attemptNotes,
          brute_force_approach: a.bruteForceApproach,
          optimised_approach: a.optimisedApproach,
          java_code_notes: a.javaCodeNotes,
          time_complexity: a.timeComplexity,
          space_complexity: a.spaceComplexity,
          edge_cases_reviewed: a.edgeCasesReviewed,
          revisit_date: a.revisitDate,
          revision_count: a.revisionCount,
          updated_at: a.updatedAt || new Date().toISOString(),
        }));
        if (assignmentRows.length > 0) {
          const { error } = await supabase.from('assignment_progress').upsert(assignmentRows);
          if (error) throw error;
        }

        const noteRows = targetState.notes.map((n) => ({
          user_id: currentUser.id,
          id: n.id,
          title: n.title,
          category: n.category,
          prep_day: n.prepDay ?? null,
          assignment_id: n.assignmentId ?? null,
          content: n.content,
          tags: n.tags,
          created_at: n.createdAt,
          updated_at: n.updatedAt,
        }));
        if (noteRows.length > 0) {
          const { error } = await supabase.from('notes').upsert(noteRows);
          if (error) throw error;
        }

        await setOfflineSyncPending(false);
        setSyncStatus('synced');
      } catch (err) {
        setSyncStatus('error');
        setSyncError(err instanceof Error ? err.message : 'Cloud sync failed');
        await setOfflineSyncPending(true);
      }
    },
    []
  );

  // Pull from Supabase on login
  const pullFromSupabase = useCallback(async (currentUser: User) => {
    if (!supabase) return;
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const [prefRes, dayRes, assignRes, notesRes] = await Promise.all([
        supabase.from('user_preferences').select('*').eq('user_id', currentUser.id).maybeSingle(),
        supabase.from('day_progress').select('*').eq('user_id', currentUser.id),
        supabase.from('assignment_progress').select('*').eq('user_id', currentUser.id),
        supabase.from('notes').select('*').eq('user_id', currentUser.id),
      ]);

      if (prefRes.error) throw prefRes.error;
      if (dayRes.error) throw dayRes.error;
      if (assignRes.error) throw assignRes.error;
      if (notesRes.error) throw notesRes.error;

      const cloudDays: Record<number, DayProgress> = {};
      for (const row of dayRes.data ?? []) {
        cloudDays[row.prep_day] = {
          prepDay: row.prep_day,
          items: row.items ?? {},
          coreJavaSubtopicStatuses: row.core_java_subtopic_statuses ?? {},
          studyChecklist: row.study_checklist ?? createDefaultDayProgress(row.prep_day).studyChecklist,
          conceptNotes: row.concept_notes ?? '',
          dailyNotes: row.daily_notes ?? '',
          assessmentNotes: row.assessment_notes ?? '',
          reflection: row.reflection ?? '',
          updatedAt: row.updated_at ?? '',
        };
      }

      const cloudAssignments: Record<string, AssignmentProgress> = {};
      for (const row of assignRes.data ?? []) {
        cloudAssignments[row.assignment_id] = {
          assignmentId: row.assignment_id,
          assignmentNumber: row.assignment_number,
          status: row.status,
          approachUnderstood: row.approach_understood,
          codeImplemented: row.code_implemented,
          needsRevision: row.needs_revision,
          attemptType: row.attempt_type,
          masteryScore: row.mastery_score,
          attemptNotes: row.attempt_notes ?? '',
          bruteForceApproach: row.brute_force_approach ?? '',
          optimisedApproach: row.optimised_approach ?? '',
          javaCodeNotes: row.java_code_notes ?? '',
          timeComplexity: row.time_complexity ?? '',
          spaceComplexity: row.space_complexity ?? '',
          edgeCasesReviewed: Boolean(row.edge_cases_reviewed),
          revisitDate: row.revisit_date ?? '',
          revisionCount: row.revision_count ?? 0,
          updatedAt: row.updated_at ?? '',
        };
      }

      const cloudNotes: NoteEntry[] = (notesRes.data ?? []).map((row) => ({
        id: row.id,
        title: row.title,
        category: row.category,
        prepDay: row.prep_day ?? undefined,
        assignmentId: row.assignment_id ?? undefined,
        content: row.content,
        tags: row.tags ?? [],
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }));

      const cloudState: UserProgressState = {
        version: 2,
        roadmapVersion: ROADMAP_METADATA.roadmapVersion,
        theme: prefRes.data?.theme === 'dark' ? 'dark' : 'light',
        assignments: cloudAssignments,
        days: cloudDays,
        notes: cloudNotes,
        updatedAt: prefRes.data?.updated_at ?? new Date(0).toISOString(),
      };

      setState((prev) => mergeStates(prev, cloudState));
      setSyncStatus('synced');
    } catch (err) {
      setSyncStatus('error');
      setSyncError(err instanceof Error ? err.message : 'Failed to load cloud data');
    }
  }, []);

  // Auth listener
  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      setSyncStatus('local-only');
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user ?? null;
      setUser(u);
      setAuthLoading(false);
      if (u) {
        void pullFromSupabase(u);
      } else {
        setSyncStatus('local-only');
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      if (u) {
        void pullFromSupabase(u);
      } else {
        setSyncStatus('local-only');
      }
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, [pullFromSupabase]);

  // Debounced cloud sync on state changes
  useEffect(() => {
    if (!supabase || !user || isLoading) return;
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(() => {
      void pushToSupabase(state, user);
    }, 800);
    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [state, user, isLoading, pushToSupabase]);

  // Online event listener for offline queue flush
  useEffect(() => {
    const onOnline = async () => {
      if (supabase && user && (await getOfflineSyncPending())) {
        void pushToSupabase(state, user);
      }
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [state, user, pushToSupabase]);

  const signIn = async (email: string, password: string) => {
    if (!supabase) return { error: 'Supabase is not configured.' };
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? { error: error.message } : {};
  };

  const signUp = async (email: string, password: string) => {
    if (!supabase) return { error: 'Supabase is not configured.' };
    const { error } = await supabase.auth.signUp({ email, password });
    return error ? { error: error.message } : {};
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setSyncStatus('local-only');
  };

  const retrySync = async () => {
    if (supabase && user) {
      await pushToSupabase(state, user);
    }
  };

  const setTheme = (theme: 'light' | 'dark') => {
    setState((prev) => ({ ...prev, theme, updatedAt: new Date().toISOString() }));
  };

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
      updatedAt: new Date().toISOString(),
    }));
  };

  const updateAssignmentProgress = (assignmentId: string, patch: Partial<AssignmentProgress>) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const base =
        prev.assignments[assignmentId] ??
        createDefaultAssignmentProgress(
          ALL_PROBLEM_ASSIGNMENTS.find((a) => a.id === assignmentId)!
        );
      return {
        ...prev,
        updatedAt: now,
        assignments: {
          ...prev.assignments,
          [assignmentId]: {
            ...base,
            ...patch,
            updatedAt: now,
          },
        },
      };
    });
  };

  const toggleChecklistItem = (prepDay: number, itemId: string) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const existing = prev.days[prepDay] ?? createDefaultDayProgress(prepDay);
      return {
        ...prev,
        updatedAt: now,
        days: {
          ...prev.days,
          [prepDay]: {
            ...existing,
            items: {
              ...existing.items,
              [itemId]: !existing.items[itemId],
            },
            updatedAt: now,
          },
        },
      };
    });
  };

  const setCoreJavaSubtopicStatus = (
    prepDay: number,
    subtopicId: string,
    status: CoreJavaTopicStatus
  ) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const existing = prev.days[prepDay] ?? createDefaultDayProgress(prepDay);
      return {
        ...prev,
        updatedAt: now,
        days: {
          ...prev.days,
          [prepDay]: {
            ...existing,
            coreJavaSubtopicStatuses: {
              ...existing.coreJavaSubtopicStatuses,
              [subtopicId]: status,
            },
            updatedAt: now,
          },
        },
      };
    });
  };

  const toggleStudyChecklist = (prepDay: number, key: keyof DailyStudyChecklist) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const existing = prev.days[prepDay] ?? createDefaultDayProgress(prepDay);
      return {
        ...prev,
        updatedAt: now,
        days: {
          ...prev.days,
          [prepDay]: {
            ...existing,
            studyChecklist: {
              ...existing.studyChecklist,
              [key]: !existing.studyChecklist[key],
            },
            updatedAt: now,
          },
        },
      };
    });
  };

  const updateDayNotes = (
    prepDay: number,
    patch: Partial<Pick<DayProgress, 'conceptNotes' | 'dailyNotes' | 'assessmentNotes' | 'reflection'>>
  ) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const existing = prev.days[prepDay] ?? createDefaultDayProgress(prepDay);
      return {
        ...prev,
        updatedAt: now,
        days: {
          ...prev.days,
          [prepDay]: {
            ...existing,
            ...patch,
            updatedAt: now,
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
    setState((prev) => ({ ...prev, updatedAt: now, notes: [entry, ...prev.notes] }));
  };

  const updateNote = (id: string, patch: Partial<Omit<NoteEntry, 'id' | 'createdAt'>>) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      updatedAt: now,
      notes: prev.notes.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: now } : n)),
    }));
  };

  const deleteNote = (id: string) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      updatedAt: now,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  };

  const exportJson = () => JSON.stringify(state, null, 2);

  const importJson = (jsonStr: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonStr) as Partial<UserProgressState>;
      if (!parsed || typeof parsed !== 'object' || typeof parsed.assignments !== 'object') {
        return { ok: false, error: 'Invalid backup JSON: expected assignments object.' };
      }
      const imported: UserProgressState = {
        version: 2,
        roadmapVersion: ROADMAP_METADATA.roadmapVersion,
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        assignments: parsed.assignments ?? {},
        days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {},
        notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
      // Safe merge so existing newer progress is never silently destroyed
      setState((prev) => mergeStates(prev, imported));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Failed to parse JSON.' };
    }
  };

  const exportCsv = () => {
    const headers = [
      'Assignment #',
      'Date',
      'DSA Day',
      'Daily Slot',
      'Mode',
      'Priority',
      'Problem',
      'Difficulty',
      'Topic',
      'LeetCode Search Link',
      'Status',
      'Attempt Notes',
      'Time Complexity',
      'Space Complexity',
      'Revisit Date',
    ];
    const escape = (val: string | number | boolean) => {
      const s = String(val ?? '');
      return s.includes(',') || s.includes('"') || s.includes('\n')
        ? `"${s.replace(/"/g, '""')}"`
        : s;
    };
    const rows = ALL_PROBLEM_ASSIGNMENTS.map((a) => {
      const prog = state.assignments[a.id];
      return [
        a.assignmentNumber,
        a.dateIso,
        a.dsaDay,
        a.dailySlot,
        a.mode,
        a.priority,
        a.title,
        a.difficulty,
        a.topic,
        a.leetcodeSearchLink,
        prog?.status ?? 'Not started',
        prog?.attemptNotes ?? '',
        prog?.timeComplexity ?? '',
        prog?.spaceComplexity ?? '',
        prog?.revisitDate ?? '',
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
      updatedAt: new Date().toISOString(),
    }));
  };

  return (
    <ProgressContext.Provider
      value={{
        state,
        isLoading,
        syncStatus,
        syncError,
        lastSavedAt,
        user,
        authLoading,
        isCloudConfigured: isSupabaseConfigured,
        signIn,
        signUp,
        signOut,
        retrySync,
        setTheme,
        toggleTheme,
        updateAssignmentProgress,
        toggleChecklistItem,
        setCoreJavaSubtopicStatus,
        toggleStudyChecklist,
        updateDayNotes,
        addNote,
        updateNote,
        deleteNote,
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
