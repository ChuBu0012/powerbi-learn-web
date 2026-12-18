import { Link, useLocation } from 'react-router-dom';
import { Moon, Search, Sun } from 'lucide-react';
import { useProgress } from '../../hooks/useProgress';

interface AppNavProps {
  onOpenSearch: () => void;
}

export function AppNav({ onOpenSearch }: AppNavProps) {
  const { pathname } = useLocation();
  const { progress, toggleTheme } = useProgress();

  const navItems = [
    { to: '/', label: 'Overview' },
    { to: '/week/15', label: 'Weeks 01–17' },
    { to: '/explorer', label: 'DAX & M Explorer' },
    { to: '/quiz', label: 'Quiz & Cards' },
  ];

  return (
    <header
      className="sticky top-0 z-40 h-11 w-full border-b"
      style={{
        backgroundColor: 'var(--apple-nav-bg)',
        borderColor: 'var(--apple-border)',
        backdropFilter: 'saturate(180%) blur(20px)',
      }}
    >
      <div className="mx-auto flex h-full max-w-[980px] items-center justify-between px-3 text-sm">
        <div className="flex items-center gap-6">
          <Link to="/" className="font-semibold tracking-tight" style={{ color: 'var(--apple-ink)' }}>
            PowerBI Re-Learn
          </Link>
          <nav className="hidden items-center gap-5 sm:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to.split('/').slice(0, 2).join('/'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-xs font-medium transition-opacity hover:opacity-100"
                  style={{
                    color: active ? 'var(--apple-primary)' : 'var(--apple-muted)',
                    opacity: active ? 1 : 0.85,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="apple-btn-surface flex h-7 items-center gap-1.5 px-2.5 text-xs cursor-pointer"
            aria-label="Open command search"
          >
            <Search className="h-3.5 w-3.5" style={{ color: 'var(--apple-muted)' }} />
            <span className="hidden sm:inline" style={{ color: 'var(--apple-muted)' }}>
              Search
            </span>
            <kbd
              className="rounded px-1 text-[10px] font-semibold"
              style={{ backgroundColor: 'var(--apple-bg)', color: 'var(--apple-muted)' }}
            >
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="apple-btn-surface flex h-7 w-7 items-center justify-center cursor-pointer"
            aria-label="Toggle color theme"
            title={progress.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {progress.theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
