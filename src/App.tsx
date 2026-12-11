import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { Layout } from './components/Layout';
import { OverviewDashboard } from './pages/OverviewDashboard';
import { RoadmapPage } from './pages/RoadmapPage';
import { DailyWorkspacePage } from './pages/DailyWorkspacePage';
import { ProblemBankPage } from './pages/ProblemBankPage';
import { CoreJavaTrackerPage } from './pages/CoreJavaTrackerPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { RevisionCentrePage } from './pages/RevisionCentrePage';
import { NotesJournalPage } from './pages/NotesJournalPage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<OverviewDashboard />} />
            <Route path="roadmap" element={<RoadmapPage />} />
            <Route path="day/:dayNumber" element={<DailyWorkspacePage />} />
            <Route path="problems" element={<ProblemBankPage />} />
            <Route path="core-java" element={<CoreJavaTrackerPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="revision" element={<RevisionCentrePage />} />
            <Route path="notes" element={<NotesJournalPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </ProgressProvider>
  );
}

export default App;
