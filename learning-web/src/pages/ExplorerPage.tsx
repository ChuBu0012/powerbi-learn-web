import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ACTIVE_WEEKS, ALL_FORMULAS } from '../data';
import { filterFormulas } from '../lib/search';
import type { FormulaTool } from '../types/course';
import { FormulaCard } from '../components/explorer/FormulaCard';

const TOOLS: Array<FormulaTool | 'ALL'> = ['ALL', 'DAX', 'Power Query M', 'Power BI UI'];

export function ExplorerPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [tool, setTool] = useState<FormulaTool | 'ALL'>('ALL');
  const [weekId, setWeekId] = useState<string | 'ALL'>('ALL');

  const filtered = useMemo(
    () => filterFormulas(ALL_FORMULAS, { query, tool, weekId }),
    [query, tool, weekId],
  );

  return (
    <main className="mx-auto max-w-[980px] px-3 pb-24 pt-10">
      <header className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-tight" style={{ color: 'var(--apple-decor)' }}>
          DAX & POWER QUERY M EXPLORER
        </span>
        <h1 className="mt-1.5 text-3xl font-semibold tracking-tight sm:text-4xl">
          คลังสูตรและขั้นตอนทั้งหมด ({ALL_FORMULAS.length} รายการ)
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--apple-muted)' }}>
          ค้นหาและกรองสูตร DAX, Power Query M และเมนูสำคัญจาก dataset จริงในคลาส พร้อมปุ่ม Copy
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            id="explorer-search"
            name="explorer-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหา เช่น TOTALYTD, CALCULATE, Unpivot, Locale, SIGN..."
            className="apple-subcard w-full px-4 py-2.5 text-sm outline-none"
            style={{ color: 'var(--apple-ink)' }}
          />
          <select
            id="explorer-week"
            name="explorer-week"
            value={weekId}
            onChange={(e) => setWeekId(e.target.value)}
            className="apple-subcard shrink-0 px-3.5 py-2.5 text-sm outline-none"
            style={{ color: 'var(--apple-ink)' }}
            aria-label="Filter by week"
          >
            <option value="ALL">ทุกสัปดาห์</option>
            {ACTIVE_WEEKS.map((w) => (
              <option key={w.id} value={w.id}>
                Week {w.id} · {w.title}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {TOOLS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTool(t)}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: tool === t ? 'var(--apple-primary)' : 'var(--apple-surface)',
                color: tool === t ? '#ffffff' : 'var(--apple-muted)',
              }}
            >
              {t === 'ALL' ? 'ทั้งหมด' : t}
            </button>
          ))}
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="apple-card p-8 text-center text-sm" style={{ color: 'var(--apple-muted)' }}>
          ไม่พบสูตรที่ตรงกับเงื่อนไขการค้นหา
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5">
          {filtered.map((formula) => (
            <FormulaCard key={formula.id} formula={formula} showWeekBadge />
          ))}
        </div>
      )}
    </main>
  );
}
