import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Columns3,
  FileDown,
  GitBranch,
  Layers,
  Play,
  Sparkles,
} from 'lucide-react';
import { ALL_WEEKS, getAssetsForWeek, getWeekById } from '../data';
import { useProgress } from '../hooks/useProgress';
import { useSlideMode } from '../hooks/useSlideMode';
import type { VizType } from '../types/course';
import { StarSchemaViz } from '../components/viz/StarSchemaViz';
import { EditInteractionViz } from '../components/viz/EditInteractionViz';
import { UnpivotTraceViz } from '../components/viz/UnpivotTraceViz';
import { DaxComboChartViz } from '../components/viz/DaxComboChartViz';
import { FormulaCard } from '../components/explorer/FormulaCard';
import { QuizRunner } from '../components/quiz/QuizRunner';
import { FlashcardDeck } from '../components/quiz/FlashcardDeck';
import { AssetDownloadList } from '../components/week/AssetDownloadList';
import { SlideDeckModal } from '../components/week/SlideDeckModal';

function renderInteractiveViz(viz: VizType) {
  switch (viz) {
    case 'star-schema':
      return <StarSchemaViz />;
    case 'edit-interaction':
      return <EditInteractionViz />;
    case 'unpivot-trace':
      return <UnpivotTraceViz />;
    case 'dax-combo':
      return <DaxComboChartViz />;
    default:
      return null;
  }
}

