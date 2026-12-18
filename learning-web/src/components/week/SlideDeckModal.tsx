import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { SlideItem } from '../../types/course';

interface SlideDeckModalProps {
  isOpen: boolean;
  weekTitle: string;
  slides: SlideItem[];
  index: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function SlideDeckModal({
  isOpen,
  weekTitle,
  slides,
  index,
  onClose,
  onNext,
  onPrev,
}: SlideDeckModalProps) {
  if (!isOpen || slides.length === 0) return null;
  const current = slides[index] ?? slides[0];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-12"
      style={{ backgroundColor: 'var(--apple-bg)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`Slide mode for ${weekTitle}`}
    >
      <div className="mx-auto flex w-full max-w-[820px] items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--apple-decor)' }}>
            {current.badge}
          </span>
          <span className="text-xs tnum" style={{ color: 'var(--apple-muted)' }}>
            Slide {index + 1} / {slides.length} · {weekTitle}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="apple-btn-surface flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
          Exit (Esc)
        </button>
      </div>

      <div className="mx-auto my-auto w-full max-w-[780px] py-8">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl" style={{ lineHeight: 1.1 }}>
          {current.title}
        </h2>
        <p className="mt-5 text-lg leading-relaxed sm:text-xl" style={{ color: 'var(--apple-muted)' }}>
          {current.body}
        </p>
        {current.code && (
          <pre className="apple-code mt-6 overflow-x-auto p-4 text-sm">{current.code}</pre>
        )}
      </div>

      <div className="mx-auto flex w-full max-w-[820px] items-center justify-between">
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <span
              key={i}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: i === index ? '24px' : '8px',
                backgroundColor: i === index ? 'var(--apple-primary)' : 'var(--apple-border)',
              }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            className="apple-btn-outline flex items-center gap-1 px-4 py-2 text-sm cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" /> Prev
          </button>
          <button
            type="button"
            onClick={onNext}
            className="apple-btn-primary flex items-center gap-1 px-5 py-2 text-sm cursor-pointer"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
