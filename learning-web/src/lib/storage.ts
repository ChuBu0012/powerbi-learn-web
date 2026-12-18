import type { UserProgress } from '../types/course';
import { UserProgressSchema } from '../types/schema';

export const STORAGE_KEY = 'pbi-relearn:v1:progress';

export function createDefaultProgress(): UserProgress {
  return {
    version: 1,
    completedWeeks: [],
    quizAnswers: {},
    knownFlashcards: [],
    theme: 'light',
  };
}

export function parseProgress(raw: string | null): UserProgress {
  if (!raw) return createDefaultProgress();
  try {
    const parsed: unknown = JSON.parse(raw);
    const result = UserProgressSchema.safeParse(parsed);
    if (result.success) {
      return result.data;
    }
    return createDefaultProgress();
  } catch {
    return createDefaultProgress();
  }
}

export function serializeProgress(progress: UserProgress): string {
  return JSON.stringify(progress);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