export function WeekPage() {
  const { weekId = '01' } = useParams();
  const week = getWeekById(weekId) ?? ALL_WEEKS[0];
  const assets = getAssetsForWeek(week.id);
  const { progress, toggleWeekComplete } = useProgress();
  const slide = useSlideMode(week.slides.length);

  const [viewMode, setViewMode] = useState<'story' | 'studio'>('story');
  const [studioTab, setStudioTab] = useState<'viz' | 'quiz' | 'files'>('viz');
  const [activeFormulaIdx, setActiveFormulaIdx] = useState(0);

  const isDone = progress.completedWeeks.includes(week.id);
  const currentIndex = ALL_WEEKS.findIndex((w) => w.id === week.id);
  const prevWeek = currentIndex > 0 ? ALL_WEEKS[currentIndex - 1] : null;
  const nextWeek = currentIndex < ALL_WEEKS.length - 1 ? ALL_WEEKS[currentIndex + 1] : null;

  const vizElement = renderInteractiveViz(week.interactiveViz);

  return (
    <div className="pb-24">
      {/* Compact Week Switcher Strip */}
      <div className="border-b" style={{ borderColor: 'var(--apple-border)', backgroundColor: 'var(--apple-surface)' }}>
        <div className="mx-auto flex max-w-[980px] items-center gap-1.5 overflow-x-auto px-3 py-2">
          {ALL_WEEKS.map((w) => {
            const active = w.id === week.id;
            const done = progress.completedWeeks.includes(w.id);
            return (
              <Link
                key={w.id}
                to={`/week/${w.id}`}
                onClick={() => setActiveFormulaIdx(0)}
                className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold tnum transition-colors"
                style={{
                  backgroundColor: active ? 'var(--apple-primary)' : 'var(--apple-bg)',
                  color: active ? '#ffffff' : w.status === 'skipped' ? 'var(--apple-faint)' : 'var(--apple-muted)',
                  border: active ? '1px solid transparent' : '1px solid var(--apple-border)',
                }}
                title={`Week ${w.id}: ${w.title}`}
              >
                {w.id}
                {done ? ' ✓' : ''}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Header */}
      <header className="mx-auto max-w-[980px] px-3 pt-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-tight" style={{ color: 'var(--apple-decor)' }}>
              WEEK {week.id} · {week.date} · {week.track.toUpperCase()}
            </span>
            <h1 className="mt-1.5 text-3xl font-semibold tracking-tight sm:text-4xl">{week.title}</h1>
            <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--apple-muted)' }}>
              {week.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {week.status === 'active' && (
              <>
                <div
                  className="inline-flex rounded-full p-0.5 text-xs"
                  style={{ backgroundColor: 'var(--apple-surface)' }}
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('story')}
                    className="flex items-center gap-1 rounded-full px-3 py-1.5 font-medium cursor-pointer"
                    style={{
                      backgroundColor: viewMode === 'story' ? 'var(--apple-bg)' : 'transparent',
                      color: viewMode === 'story' ? 'var(--apple-ink)' : 'var(--apple-muted)',
                    }}
                  >
                    <GitBranch className="h-3.5 w-3.5" /> Story
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('studio')}
                    className="flex items-center gap-1 rounded-full px-3 py-1.5 font-medium cursor-pointer"
                    style={{
                      backgroundColor: viewMode === 'studio' ? 'var(--apple-bg)' : 'transparent',
                      color: viewMode === 'studio' ? 'var(--apple-ink)' : 'var(--apple-muted)',
                    }}
                  >
                    <Columns3 className="h-3.5 w-3.5" /> Studio
                  </button>
                </div>

                {week.slides.length > 0 && (
                  <button
                    type="button"
                    onClick={slide.open}
                    className="apple-btn-primary flex items-center gap-1.5 px-4 py-2 text-xs font-medium cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> Slide Mode
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggleWeekComplete(week.id)}
                  className={
                    isDone
                      ? 'apple-btn-surface flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold cursor-pointer'
                      : 'apple-btn-outline flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium cursor-pointer'
                  }
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isDone ? 'ทบทวนแล้ว' : 'ทำเครื่องหมายว่าเรียนแล้ว'}
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Skipped Week Milestone View */}
      {week.status === 'skipped' ? (
        <main className="mx-auto mt-8 max-w-[980px] px-3">
          <div className="apple-card p-8">
            <span className="text-xs font-semibold" style={{ color: 'var(--apple-decor)' }}>
              MILESTONE WEEK
            </span>
            <h2 className="mt-1 text-2xl font-semibold">{week.skippedReason}</h2>
            <p className="mt-2 text-sm" style={{ color: 'var(--apple-muted)' }}>
              {week.summary}
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm">
              {week.keyTakeaways.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </main>
      ) : viewMode === 'studio' ? (
        /* 3-Zone Interactive Studio View (Apple Prototype Variant B) */
        <main className="mx-auto mt-8 max-w-[1220px] px-3">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[72px_1fr_360px]">
            <aside
              className="flex flex-row items-center justify-center gap-2 rounded-[20px] p-2 lg:flex-col lg:justify-start lg:py-4"
              style={{ backgroundColor: 'var(--apple-surface)' }}
            >
              {[
                { id: 'viz' as const, label: 'Stage', icon: Layers },
                { id: 'quiz' as const, label: 'Quiz', icon: Sparkles },
                { id: 'files' as const, label: 'Files', icon: FileDown },
              ].map((item) => {
                const Icon = item.icon;
                const active = studioTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStudioTab(item.id)}
                    className="flex h-12 w-12 flex-col items-center justify-center rounded-[11px] text-[10px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--apple-primary)' : 'transparent',
                      color: active ? '#ffffff' : 'var(--apple-muted)',
                    }}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="mt-0.5">{item.label}</span>
                  </button>
                );
              })}
            </aside>

            <section className="space-y-5">
              {studioTab === 'viz' && (
                <>
                  {vizElement && <div className="apple-card p-6">{vizElement}</div>}
                  {week.sections.map((sec) => (
                    <div key={sec.id} className="apple-card p-6">
                      {sec.badge && (
                        <span className="text-xs font-semibold uppercase" style={{ color: 'var(--apple-decor)' }}>
                          {sec.badge}
                        </span>
                      )}
                      <h2 className="mt-1 text-xl font-semibold">{sec.title}</h2>
                      <p className="mt-2 text-sm" style={{ color: 'var(--apple-muted)' }}>
                        {sec.body}
                      </p>
                      {sec.menuPath && (
                        <div className="apple-code mt-3 px-3 py-2 text-xs">{sec.menuPath}</div>
                      )}
                    </div>
                  ))}
                </>
              )}

              {studioTab === 'quiz' && (
                <div className="space-y-5">
                  <QuizRunner questions={week.quizzes} />
                  {week.flashcards.length > 0 && <FlashcardDeck cards={week.flashcards} />}
                </div>
              )}

              {studioTab === 'files' && (
                <div className="apple-card p-6">
                  <h2 className="mb-4 text-xl font-semibold">Course Assets (Week {week.id})</h2>
                  <AssetDownloadList assets={assets} />
                </div>
              )}
            </section>

            <aside className="apple-card flex flex-col gap-4 p-5 h-fit">
              <div className="flex items-center justify-between">
                <strong className="text-sm">Formula Inspector</strong>
                <span className="text-xs font-semibold" style={{ color: 'var(--apple-decor)' }}>
                  {week.formulas.length} รายการ
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {week.formulas.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFormulaIdx(idx)}
                    className="rounded-full px-3 py-1 text-xs font-semibold cursor-pointer"
                    style={{
                      backgroundColor: idx === activeFormulaIdx ? 'var(--apple-primary)' : 'var(--apple-bg)',
                      color: idx === activeFormulaIdx ? '#ffffff' : 'var(--apple-muted)',
                    }}
                  >
                    {f.name.split(' ')[0]}
                  </button>
                ))}
              </div>
              {week.formulas[activeFormulaIdx] && (
                <div className="space-y-2.5 text-xs">
                  <pre className="apple-code overflow-x-auto p-3" style={{ color: 'var(--apple-primary)' }}>
                    {week.formulas[activeFormulaIdx].example}
                  </pre>
                  <p style={{ color: 'var(--apple-muted)' }}>
                    {week.formulas[activeFormulaIdx].explanation}
                  </p>
                  <ol className="list-decimal space-y-1 pl-4" style={{ color: 'var(--apple-muted)' }}>
                    {week.formulas[activeFormulaIdx].steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
              )}
            </aside>
          </div>
        </main>
      ) : (
        /* Timeline Story Spine View (Apple Prototype Variant C) */
        <main className="mx-auto mt-9 max-w-[820px] px-3">
          {/* Key Takeaways */}
          <div className="apple-card mb-8 p-6">
            <span className="text-xs font-semibold uppercase" style={{ color: 'var(--apple-decor)' }}>
              KEY TAKEAWAYS
            </span>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm">
              {week.keyTakeaways.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-9">
            {vizElement && (
              <section className="relative border-l pl-7" style={{ borderColor: 'var(--apple-border)' }}>
                <span
                  className="absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full"
                  style={{ backgroundColor: 'var(--apple-primary)' }}
                />
                <div className="apple-card p-6">{vizElement}</div>
              </section>
            )}

            {week.sections.map((sec, idx) => (
              <section
                key={sec.id}
                className="relative border-l pl-7"
                style={{ borderColor: 'var(--apple-border)' }}
              >
                <span
                  className="absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full"
                  style={{ backgroundColor: 'var(--apple-primary)' }}
                />
                <span className="text-xs font-semibold uppercase" style={{ color: 'var(--apple-decor)' }}>
                  {idx + 1}. {sec.badge ?? 'CONCEPT'}
                </span>
                <h2 className="mt-1 text-2xl font-semibold">{sec.title}</h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--apple-muted)' }}>
                  {sec.body}
                </p>
                {sec.menuPath && (
                  <div className="apple-code mt-3 px-3.5 py-2 text-xs">{sec.menuPath}</div>
                )}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
                    {sec.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="apple-card mt-4 p-4 text-sm">
                    <strong>ข้อควรจำ:</strong> {sec.callout}
                  </div>
                )}
              </section>
            ))}

            {week.formulas.length > 0 && (
              <section className="relative border-l pl-7" style={{ borderColor: 'var(--apple-border)' }}>
                <span
                  className="absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full"
                  style={{ backgroundColor: 'var(--apple-primary)' }}
                />
                <span className="text-xs font-semibold uppercase" style={{ color: 'var(--apple-decor)' }}>
                  FORMULAS & TRANSFORMS
                </span>
                <div className="mt-3 space-y-4">
                  {week.formulas.map((f) => (
                    <FormulaCard key={f.id} formula={f} />
                  ))}
                </div>
              </section>
            )}

            {week.exercises.length > 0 && (
              <section className="relative border-l pl-7" style={{ borderColor: 'var(--apple-border)' }}>
                <span
                  className="absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full"
                  style={{ backgroundColor: 'var(--apple-primary)' }}
                />
                <span className="text-xs font-semibold uppercase" style={{ color: 'var(--apple-decor)' }}>
                  PRACTICE & EXERCISES
                </span>
                <div className="mt-3 space-y-3">
                  {week.exercises.map((ex) => (
                    <div key={ex.id} className="apple-card p-6">
                      <h3 className="text-base font-semibold">{ex.title}</h3>
                      <div className="mt-1 text-xs font-mono" style={{ color: 'var(--apple-primary)' }}>
                        Dataset: {ex.dataset}
                      </div>
                      <p className="mt-2 text-sm" style={{ color: 'var(--apple-muted)' }}>
                        {ex.goal}
                      </p>
                      {ex.solutionSummary && (
                        <p className="mt-2 text-xs" style={{ color: 'var(--apple-ink)' }}>
                          <strong>แนวทางเฉลย:</strong> {ex.solutionSummary}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(week.quizzes.length > 0 || week.flashcards.length > 0) && (
              <section className="relative border-l pl-7" style={{ borderColor: 'var(--apple-border)' }}>
                <span
                  className="absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full"
                  style={{ backgroundColor: 'var(--apple-primary)' }}
                />
                <span className="text-xs font-semibold uppercase" style={{ color: 'var(--apple-decor)' }}>
                  REVIEW QUIZ & FLASHCARDS
                </span>
                <div className="mt-3 space-y-5">
                  <QuizRunner questions={week.quizzes} />
                  {week.flashcards.length > 0 && <FlashcardDeck cards={week.flashcards} />}
                </div>
              </section>
            )}

            <section className="relative pl-7">
              <span
                className="absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full"
                style={{ backgroundColor: 'var(--apple-primary)' }}
              />
              <span className="text-xs font-semibold uppercase" style={{ color: 'var(--apple-decor)' }}>
                DOWNLOADABLE COURSE ASSETS ({assets.length})
              </span>
              <div className="apple-card mt-3 p-6">
                <AssetDownloadList assets={assets} />
              </div>
            </section>
          </div>
        </main>
      )}

      {/* Prev / Next Week Footer */}
      <footer className="mx-auto mt-12 flex max-w-[980px] items-center justify-between px-3">
        {prevWeek ? (
          <Link
            to={`/week/${prevWeek.id}`}
            className="apple-btn-surface flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium"
          >
            <ChevronLeft className="h-4 w-4" /> Week {prevWeek.id}
          </Link>
        ) : (
          <span />
        )}
        {nextWeek ? (
          <Link
            to={`/week/${nextWeek.id}`}
            className="apple-btn-primary flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium"
          >
            Week {nextWeek.id} <ChevronRight className="h-4 w-4" />
          </Link>
        ) : (
          <span />
        )}
      </footer>

      <SlideDeckModal
        isOpen={slide.isOpen}
        weekTitle={`Week ${week.id}: ${week.title}`}
        slides={week.slides}
        index={slide.index}
        onClose={slide.close}
        onNext={slide.next}
        onPrev={slide.prev}
      />
    </div>
  );
}
