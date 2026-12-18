import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ALL_FLASHCARDS, ALL_QUIZZES } from '../data';
import { useProgress } from '../hooks/useProgress';
import { calculateQuizStats, getIncorrectQuestions } from '../lib/quiz';
import { QuizRunner } from '../components/quiz/QuizRunner';
import { FlashcardDeck } from '../components/quiz/FlashcardDeck';

export function QuizHubPage() {
  const { progress, resetProgress } = useProgress();
  const [tab, setTab] = useState<'all' | 'wrong' | 'flashcards'>('all');

  const stats = calculateQuizStats(ALL_QUIZZES, progress.quizAnswers);
  const incorrect = getIncorrectQuestions(ALL_QUIZZES, progress.quizAnswers);

  return (
    <main className="mx-auto max-w-[980px] px-3 pb-24 pt-10">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-tight" style={{ color: 'var(--apple-decor)' }}>
            REVIEW & MASTERY HUB
          </span>
          <h1 className="mt-1.5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Quiz & Flashcards รวมทุกสัปดาห์
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--apple-muted)' }}>
            ทบทวนความเข้าใจข้ามบทพร้อมบันทึกคะแนนและสถานะการจำไว้ในเครื่องอัตโนมัติ
          </p>
        </div>

        <button
          type="button"
          onClick={resetProgress}
          className="apple-btn-surface flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> รีเซ็ตความคืบหน้า
        </button>
      </header>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="apple-card p-5 tnum">
          <div className="text-xs font-semibold" style={{ color: 'var(--apple-muted)' }}>
            ตอบแล้ว
          </div>
          <div className="mt-1 text-2xl font-semibold">
            {stats.answered} / {stats.total}
          </div>
        </div>
        <div className="apple-card p-5 tnum">
          <div className="text-xs font-semibold" style={{ color: 'var(--apple-muted)' }}>
            ความแม่นยำ
          </div>
          <div className="mt-1 text-2xl font-semibold" style={{ color: 'var(--apple-primary)' }}>
            {stats.accuracyPercent}%
          </div>
        </div>
        <div className="apple-card p-5 tnum">
          <div className="text-xs font-semibold" style={{ color: 'var(--apple-muted)' }}>
            Flashcards ที่จำได้
          </div>
          <div className="mt-1 text-2xl font-semibold">
            {progress.knownFlashcards.length} / {ALL_FLASHCARDS.length}
          </div>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { id: 'all' as const, label: `All Quizzes (${ALL_QUIZZES.length})` },
          { id: 'wrong' as const, label: `ข้อที่ตอบผิด (${incorrect.length})` },
          { id: 'flashcards' as const, label: `Flashcards (${ALL_FLASHCARDS.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className="rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: tab === t.id ? 'var(--apple-primary)' : 'var(--apple-surface)',
              color: tab === t.id ? '#ffffff' : 'var(--apple-muted)',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'all' && <QuizRunner questions={ALL_QUIZZES} />}
      {tab === 'wrong' &&
        (incorrect.length === 0 ? (
          <div className="apple-card p-8 text-center text-sm" style={{ color: 'var(--apple-muted)' }}>
            ยังไม่มีข้อที่ตอบผิดครับ ลองทำแบบทดสอบในแท็บ All Quizzes ก่อนได้เลย
          </div>
        ) : (
          <QuizRunner questions={incorrect} />
        ))}
      {tab === 'flashcards' && <FlashcardDeck cards={ALL_FLASHCARDS} />}
    </main>
  );
}
