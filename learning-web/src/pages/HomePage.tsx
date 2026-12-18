import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ACTIVE_WEEKS, ALL_FORMULAS, ALL_QUIZZES, ALL_WEEKS, TRACK_META } from '../data';
import { useProgress } from '../hooks/useProgress';
import { calculateCourseMastery, calculateQuizStats } from '../lib/quiz';
import { StarSchemaViz } from '../components/viz/StarSchemaViz';
import { EditInteractionViz } from '../components/viz/EditInteractionViz';

const FEATURED_FORMULAS = ALL_FORMULAS.filter((f) =>
  ['w15-totalytd', 'w15-sply', 'w14-calculate'].includes(f.id),
);

export function HomePage() {
  const { progress } = useProgress();
  const [formulaIdx, setFormulaIdx] = useState(0);

  const mastery = calculateCourseMastery(
    ACTIVE_WEEKS.map((w) => w.id),
    progress.completedWeeks,
  );
  const quizStats = calculateQuizStats(ALL_QUIZZES, progress.quizAnswers);
  const activeFormula = FEATURED_FORMULAS[formulaIdx] ?? ALL_FORMULAS[0];

  return (
    <main className="mx-auto max-w-[980px] px-3 pb-24 pt-11">
      {/* Apple Hero */}
      <section className="mb-11 text-center">
        <span className="text-xs font-semibold tracking-tight" style={{ color: 'var(--apple-decor)' }}>
          INT502 / INT520 · 17-WEEK INTERACTIVE RE-LEARNING
        </span>
        <h1
          className="mt-2.5 text-4xl font-semibold sm:text-[56px]"
          style={{ lineHeight: 1.07, letterSpacing: '-0.28px' }}
        >
          ทบทวน Power BI และ DAX.
          <br />
          คมชัด. เป็นระบบ. เล่นได้จริง.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base" style={{ color: 'var(--apple-muted)' }}>
          รวมเนื้อหา Power Query, Star Schema, Visualization และ DAX จากสัปดาห์ 01–17
          พร้อม Interactive Diagram, Formula Explorer, Quiz และไฟล์ Dataset ดาวน์โหลดได้ทันที
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link to="/week/01" className="apple-btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium">
            เริ่มทบทวนจาก Week 01 <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/explorer" className="apple-btn-outline inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium">
            เปิด DAX & M Explorer
          </Link>
        </div>

        {/* Compact Progress Strip */}
        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-6 rounded-full px-5 py-2 text-xs tnum" style={{ backgroundColor: 'var(--apple-surface)' }}>
          <span>
            ความคืบหน้า: <strong style={{ color: 'var(--apple-primary)' }}>{mastery}%</strong> ({progress.completedWeeks.length}/{ACTIVE_WEEKS.length} บท)
          </span>
          <span>
            Quiz แม่นยำ: <strong style={{ color: 'var(--apple-ink)' }}>{quizStats.accuracyPercent}%</strong> ({quizStats.correct}/{quizStats.answered})
          </span>
          <span>
            Flashcards จำได้: <strong style={{ color: 'var(--apple-ink)' }}>{progress.knownFlashcards.length}</strong> ใบ
          </span>
        </div>
      </section>

      {/* Apple Bento Grid */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <div className="apple-card p-7 md:col-span-7">
          <StarSchemaViz />
        </div>

        <div className="apple-card flex flex-col justify-between p-7 md:col-span-5">
          <div>
            <span className="text-xs font-semibold tracking-tight" style={{ color: 'var(--apple-decor)' }}>
              CURRICULUM · 17 WEEKS
            </span>
            <h2 className="mt-1 text-2xl font-semibold">4 Tracks หลัก</h2>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {(['foundation', 'visualization', 'power-query', 'dax'] as const).map((tid) => {
                const meta = TRACK_META[tid];
                const firstWeek = ALL_WEEKS.find((w) => w.track === tid)?.id ?? '01';
                return (
                  <Link
                    key={tid}
                    to={`/week/${firstWeek}`}
                    className="apple-subcard p-3 transition-opacity hover:opacity-85"
                  >
                    <div className="text-sm font-semibold tnum" style={{ color: tid === 'dax' ? 'var(--apple-primary)' : 'var(--apple-ink)' }}>
                      {meta.range}
                    </div>
                    <div className="mt-0.5 text-xs" style={{ color: 'var(--apple-muted)' }}>
                      {meta.label}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
          <p className="mt-4 text-xs" style={{ color: 'var(--apple-muted)' }}>
            Skipped Milestones: <code>06_present</code> · <code>12_exam</code> · <code>17_present</code>
          </p>
        </div>

        <div className="apple-card p-7 md:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold">DAX Formula Switcher</h3>
            <div className="flex flex-wrap gap-1.5">
              {FEATURED_FORMULAS.map((f, i) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormulaIdx(i)}
                  className="rounded-full px-3 py-1 text-xs font-semibold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: i === formulaIdx ? 'var(--apple-primary)' : 'var(--apple-bg)',
                    color: i === formulaIdx ? '#ffffff' : 'var(--apple-muted)',
                  }}
                >
                  {f.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
          {activeFormula && (
            <>
              <pre className="apple-code mt-3 overflow-x-auto p-3.5 text-xs" style={{ color: 'var(--apple-primary)' }}>
                {activeFormula.example}
              </pre>
              <p className="mt-2.5 text-xs" style={{ color: 'var(--apple-muted)' }}>
                {activeFormula.explanation}
              </p>
            </>
          )}
        </div>

        <div className="apple-card p-7 md:col-span-6">
          <EditInteractionViz />
        </div>
      </section>

      {/* Complete 17-Week Roadmap */}
      <section className="mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-semibold tracking-tight" style={{ color: 'var(--apple-decor)' }}>
              1:1 COURSE ROADMAP
            </span>
            <h2 className="mt-1 text-2xl font-semibold">สารบัญทั้งหมด 17 สัปดาห์</h2>
          </div>
          <Link to="/quiz" className="text-xs font-medium hover:underline" style={{ color: 'var(--apple-accent)' }}>
            ไปที่ Quiz & Flashcards Hub →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_WEEKS.map((w) => {
            const done = progress.completedWeeks.includes(w.id);
            const isSkipped = w.status === 'skipped';
            return (
              <Link
                key={w.id}
                to={`/week/${w.id}`}
                className="apple-card flex flex-col justify-between p-5 transition-opacity hover:opacity-90"
                style={{ opacity: isSkipped ? 0.65 : 1 }}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold tnum" style={{ color: isSkipped ? 'var(--apple-muted)' : 'var(--apple-primary)' }}>
                      WEEK {w.id} · {w.date}
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--apple-primary)' }} />}
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold leading-snug">{w.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs" style={{ color: 'var(--apple-muted)' }}>
                    {w.subtitle}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px]" style={{ color: 'var(--apple-muted)' }}>
                  <span>{isSkipped ? 'Milestone / Skip' : `${w.formulas.length} สูตร · ${w.quizzes.length} Quiz`}</span>
                  <span style={{ color: 'var(--apple-accent)' }}>เปิดบทเรียน →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
