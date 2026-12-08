export type MasteryLevel = 'new' | 'learning' | 'review' | 'mastered';

export interface ReviewCard {
  id: string;
  question: string;
  answer: string;
  explanation?: string;
  hint?: string;
  tag?: string;
  options?: string[];
  boldTerms?: string[];
  keyPoint?: string;
  greenMemorize?: string[];
  mastery: MasteryLevel;
  bookmarked: boolean;
  reviewCount: number;
  correctCount: number;
  lastReviewedAt?: string;
}

export interface Deck {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  cards: ReviewCard[];
}

export type AppView = 'home' | 'flashcards' | 'test';

export type ThemeMode = 'light' | 'dark';

export type ExamMode = 'practice' | 'exam';

export type TestType =
  | 'mixed'
  | 'mcq'
  | 'identification'
  | 'enumeration'
  | 'modified_tf'
  | 'explain';

export type SingleQuestionType = Exclude<TestType, 'mixed'>;

export interface TestConfig {
  testType: TestType;
  mode: ExamMode;
  scopeDeckId: 'all' | 'weak' | string;
  questionCount: number;
  timeLimitMinutes: number;
}

export interface BaseQuestion {
  id: string;
  cardId?: string;
  deckId: string;
  type: SingleQuestionType;
  topicLabel: string;
  prompt: string;
  keyPoint: string;
  greenMemorize?: string[];
  explanation: string;
  flagged: boolean;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: string[];
  correctAnswer: string;
  distractorReasons?: Record<string, string>;
  selectedOption: string;
}

export interface IdentificationQuestion extends BaseQuestion {
  type: 'identification';
  termChoices: string[];
  correctAnswer: string;
  choiceNotes?: Record<string, string>;
  selectedTerm: string;
}

export interface EnumerationQuestion extends BaseQuestion {
  type: 'enumeration';
  requiredItems: string[];
  distractorItems: string[];
  allChoices: string[];
  distractorNotes?: Record<string, string>;
  selectedItems: string[];
}

export interface ModifiedTfQuestion extends BaseQuestion {
  type: 'modified_tf';
  statementPrefix: string;
  underlinedPart: string;
  statementSuffix: string;
  isTrue: boolean;
  correctionChoices: string[];
  correctCorrection: string;
  selectedTruth: 'true' | 'false' | '';
  selectedCorrection: string;
}

export interface ExplainQuestion extends BaseQuestion {
  type: 'explain';
  targetTerm: string;
  coreConcepts: string[]; // essential short-phrase concepts
  detailConcepts: string[]; // deeper concepts for full explanations
  trapConcepts: string[]; // inaccurate/wrong-topic traps
  allConcepts: string[];
  trapNotes?: Record<string, string>;
  selectedConcepts: string[];
  depthMode: 'short' | 'full';
}

export type ExamQuestion =
  | McqQuestion
  | IdentificationQuestion
  | EnumerationQuestion
  | ModifiedTfQuestion
  | ExplainQuestion;

export interface QuizAttempt {
  id: string;
  deckId: string;
  deckTitle: string;
  mode: ExamMode;
  testType: TestType;
  score: number;
  total: number;
  percentage: number;
  durationSeconds: number;
  completedAt: string;
}

export interface StudyStats {
  cardsReviewedToday: number;
  lastStudyDate: string; // YYYY-MM-DD
  streakDays: number;
  quizHistory: QuizAttempt[];
}

export interface ParsedCardInput {
  question: string;
  answer: string;
  explanation?: string;
  hint?: string;
  tag?: string;
  options?: string[];
}

export interface ParsedImportResult {
  cards: ParsedCardInput[];
  detectedFormat: 'json' | 'csv' | 'tsv' | 'markdown-qa' | 'text-pairs' | 'unknown';
  suggestedTitle?: string;
  suggestedDescription?: string;
  suggestedCategory?: string;
  warnings: string[];
}
