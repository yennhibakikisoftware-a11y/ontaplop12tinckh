import { ALL_QUESTIONS } from '../data/questions';
import type {
  ActiveExamSession,
  ExamAttemptRecord,
  PracticeProgressState,
  StatementKey,
  StudentInfo,
} from '../types/quiz';

const KEYS = {
  THEME: 'fpt_tin12_theme_v1',
  STUDENT_INFO: 'fpt_tin12_student_v1',
  PRACTICE_PROGRESS: 'fpt_tin12_practice_v1',
  ACTIVE_EXAM: 'fpt_tin12_active_exam_v1',
  EXAM_HISTORY: 'fpt_tin12_exam_history_v1',
};

const DEFAULT_PRACTICE: PracticeProgressState = {
  mcAnswers: {},
  tfAnswers: {},
  wrongQuestionIds: [],
  lastFilter: 'all',
  lastQuestionId: null,
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Bỏ qua lỗi quota LocalStorage nếu trình duyệt hạn chế
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(KEYS.THEME, theme);
  } catch {
    // ignore
  }
}

export function loadStudentInfo(): StudentInfo {
  return safeRead<StudentInfo>(KEYS.STUDENT_INFO, { fullName: '', className: '' });
}

export function saveStudentInfo(info: StudentInfo): void {
  safeWrite(KEYS.STUDENT_INFO, info);
}

export function loadPracticeProgress(): PracticeProgressState {
  const loaded = safeRead<PracticeProgressState>(KEYS.PRACTICE_PROGRESS, DEFAULT_PRACTICE);
  return {
    mcAnswers: loaded.mcAnswers ?? {},
    tfAnswers: loaded.tfAnswers ?? {},
    wrongQuestionIds: Array.isArray(loaded.wrongQuestionIds) ? loaded.wrongQuestionIds : [],
    lastFilter: loaded.lastFilter ?? 'all',
    lastQuestionId: loaded.lastQuestionId ?? null,
  };
}

export function savePracticeProgress(state: PracticeProgressState): void {
  safeWrite(KEYS.PRACTICE_PROGRESS, state);
}

export function resetPracticeProgress(): PracticeProgressState {
  savePracticeProgress(DEFAULT_PRACTICE);
  return DEFAULT_PRACTICE;
}

export function computePracticeStats(progress: PracticeProgressState): {
  answeredQuestions: number;
  correctQuestions: number;
  wrongQuestions: number;
  totalQuestions: number;
  accuracyPercent: number;
} {
  let answeredQuestions = 0;
  let correctQuestions = 0;
  let wrongQuestions = 0;

  const statementKeys: StatementKey[] = ['a', 'b', 'c', 'd'];

  for (const q of ALL_QUESTIONS) {
    if (q.type === 'multiple-choice') {
      const ans = progress.mcAnswers[q.id];
      if (ans) {
        answeredQuestions += 1;
        if (ans === q.correctAnswer) {
          correctQuestions += 1;
        } else {
          wrongQuestions += 1;
        }
      }
    } else {
      const map = progress.tfAnswers[q.id] ?? {};
      const answeredCount = statementKeys.filter((k) => typeof map[k] === 'boolean').length;
      if (answeredCount > 0) {
        answeredQuestions += 1;
        if (answeredCount === 4) {
          const allRight = statementKeys.every((k) => map[k] === q.correctAnswer[k]);
          if (allRight) {
            correctQuestions += 1;
          } else {
            wrongQuestions += 1;
          }
        } else {
          const anyWrong = statementKeys.some(
            (k) => typeof map[k] === 'boolean' && map[k] !== q.correctAnswer[k]
          );
          if (anyWrong) {
            wrongQuestions += 1;
          }
        }
      }
    }
  }

  const accuracyPercent =
    answeredQuestions > 0 ? Math.round((correctQuestions / answeredQuestions) * 100) : 0;

  return {
    answeredQuestions,
    correctQuestions,
    wrongQuestions,
    totalQuestions: ALL_QUESTIONS.length,
    accuracyPercent,
  };
}

export function loadActiveExamSession(): ActiveExamSession | null {
  return safeRead<ActiveExamSession | null>(KEYS.ACTIVE_EXAM, null);
}

export function saveActiveExamSession(session: ActiveExamSession | null): void {
  if (!session) {
    try {
      localStorage.removeItem(KEYS.ACTIVE_EXAM);
    } catch {
      // ignore
    }
    return;
  }
  safeWrite(KEYS.ACTIVE_EXAM, session);
}

export function loadExamHistory(): ExamAttemptRecord[] {
  const list = safeRead<ExamAttemptRecord[]>(KEYS.EXAM_HISTORY, []);
  return Array.isArray(list) ? list : [];
}

export function saveExamAttempt(record: ExamAttemptRecord): ExamAttemptRecord[] {
  const current = loadExamHistory();
  const updated = [record, ...current];
  safeWrite(KEYS.EXAM_HISTORY, updated);
  return updated;
}

export function clearExamHistory(): void {
  try {
    localStorage.removeItem(KEYS.EXAM_HISTORY);
  } catch {
    // ignore
  }
}

export function getHighestExamScore(history: ExamAttemptRecord[]): number | null {
  if (history.length === 0) return null;
  return history.reduce(
    (max, item) => Math.max(max, item.summary.finalScore10),
    0
  );
}
