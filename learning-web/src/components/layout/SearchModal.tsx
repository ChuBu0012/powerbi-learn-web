import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { ALL_WEEKS } from '../../data';
import { searchCourse } from '../../lib/search';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => searchCourse(ALL_WEEKS, query), [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.45)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search course"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-[20px] border"
        style={{ backgroundColor: 'var(--apple-bg)', borderColor: 'var(--apple-border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: 'var(--apple-border)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--apple-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหา Week, สูตร DAX (TOTALYTD, CALCULATE), Power Query (Unpivot, Locale)..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--apple-ink)' }}
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-full cursor-pointer"
            style={{ backgroundColor: 'var(--apple-surface)' }}
            aria-label="Close search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {!query.trim() ? (
            <div className="p-4 text-center text-xs" style={{ color: 'var(--apple-muted)' }}>
              ลองพิมพ์คำว่า <code>TOTALYTD</code>, <code>Unpivot</code>, <code>CALCULATE</code>,{' '}
              <code>Star Schema</code> หรือ <code>Locale</code>
            </div>
          ) : results.length === 0 ? (
            <div className="p-4 text-center text-xs" style={{ color: 'var(--apple-muted)' }}>
              ไม่พบผลลัพธ์สำหรับ "{query}"
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((hit, idx) => (
                <li key={`${hit.type}-${hit.weekId}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => {
                      navigate(hit.route);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-[11px] px-3 py-2.5 text-left cursor-pointer transition-colors hover:opacity-90"
                    style={{ backgroundColor: 'var(--apple-surface)' }}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold" style={{ color: 'var(--apple-ink)' }}>
                        {hit.title}
                      </div>
                      <div className="truncate text-xs" style={{ color: 'var(--apple-muted)' }}>
                        {hit.subtitle}
                      </div>
                    </div>
                    <span
                      className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{
                        backgroundColor: 'var(--apple-bg)',
                        color: 'var(--apple-primary)',
                        border: '1px solid var(--apple-border)',
                      }}
                    >
                      {hit.badge}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
