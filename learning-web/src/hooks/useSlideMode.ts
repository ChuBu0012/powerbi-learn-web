import { useCallback, useEffect, useState } from 'react';

export function useSlideMode(slideCount: number) {
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const open = useCallback(() => {
    setIndex(0);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const next = useCallback(() => {
    if (slideCount <= 0) return;
    setIndex((i) => (i + 1) % slideCount);
  }, [slideCount]);

  const prev = useCallback(() => {
    if (slideCount <= 0) return;
    setIndex((i) => (i - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, close, next, prev]);

  return { isOpen, index, open, close, next, prev, setIndex };
}
