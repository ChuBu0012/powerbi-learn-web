import { describe, expect, it } from 'vitest';
import { createDefaultProgress, formatBytes, parseProgress, serializeProgress } from '../storage';
import { filterFormulas, searchCourse } from '../search';
import { calculateCourseMastery, calculateQuizStats, getIncorrectQuestions } from '../quiz';
import type { FormulaItem, QuizQuestion, WeekModule } from '../../types/course';

const sampleFormula: FormulaItem = {
  id: 'f-ytd',
  weekId: '15',
  name: 'TOTALYTD()',
  tool: 'DAX',
  category: 'Time Intelligence',
  dataset: 'Time_Intelligence_Practice.xlsx',
  syntax: 'TOTALYTD(<expression>, <dates>[, <year_end_date>])',
  example: "01TotalYTD = TOTALYTD([TotalSale], 'Date'[Date])",
  explanation: 'คำนวณยอดสะสมตั้งแต่ต้นปีจนถึงวันที่เลือก',
  steps: ['เลือก Base Measure', 'ระบุคอลัมน์วันที่จาก Date Table'],
};

const sampleWeek: WeekModule = {
  id: '15',
  number: 15,
  status: 'active',
  track: 'dax',
  date: '19 Nov 2025',
  title: 'DAX Time Intelligence & Text Functions',
  subtitle: 'TOTALYTD, SAMEPERIODLASTYEAR, ABS/SIGN',
  summary: 'วิเคราะห์ข้อมูลตามช่วงเวลาและจัดการข้อความด้วย DAX',
  interactiveViz: 'dax-combo',
  keyTakeaways: ['ต้องมี Date Table แบบ 1:*'],
  sections: [
    {
      id: 's1',
      title: 'Time Intelligence Rules',
      body: 'ใช้คอลัมน์วันที่จาก Date Table เสมอ',
    },
  ],
  formulas: [sampleFormula],
  exercises: [
    {
      id: 'ex1',
      title: 'ABS & SIGN Practice',
      dataset: 'CalculateSignABS.xlsx',
      goal: 'คำนวณ Deviation และทิศทางยอดขาย',
    },
  ],
  quizzes: [],
  flashcards: [],
  slides: [],
};

describe('storage utilities', () => {
  it('returns default progress on null or corrupt JSON', () => {
    expect(parseProgress(null)).toEqual(createDefaultProgress());
    expect(parseProgress('{invalid json')).toEqual(createDefaultProgress());
    expect(parseProgress(JSON.stringify({ version: 99 }))).toEqual(createDefaultProgress());
  });

  it('round-trips valid progress safely', () => {
    const p = {
      version: 1 as const,
      completedWeeks: ['01', '15'],
      quizAnswers: { q1: 0 },
      knownFlashcards: ['fc1'],
      theme: 'dark' as const,
    };
    expect(parseProgress(serializeProgress(p))).toEqual(p);
  });

  it('formats byte sizes cleanly', () => {
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(2048)).toBe('2.0 KB');
    expect(formatBytes(2 * 1024 * 1024)).toBe('2.0 MB');
  });
});

describe('search utilities', () => {
  it('finds weeks, formulas, and exercises across Thai/English queries', () => {
    expect(searchCourse([sampleWeek], 'totalytd').some((h) => h.type === 'formula')).toBe(true);
    expect(searchCourse([sampleWeek], 'CalculateSignABS').some((h) => h.type === 'exercise')).toBe(true);
    expect(searchCourse([sampleWeek], '   ')).toEqual([]);
  });

  it('filters formulas by tool, weekId, and query', () => {
    expect(filterFormulas([sampleFormula], { tool: 'DAX', weekId: '15', query: 'สะสม' })).toHaveLength(1);
    expect(filterFormulas([sampleFormula], { tool: 'Power Query M' })).toHaveLength(0);
  });
});

describe('quiz and mastery utilities', () => {
  const qs: QuizQuestion[] = [
    { id: 'q1', weekId: '15', question: 'Q1', options: ['A', 'B'], correctIndex: 0, explanation: 'A' },
    { id: 'q2', weekId: '15', question: 'Q2', options: ['A', 'B'], correctIndex: 1, explanation: 'B' },
  ];

  it('computes stats and incorrect questions', () => {
    const stats = calculateQuizStats(qs, { q1: 0, q2: 0 });
    expect(stats).toEqual({ total: 2, answered: 2, correct: 1, accuracyPercent: 50 });
    expect(getIncorrectQuestions(qs, { q1: 0, q2: 0 }).map((q) => q.id)).toEqual(['q2']);
  });

  it('computes course mastery percentage', () => {
    expect(calculateCourseMastery(['01', '02', '03', '04'], ['01', '03'])).toBe(50);
    expect(calculateCourseMastery([], [])).toBe(0);
  });
});
