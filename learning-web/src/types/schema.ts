import { z } from 'zod';

export const LessonSectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  badge: z.string().optional(),
  body: z.string().min(1),
  bullets: z.array(z.string()).optional(),
  menuPath: z.string().optional(),
  callout: z.string().optional(),
});

export const FormulaItemSchema = z.object({
  id: z.string().min(1),
  weekId: z.string().regex(/^\d{2}$/),
  name: z.string().min(1),
  tool: z.enum(['DAX', 'Power Query M', 'Power BI UI']),
  category: z.string().min(1),
  dataset: z.string().min(1),
  syntax: z.string().min(1),
  example: z.string().min(1),
  explanation: z.string().min(1),
  steps: z.array(z.string().min(1)).min(1),
});

export const ExerciseItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  dataset: z.string().min(1),
  goal: z.string().min(1),
  solutionSummary: z.string().optional(),
});

export const QuizQuestionSchema = z.object({
  id: z.string().min(1),
  weekId: z.string().regex(/^\d{2}$/),
  question: z.string().min(1),
  options: z.array(z.string().min(1)).min(2),
  correctIndex: z.number().int().nonnegative(),
  explanation: z.string().min(1),
}).refine((q) => q.correctIndex < q.options.length, {
  message: 'correctIndex must be within options bounds',
});

export const FlashcardItemSchema = z.object({
  id: z.string().min(1),
  weekId: z.string().regex(/^\d{2}$/),
  front: z.string().min(1),
  back: z.string().min(1),
  tag: z.string().min(1),
});

export const SlideItemSchema = z.object({
  badge: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1),
  code: z.string().optional(),
});

export const WeekModuleSchema = z.object({
  id: z.string().regex(/^\d{2}$/),
  number: z.number().int().min(1).max(17),
  status: z.enum(['active', 'skipped']),
  track: z.enum(['foundation', 'visualization', 'power-query', 'dax', 'milestone']),
  date: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  summary: z.string().min(1),
  skippedReason: z.string().optional(),
  interactiveViz: z.enum([
    'star-schema',
    'edit-interaction',
    'unpivot-trace',
    'dax-combo',
    'none',
  ]),
  keyTakeaways: z.array(z.string()),
  sections: z.array(LessonSectionSchema),
  formulas: z.array(FormulaItemSchema),
  exercises: z.array(ExerciseItemSchema),
  quizzes: z.array(QuizQuestionSchema),
  flashcards: z.array(FlashcardItemSchema),
  slides: z.array(SlideItemSchema),
});

export const UserProgressSchema = z.object({
  version: z.literal(1),
  completedWeeks: z.array(z.string()),
  quizAnswers: z.record(z.string(), z.number().int()),
  knownFlashcards: z.array(z.string()),
  theme: z.enum(['light', 'dark']),
});
