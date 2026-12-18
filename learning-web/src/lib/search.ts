import type { FormulaItem, FormulaTool, WeekModule } from '../types/course';

export interface SearchHit {
  type: 'week' | 'formula' | 'section' | 'exercise';
  weekId: string;
  title: string;
  subtitle: string;
  badge: string;
  route: string;
}

export function normalizeQuery(q: string): string {
  return q.trim().toLowerCase();
}

export function searchCourse(weeks: WeekModule[], query: string): SearchHit[] {
  const q = normalizeQuery(query);
  if (!q) return [];

  const hits: SearchHit[] = [];

  for (const w of weeks) {
    const weekHaystack = `${w.id} ${w.title} ${w.subtitle} ${w.summary} ${w.keyTakeaways.join(' ')}`.toLowerCase();
    if (weekHaystack.includes(q)) {
      hits.push({
        type: 'week',
        weekId: w.id,
        title: `Week ${w.id} · ${w.title}`,
        subtitle: w.subtitle,
        badge: w.status === 'skipped' ? 'Skipped' : w.track,
        route: `/week/${w.id}`,
      });
    }

    for (const f of w.formulas) {
      const fHaystack = `${f.name} ${f.tool} ${f.category} ${f.syntax} ${f.example} ${f.explanation} ${f.dataset}`.toLowerCase();
      if (fHaystack.includes(q)) {
        hits.push({
          type: 'formula',
          weekId: w.id,
          title: f.name,
          subtitle: f.explanation,
          badge: f.tool,
          route: `/explorer?q=${encodeURIComponent(f.name)}`,
        });
      }
    }

    for (const s of w.sections) {
      const sHaystack = `${s.title} ${s.body} ${s.menuPath ?? ''} ${(s.bullets ?? []).join(' ')}`.toLowerCase();
      if (sHaystack.includes(q)) {
        hits.push({
          type: 'section',
          weekId: w.id,
          title: s.title,
          subtitle: `Week ${w.id} · ${w.title}`,
          badge: s.badge ?? 'Lesson',
          route: `/week/${w.id}`,
        });
      }
    }

    for (const ex of w.exercises) {
      const exHaystack = `${ex.title} ${ex.dataset} ${ex.goal}`.toLowerCase();
      if (exHaystack.includes(q)) {
        hits.push({
          type: 'exercise',
          weekId: w.id,
          title: ex.title,
          subtitle: `Dataset: ${ex.dataset}`,
          badge: `Week ${w.id} Practice`,
          route: `/week/${w.id}`,
        });
      }
    }
  }

  return hits.slice(0, 30);
}

export interface FormulaFilterOptions {
  query?: string;
  tool?: FormulaTool | 'ALL';
  weekId?: string | 'ALL';
}

export function filterFormulas(
  formulas: FormulaItem[],
  opts: FormulaFilterOptions,
): FormulaItem[] {
  const q = normalizeQuery(opts.query ?? '');
  return formulas.filter((f) => {
    if (opts.tool && opts.tool !== 'ALL' && f.tool !== opts.tool) return false;
    if (opts.weekId && opts.weekId !== 'ALL' && f.weekId !== opts.weekId) return false;
    if (!q) return true;
    const hay = `${f.name} ${f.category} ${f.dataset} ${f.syntax} ${f.example} ${f.explanation}`.toLowerCase();
    return hay.includes(q);
  });
}
