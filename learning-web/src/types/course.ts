export type TrackId =
  | 'foundation'
  | 'visualization'
  | 'power-query'
  | 'dax'
  | 'milestone';

export type VizType =
  | 'star-schema'
  | 'edit-interaction'
  | 'unpivot-trace'
  | 'dax-combo'
  | 'none';

export type FormulaTool = 'DAX' | 'Power Query M' | 'Power BI UI';

export interface CourseAsset {
  id: string;
  week: string;
  name: string;
  relPath: string;
  ext: string;
  sizeBytes: number;
  url: string;
}

export interface LessonSection {
  id: string;
  title: string;
  badge?: string;
  body: string;
  bullets?: string[];
  menuPath?: string;
  callout?: string;
}

export interface FormulaItem {
  id: string;
  weekId: string;
  name: string;
  tool: FormulaTool;
  category: string;
  dataset: string;
  syntax: string;
  example: string;
  explanation: string;
  steps: string[];
}

export interface ExerciseItem {
  id: string;
  title: string;
  dataset: string;
  goal: string;
  solutionSummary?: string;
}

export interface QuizQuestion {
  id: string;
  weekId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FlashcardItem {
  id: string;
  weekId: string;
  front: string;
  back: string;
  tag: string;
}

export interface SlideItem {
  badge: string;
  title: string;
  body: string;
  code?: string;
}

export interface WeekModule {
  id: string;
  number: number;
  status: 'active' | 'skipped';
  track: TrackId;
  date: string;
  title: string;
  subtitle: string;
  summary: string;
  skippedReason?: string;
  interactiveViz: VizType;
  keyTakeaways: string[];
  sections: LessonSection[];
  formulas: FormulaItem[];
  exercises: ExerciseItem[];
  quizzes: QuizQuestion[];
  flashcards: FlashcardItem[];
  slides: SlideItem[];
}

export interface UserProgress {
  version: 1;
  completedWeeks: string[];
  quizAnswers: Record<string, number>;
  knownFlashcards: string[];
  theme: 'light' | 'dark';
}
