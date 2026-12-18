import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALL_WEEKS, ASSETS_MANIFEST } from '../index';
import { WeekModuleSchema } from '../../types/schema';

describe('17-week course content schema & asset integrity', () => {
  it('contains all 17 weeks in strict 01..17 order', () => {
    expect(ALL_WEEKS).toHaveLength(17);
    const ids = ALL_WEEKS.map((w) => w.id);
    expect(ids).toEqual([
      '01', '02', '03', '04', '05', '06', '07', '08', '09',
      '10', '11', '12', '13', '14', '15', '16', '17',
    ]);
  });

  it('validates every week module against WeekModuleSchema', () => {
    for (const week of ALL_WEEKS) {
      const parsed = WeekModuleSchema.safeParse(week);
      expect(parsed.success, `Week ${week.id} failed schema validation`).toBe(true);
    }
  });

  it('ensures every active week has sections, formulas, quizzes, and slides', () => {
    const active = ALL_WEEKS.filter((w) => w.status === 'active');
    expect(active).toHaveLength(14);
    for (const w of active) {
      expect(w.sections.length, `Week ${w.id} sections`).toBeGreaterThan(0);
      expect(w.formulas.length, `Week ${w.id} formulas`).toBeGreaterThan(0);
      expect(w.quizzes.length, `Week ${w.id} quizzes`).toBeGreaterThan(0);
      expect(w.slides.length, `Week ${w.id} slides`).toBeGreaterThan(0);
    }
  });

  it('verifies every asset in assets-manifest.json exists on disk in public/downloads/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    let count = 0;
    for (const [week, assets] of Object.entries(ASSETS_MANIFEST)) {
      for (const asset of assets) {
        const filePath = path.join(publicDir, 'downloads', week, asset.relPath);
        expect(fs.existsSync(filePath), `Missing synced asset: ${filePath}`).toBe(true);
        count += 1;
      }
    }
    expect(count).toBeGreaterThan(50);
  });
});
