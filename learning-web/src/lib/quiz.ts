import type { QuizQuestion } from '../types/course';

export interface QuizStats {
  total: number;
  answered: number;
  correct: number;
  accuracyPercent: number;
}

export function calculateQuizStats(
  questions: QuizQuestion[],
  answers: Record<string, number>,
): QuizStats {
  const total = questions.length;
  let answered = 0;
  let correct = 0;

  for (const q of questions) {
    const picked = answers[q.id];
    if (typeof picked === 'number') {
      answered += 1;
      if (picked === q.correctIndex) {
        correct += 1;
      }
    }
  }

  const accuracyPercent = answered === 0 ? 0 : Math.round((correct / answered) * 100);
  return { total, answered, correct, accuracyPercent };
}

export function getIncorrectQuestions(
  questions: QuizQuestion[],
  answers: Record<string, number>,
): QuizQuestion[] {
  return questions.filter((q) => {
    const picked = answers[q.id];
    return typeof picked === 'number' && picked !== q.correctIndex;
  });
}

export function calculateCourseMastery(
  activeWeekIds: string[],
  completedWeeks: string[],
): number {
  if (activeWeekIds.length === 0) return 0;
  const doneSet = new Set(completedWeeks);
  const doneCount = activeWeekIds.filter((id) => doneSet.has(id)).length;
  return Math.round((doneCount / activeWeekIds.length) * 100);
}
