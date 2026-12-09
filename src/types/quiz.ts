export type TopicId =
  | 'html-structure'
  | 'text-formatting'
  | 'lists-tables'
  | 'links-media'
  | 'ai'
  | 'hardware-ports'
  | 'network-protocols'
  | 'resource-sharing'
  | 'cyber-ethics';

export interface TopicInfo {
  id: TopicId;
  name: string;
  shortName: string;
}

export type OptionKey = 'A' | 'B' | 'C' | 'D';
export type StatementKey = 'a' | 'b' | 'c' | 'd';

export interface MultipleChoiceQuestion {
  id: string;
  type: 'multiple-choice';
  originalNumber: number;
  topic: TopicId;
  question: string;
  options: [string, string, string, string];
  correctAnswer: OptionKey;
  explanation: string;
  optionExplanations: Record<OptionKey, string>;
  knowledgeNote: string;
  codeExample?: string;
}

export interface TrueFalseStatement {
  key: StatementKey;
  text: string;
}

export interface TrueFalseQuestion {
  id: string;
  type: 'true-false';
  originalNumber: number;
  topic: TopicId;
  question: string;
  statements: TrueFalseStatement[];
  correctAnswer: Record<StatementKey, boolean>;
  explanation: Record<StatementKey, string>;
  correctedStatements: Partial<Record<StatementKey, string>>;
  knowledgeNote: string;
}

export type QuizQuestion = MultipleChoiceQuestion | TrueFalseQuestion;

export interface TeacherReviewNote {
  id: string;
  questionRef: string;
  issueType: string;
  detail: string;
  teacherDecision: string;
}

export type PracticeFilterMode =
  | 'all'
  | 'multiple-choice'
  | 'true-false'
  | 'wrong-only'
  | TopicId;

export interface PracticeProgressState {
  mcAnswers: Record<string, OptionKey>;
  tfAnswers: Record<string, Partial<Record<StatementKey, boolean>>>;
  wrongQuestionIds: string[];
  lastFilter: PracticeFilterMode;
  lastQuestionId: string | null;
}

export interface StudentInfo {
  fullName: string;
  className: string;
}

export interface ExamAnswers {
  mc: Record<string, OptionKey>;
  tf: Record<string, Partial<Record<StatementKey, boolean>>>;
}

export interface ActiveExamSession {
  student: StudentInfo;
  questionOrderIds: string[];
  shuffled: boolean;
  answers: ExamAnswers;
  flaggedIds: string[];
  currentIndex: number;
  startedAt: number;
  elapsedSeconds: number;
}

export interface TopicScoreBreakdown {
  topicId: TopicId;
  topicName: string;
  shortName: string;
  earnedChoices: number;
  totalChoices: number;
  percentage: number;
}

export interface ExamScoreSummary {
  finalScore10: number;
  totalRawScore: number;
  maxRawScore: number;
  mcRawScore: number;
  mcMaxRawScore: number;
  mcCorrectCount: number;
  mcWrongCount: number;
  tfRawScore: number;
  tfMaxRawScore: number;
  tfCorrectStatements: number;
  tfWrongStatements: number;
  totalCorrectChoices: number;
  totalWrongChoices: number;
  totalChoices: number;
  tfQuestionScores: Record<string, { earned: number; correctCount: number }>;
  topicBreakdown: TopicScoreBreakdown[];
  remark: string;
  weakTopics: TopicScoreBreakdown[];
}

export interface ExamAttemptRecord {
  id: string;
  student: StudentInfo;
  completedAt: string;
  durationSeconds: number;
  shuffled: boolean;
  questionOrderIds: string[];
  answers: ExamAnswers;
  summary: ExamScoreSummary;
}

export type AppView =
  | 'home'
  | 'practice'
  | 'exam-setup'
  | 'exam'
  | 'result'
  | 'review'
  | 'history';
