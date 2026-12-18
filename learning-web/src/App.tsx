import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from './hooks/useProgress';
import { useSearchShortcut } from './hooks/useSearch';
import { AppNav } from './components/layout/AppNav';
import { SearchModal } from './components/layout/SearchModal';
import { HomePage } from './pages/HomePage';
import { WeekPage } from './pages/WeekPage';
import { ExplorerPage } from './pages/ExplorerPage';
import { QuizHubPage } from './pages/QuizHubPage';

function AppShell() {
  const { open, setOpen } = useSearchShortcut();

  return (
    <div className="min-h-screen">
      <AppNav onOpenSearch={() => setOpen(true)} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/week/:weekId" element={<WeekPage />} />
        <Route path="/explorer" element={<ExplorerPage />} />
        <Route path="/quiz" element={<QuizHubPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SearchModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ProgressProvider>
  );
}
