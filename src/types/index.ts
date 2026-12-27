export type Category = 'analysis' | 'geometrie' | 'stochastik';

export type DifficultyLevel = 1 | 2 | 3;

export type ExamPart = 'teil-a' | 'teil-b';

export type ConfidenceRating = 'leicht' | 'mittel' | 'schwer';

export type NavRoute = 'bootcamp' | 'dashboard' | 'theory' | 'plan' | 'training' | 'analytics';

export interface TheorySection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface FormulaItem {
  label: string;
  latex: string;
  note?: string;
}

export interface ExampleStep {
  title: string;
  explanation: string;
  math?: string;
}

export interface WorkedExample {
  title: string;
  task: string;
  steps: ExampleStep[];
  result: string;
}

export interface VideoRecommendation {
  title: string;
  channel: string;
  duration: string;
  searchQuery: string;
  url: string;
}

export interface Topic {
  id: string;
  code: string;
  title: string;
  category: Category;
  level: DifficultyLevel;
  levelLabel: 'Grundlagen' | 'Standard' | 'Transfer';
  examRelevance: string;
  summary: string;
  sections: TheorySection[];
  formulas: FormulaItem[];
  example: WorkedExample;
  video: VideoRecommendation;
}

export type QuestionType = 'multiple-choice' | 'free-text';

export interface QuestionOption {
  id: string;
  label: string;
}

export type QuestionDiagramId =
  | 'iqb-ana-2-2'
  | 'iqb-ana-2-3'
  | 'iqb-agla-2-2'
  | 'iqb-sto-2-1';

export interface Question {
  id: string;
  title: string;
  category: Category;
  examPart: ExamPart;
  difficulty: DifficultyLevel;
  difficultyLabel: 'Leicht' | 'Mittel' | 'Schwer';
  type: QuestionType;
  relatedTopicId: string;
  source?: string;
  diagram?: QuestionDiagramId;
  prompt: string;
  hint: string;
  options?: QuestionOption[];
  correctOptionId?: string;
  solutionSteps: ExampleStep[];
  finalAnswer: string;
}

export interface SolvedQuestionRecord {
  correct: boolean;
  confidence: ConfidenceRating;
  difficulty: DifficultyLevel;
  timestamp: number;
}

export interface StudyPlanDay {
  date: string; // YYYY-MM-DD
  topicIds: string[];
  completedTopicIds: string[];
  note?: string;
}

export interface UserProgress {
  uid?: string;
  email: string;
  displayName?: string;
  isCloudAccount?: boolean;
  startTrack?: Category;
  streakDays: number;
  lastActiveDate: string;
  completedTopics: string[];
  weakTopics: string[];
  solvedQuestions: Record<string, SolvedQuestionRecord>;
  studyMinutes: number;
  studyPlan: Record<string, StudyPlanDay>;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  message?: string;
  user?: UserProgress;
}
