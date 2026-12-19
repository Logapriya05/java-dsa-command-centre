import React, { useMemo, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  CalendarDays,
  Cloud,
  CloudOff,
  Code2,
  Coffee,
  Database,
  HardDrive,
  LayoutDashboard,
  Menu,
  Moon,
  RefreshCw,
  RotateCcw,
  Settings,
  StickyNote,
  Sun,
  X,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { computeDashboardMetrics, getCurrentRoadmapDay } from '../utils/progressCalculations';

export const Layout: React.FC = () => {
  const { state, toggleTheme, syncStatus, syncError, retrySync, user } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentInfo = useMemo(() => getCurrentRoadmapDay(), []);
  const metrics = useMemo(() => computeDashboardMetrics(state), [state]);

  const navItems = [
    { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/roadmap', label: '54-Day Roadmap', icon: CalendarDays },
    {
      to: `/day/${currentInfo.day.prepDay}`,
      label: `Today (Day ${String(currentInfo.day.prepDay).padStart(2, '0')})`,
      icon: BookOpen,
    },
    { to: '/core-java', label: 'Core Java (4 Days)', icon: Coffee },
    { to: '/problems', label: 'Problem Bank (650)', icon: Database },
    { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    {
      to: '/revision',
      label: 'Revision Centre',
      icon: RotateCcw,
      badge: metrics.revisionBacklog > 0 ? metrics.revisionBacklog : undefined,
    },
    { to: '/notes', label: 'Notes & Journal', icon: StickyNote },
    { to: '/settings', label: 'Settings & Sync', icon: Settings },
  ];

  const renderSyncPill = () => {
    if (syncStatus === 'syncing') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
          <RefreshCw className="h-3 w-3 animate-spin" />
          Syncing...
        </span>
      );
    }
    if (syncStatus === 'synced') {
      return (
        <span
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
          title={user?.email ? `Synced as ${user.email}` : 'Synced'}
        >
          <Cloud className="h-3 w-3" />
          Cloud Synced
        </span>
      );
    }
    if (syncStatus === 'offline-queued') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
          <CloudOff className="h-3 w-3" />
          Offline Queued
        </span>
      );
    }
    if (syncStatus === 'error') {
      return (
        <button
          type="button"
          onClick={() => void retrySync()}
          title={syncError ?? 'Sync error — click to retry'}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-300"
        >
          <AlertCircle className="h-3 w-3" />
          Sync Error (Retry)
        </button>
      );
    }
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
        title="Saved in browser IndexedDB + localStorage"
      >
        <HardDrive className="h-3 w-3" />
        Saved Locally
      </span>
    );
  };

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="flex-1 space-y-1 px-3 py-4">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
              }`
            }
          >
            <span className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </span>
            {item.badge !== undefined && (
              <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                {item.badge}
              </span>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex h-16 items-center gap-2.5 border-b border-slate-200 px-5 dark:border-slate-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-blue-600">
            <Code2 className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">Java + DSA</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">54-Day Command Centre</div>
          </div>
        </div>

        {renderNavLinks()}

        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>Overall Progress</span>
              <span className="tabular-nums font-semibold">{metrics.overallCompletion}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300 dark:bg-blue-500"
                style={{ width: `${metrics.overallCompletion}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>{metrics.completedAssignments}/{metrics.totalAssignments} slots</span>
              <span>{metrics.daysCompleted}/54 days</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative flex w-72 max-w-xs flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-blue-600">
                  <Code2 className="h-4 w-4" />
                </div>
                <span className="text-sm font-semibold">Java + DSA 54-Day</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderNavLinks(() => setMobileOpen(false))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:pl-64 min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-slate-900/90">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm truncate">
              <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Prep Day {String(currentInfo.day.prepDay).padStart(2, '0')}
                {currentInfo.day.dsaDay ? ` (DSA ${String(currentInfo.day.dsaDay).padStart(2, '0')})` : ''} · {currentInfo.day.dateDisplay}
              </span>
              <span className="hidden md:inline text-slate-500 dark:text-slate-400 truncate">
                {currentInfo.day.topic}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {renderSyncPill()}
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              aria-label="Toggle theme"
              title={`Switch to ${state.theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {state.theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
