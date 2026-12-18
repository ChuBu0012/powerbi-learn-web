import type { CourseAsset, FormulaItem, FlashcardItem, QuizQuestion, TrackId, WeekModule } from '../types/course';
import assetsManifestRaw from './assets-manifest.json';

import { week01 } from './weeks/week01';
import { week02 } from './weeks/week02';
import { week03 } from './weeks/week03';
import { week04 } from './weeks/week04';
import { week05 } from './weeks/week05';
import { week06 } from './weeks/week06';
import { week07 } from './weeks/week07';
import { week08 } from './weeks/week08';
import { week09 } from './weeks/week09';
import { week10 } from './weeks/week10';
import { week11 } from './weeks/week11';
import { week12 } from './weeks/week12';
import { week13 } from './weeks/week13';
import { week14 } from './weeks/week14';
import { week15 } from './weeks/week15';
import { week16 } from './weeks/week16';
import { week17 } from './weeks/week17';

export const ALL_WEEKS: WeekModule[] = [
  week01,
  week02,
  week03,
  week04,
  week05,
  week06,
  week07,
  week08,
  week09,
  week10,
  week11,
  week12,
  week13,
  week14,
  week15,
  week16,
  week17,
];

export const ACTIVE_WEEKS: WeekModule[] = ALL_WEEKS.filter((w) => w.status === 'active');

export const ALL_FORMULAS: FormulaItem[] = ALL_WEEKS.flatMap((w) => w.formulas);
export const ALL_QUIZZES: QuizQuestion[] = ALL_WEEKS.flatMap((w) => w.quizzes);
export const ALL_FLASHCARDS: FlashcardItem[] = ALL_WEEKS.flatMap((w) => w.flashcards);

export const ASSETS_MANIFEST = assetsManifestRaw as Record<string, CourseAsset[]>;

export function getWeekById(id: string): WeekModule | undefined {
  return ALL_WEEKS.find((w) => w.id === id);
}

export function getAssetsForWeek(weekId: string): CourseAsset[] {
  return ASSETS_MANIFEST[weekId] ?? [];
}

export const TRACK_META: Record<
  TrackId,
  { label: string; range: string; description: string }
> = {
  foundation: {
    label: 'Data Warehouse & Analytics',
    range: '01–02',
    description: 'Star Schema, Fact vs Dimension, พื้นฐาน Power BI',
  },
  visualization: {
    label: 'Report & Visualization',
    range: '03–05',
    description: 'Interactions, KPI/Gauge, Map, Tooltip, Drillthrough',
  },
  'power-query': {
    label: 'Power Query & Transform',
    range: '07–11',
    description: 'Merge/Append, Unpivot, Fill Down, Locale, M Lists',
  },
  dax: {
    label: 'DAX & Time Intelligence',
    range: '13–16',
    description: 'Measures, CALCULATE, Iterators, Text & Time Intelligence',
  },
  milestone: {
    label: 'Milestone / Skip',
    range: '06, 12, 17',
    description: 'สัปดาห์สอบและนำเสนอผลงาน',
  },
};
