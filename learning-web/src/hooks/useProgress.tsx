import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { UserProgress } from '../types/course';
import {
  createDefaultProgress,
  parseProgress,
  serializeProgress,
  STORAGE_KEY,
} from '../lib/storage';

interface ProgressContextValue {
  progress: UserProgress;
  toggleWeekComplete: (weekId: string) => void;
  recordQuizAnswer: (questionId: string, optionIndex: number) => void;
  toggleFlashcardKnown: (cardId: string) => void;
  toggleTheme: () => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => {
    if (typeof window === 'undefined') return createDefaultProgress();
    return parseProgress(window.localStorage.getItem(STORAGE_KEY));
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeProgress(progress));
    } catch {
      // Ignore quota errors in restricted storage environments
    }
    document.documentElement.classList.toggle('dark', progress.theme === 'dark');
  }, [progress]);

  const toggleWeekComplete = useCallback((weekId: string) => {
    setProgress((prev) => {
      const exists = prev.completedWeeks.includes(weekId);
      const completedWeeks = exists
        ? prev.completedWeeks.filter((id) => id !== weekId)
        : [...prev.completedWeeks, weekId];
      return { ...prev, completedWeeks };
    });
  }, []);

  const recordQuizAnswer = useCallback((questionId: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [questionId]: optionIndex },
    }));
  }, []);

  const toggleFlashcardKnown = useCallback((cardId: string) => {
    setProgress((prev) => {
      const exists = prev.knownFlashcards.includes(cardId);
      const knownFlashcards = exists
        ? prev.knownFlashcards.filter((id) => id !== cardId)
        : [...prev.knownFlashcards, cardId];
      return { ...prev, knownFlashcards };
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({ ...createDefaultProgress(), theme: prev.theme }));
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        toggleWeekComplete,
        recordQuizAnswer,
        toggleFlashcardKnown,
        toggleTheme,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
