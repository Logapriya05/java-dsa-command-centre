import React, { useMemo, useState } from 'react';
import { Edit3, Plus, Search, StickyNote, Trash2 } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import type { NoteCategory, NoteEntry } from '../types/progress';

const CATEGORIES: { value: NoteCategory; label: string }[] = [
  { value: 'java-concept', label: 'Java Concept' },
  { value: 'dsa-pattern', label: 'DSA Pattern' },
  { value: 'approach', label: 'Problem Approach' },
  { value: 'mistake', label: 'Mistake Log' },
  { value: 'optimized-solution', label: 'Optimized Solution' },
  { value: 'interview-explanation', label: 'Interview Explanation' },
  { value: 'daily-reflection', label: 'Daily Reflection' },
];

export const NotesJournalPage: React.FC = () => {
  const { state, addNote, updateNote, deleteNote } = useProgress();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | NoteCategory>('all');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<NoteCategory>('dsa-pattern');
  const [dayNumber, setDayNumber] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [content, setContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.notes.filter((n) => {
      if (categoryFilter !== 'all' && n.category !== categoryFilter) return false;
      if (q) {
        const hay = `${n.title} ${n.content} ${n.tags.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [state.notes, search, categoryFilter]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('dsa-pattern');
    setDayNumber('');
    setTagsText('');
    setContent('');
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const parsedDay = dayNumber ? Number(dayNumber) : undefined;

    if (editingId) {
      updateNote(editingId, { title: title.trim(), category, dayNumber: parsedDay, tags, content });
    } else {
      addNote({ title: title.trim(), category, dayNumber: parsedDay, tags, content });
    }
    resetForm();
  };

  const startEdit = (note: NoteEntry) => {
    setEditingId(note.id);
    setTitle(note.title);
    setCategory(note.category);
    setDayNumber(note.dayNumber ? String(note.dayNumber) : '');
    setTagsText(note.tags.join(', '));
    setContent(note.content);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notes &amp; Learning Journal</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Save Java concepts, DSA patterns, mistakes, optimized solutions, and interview explanations.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              setShowForm(true);
            }
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <Plus className="h-4 w-4" />
          <span>{showForm ? 'Close Editor' : 'New Note'}</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="text-base font-semibold">{editingId ? 'Edit Note' : 'Create Note'}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Note title..."
              className="sm:col-span-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as NoteCategory)}
              aria-label="Note category"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-800"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="number"
              min={1}
              max={50}
              value={dayNumber}
              onChange={(e) => setDayNumber(e.target.value)}
              placeholder="Roadmap Day (1–50, optional)"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="Tags (comma separated, e.g. sliding-window, hashmap)"
              className="sm:col-span-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <textarea
            rows={5}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note, invariant, Java snippet, or mistake analysis..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500"
            >
              {editingId ? 'Save Changes' : 'Save Note'}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes by title, content, or tag..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as 'all' | NoteCategory)}
          aria-label="Filter notes by category"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* Notes List */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <StickyNote className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600" />
          <h2 className="mt-3 text-sm font-semibold">No notes yet</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Create your first note above or copy daily reflections directly from a Day Workspace.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {CATEGORIES.find((c) => c.value === note.category)?.label ?? note.category}
                    </span>
                    {note.dayNumber && (
                      <span className="ml-2 font-mono text-[11px] text-blue-600 dark:text-blue-400">
                        Day {String(note.dayNumber).padStart(2, '0')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startEdit(note)}
                      aria-label={`Edit ${note.title}`}
                      className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteNote(note.id)}
                      aria-label={`Delete ${note.title}`}
                      className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <h3 className="mt-2 text-base font-semibold">{note.title}</h3>
                <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {note.content}
                </p>
              </div>

              {note.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                  {note.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
