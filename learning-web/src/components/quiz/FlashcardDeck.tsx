import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import type { FlashcardItem } from '../../types/course';
import { useProgress } from '../../hooks/useProgress';

interface FlashcardDeckProps {
  cards: FlashcardItem[];
}

export function FlashcardDeck({ cards }: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const { progress, toggleFlashcardKnown } = useProgress();

  if (cards.length === 0) {
    return (
      <p className="text-sm" style={{ color: 'var(--apple-muted)' }}>
        ไม่มี Flashcards ในหมวดนี้
      </p>
    );
  }

  const safeIndex = index % cards.length;
  const card = cards[safeIndex];
  const isKnown = progress.knownFlashcards.includes(card.id);

  const go = (dir: number) => {
    setFlipped(false);
    setIndex((i) => (i + dir + cards.length) % cards.length);
  };

  return (
    <div className="apple-card p-6">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold uppercase" style={{ color: 'var(--apple-decor)' }}>
          {card.tag} · WEEK {card.weekId}
        </span>
        <span className="tnum" style={{ color: 'var(--apple-muted)' }}>
          Card {safeIndex + 1} / {cards.length}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="apple-subcard mt-4 flex min-h-40 w-full flex-col items-center justify-center p-6 text-center cursor-pointer"
      >
        <span className="mb-2 text-[11px] font-semibold uppercase" style={{ color: 'var(--apple-muted)' }}>
          {flipped ? 'ANSWER (คลิกเพื่อพลิกกลับ)' : 'QUESTION (คลิกเพื่อดูคำตอบ)'}
        </span>
        <p className="text-base font-semibold leading-relaxed" style={{ color: 'var(--apple-ink)' }}>
          {flipped ? card.back : card.front}
        </p>
      </button>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => toggleFlashcardKnown(card.id)}
          className={isKnown ? 'apple-btn-primary flex items-center gap-1.5 px-4 py-1.5 text-xs cursor-pointer' : 'apple-btn-outline flex items-center gap-1.5 px-4 py-1.5 text-xs cursor-pointer'}
        >
          {isKnown ? <Check className="h-3.5 w-3.5" /> : <RotateCcw className="h-3.5 w-3.5" />}
          {isKnown ? 'จำได้แล้ว' : 'ทำเครื่องหมายว่าจำได้'}
        </button>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            className="apple-btn-surface px-3.5 py-1.5 text-xs font-medium cursor-pointer"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="apple-btn-surface px-3.5 py-1.5 text-xs font-medium cursor-pointer"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
