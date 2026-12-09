import {
  ALL_QUESTIONS,
  MULTIPLE_CHOICE_QUESTIONS,
  TOPICS,
  TRUE_FALSE_QUESTIONS,
} from '../data/questions';
import type {
  ExamAnswers,
  ExamScoreSummary,
  OptionKey,
  StatementKey,
  TopicId,
  TopicScoreBreakdown,
} from '../types/quiz';

/**
 * Cấu hình công thức chấm điểm mô phỏng đề thi tốt nghiệp THPT.
 * Giáo viên có thể dễ dàng điều chỉnh hệ số tại đây.
 */
export const SCORING_CONFIG = {
  mcPointsPerCorrect: 0.25,
  tfPointsByCorrectCount: {
    0: 0,
    1: 0.1,
    2: 0.25,
    3: 0.5,
    4: 1.0,
  } as Record<number, number>,
  scaleBase: 10,
};

const STATEMENT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

export function calculateTrueFalsePoints(correctCount: number): number {
  const clamped = Math.max(0, Math.min(4, correctCount));
  return SCORING_CONFIG.tfPointsByCorrectCount[clamped] ?? 0;
}

export function getAutomaticRemark(score10: number): string {
  if (score10 >= 9) {
    return 'Xuất sắc! Em đã nắm vững kiến thức.';
  }
  if (score10 >= 8) {
    return 'Rất tốt! Hãy tiếp tục phát huy.';
  }
  if (score10 >= 6.5) {
    return 'Khá tốt! Em cần củng cố thêm một số nội dung.';
  }
  if (score10 >= 5) {
    return 'Em cần luyện tập thêm.';
  }
  return 'Hãy quay lại chế độ ôn tập để củng cố kiến thức.';
}

export function gradeExam(answers: ExamAnswers): ExamScoreSummary {
  let mcCorrectCount = 0;
  let mcWrongCount = 0;

  const topicStats: Record<TopicId, { earned: number; total: number }> = {
    'html-structure': { earned: 0, total: 0 },
    'text-formatting': { earned: 0, total: 0 },
    'lists-tables': { earned: 0, total: 0 },
    'links-media': { earned: 0, total: 0 },
    ai: { earned: 0, total: 0 },
    'hardware-ports': { earned: 0, total: 0 },
    'network-protocols': { earned: 0, total: 0 },
    'resource-sharing': { earned: 0, total: 0 },
    'cyber-ethics': { earned: 0, total: 0 },
  };

  for (const q of MULTIPLE_CHOICE_QUESTIONS) {
    const selected: OptionKey | undefined = answers.mc[q.id];
    const isCorrect = selected === q.correctAnswer;
    topicStats[q.topic].total += 1;
    if (isCorrect) {
      mcCorrectCount += 1;
      topicStats[q.topic].earned += 1;
    } else {
      mcWrongCount += 1;
    }
  }

  let tfRawScore = 0;
  let tfCorrectStatements = 0;
  let tfWrongStatements = 0;
  const tfQuestionScores: Record<string, { earned: number; correctCount: number }> = {};

  for (const q of TRUE_FALSE_QUESTIONS) {
    const studentMap = answers.tf[q.id] ?? {};
    let qCorrectCount = 0;
    for (const key of STATEMENT_KEYS) {
      topicStats[q.topic].total += 1;
      if (studentMap[key] === q.correctAnswer[key]) {
        qCorrectCount += 1;
        tfCorrectStatements += 1;
        topicStats[q.topic].earned += 1;
      } else {
        tfWrongStatements += 1;
      }
    }
    const earned = calculateTrueFalsePoints(qCorrectCount);
    tfRawScore += earned;
    tfQuestionScores[q.id] = { earned, correctCount: qCorrectCount };
  }

  const mcRawScore = roundTo2(mcCorrectCount * SCORING_CONFIG.mcPointsPerCorrect);
  const mcMaxRawScore = roundTo2(
    MULTIPLE_CHOICE_QUESTIONS.length * SCORING_CONFIG.mcPointsPerCorrect
  );
  const tfMaxRawScore = roundTo2(TRUE_FALSE_QUESTIONS.length * 1.0);
  tfRawScore = roundTo2(tfRawScore);

  const totalRawScore = roundTo2(mcRawScore + tfRawScore);
  const maxRawScore = roundTo2(mcMaxRawScore + tfMaxRawScore); // 11.75 + 7 = 18.75

  const rawScaled =
    maxRawScore > 0 ? (totalRawScore / maxRawScore) * SCORING_CONFIG.scaleBase : 0;
  const finalScore10 = Math.min(10, Math.max(0, roundTo2(rawScaled)));

  const totalCorrectChoices = mcCorrectCount + tfCorrectStatements;
  const totalWrongChoices = mcWrongCount + tfWrongStatements;
  const totalChoices = totalCorrectChoices + totalWrongChoices;

  const topicBreakdown: TopicScoreBreakdown[] = TOPICS.map((t) => {
    const stat = topicStats[t.id];
    const percentage =
      stat.total > 0 ? Math.round((stat.earned / stat.total) * 100) : 0;
    return {
      topicId: t.id,
      topicName: t.name,
      shortName: t.shortName,
      earnedChoices: stat.earned,
      totalChoices: stat.total,
      percentage,
    };
  });

  const weakTopics = topicBreakdown
    .filter((t) => t.percentage < 80)
    .sort((a, b) => a.percentage - b.percentage);

  return {
    finalScore10,
    totalRawScore,
    maxRawScore,
    mcRawScore,
    mcMaxRawScore,
    mcCorrectCount,
    mcWrongCount,
    tfRawScore,
    tfMaxRawScore,
    tfCorrectStatements,
    tfWrongStatements,
    totalCorrectChoices,
    totalWrongChoices,
    totalChoices,
    tfQuestionScores,
    topicBreakdown,
    remark: getAutomaticRemark(finalScore10),
    weakTopics,
  };
}

export function roundTo2(num: number): number {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

export function countCompletedChoices(answers: ExamAnswers): {
  completed: number;
  total: number;
} {
  let completed = 0;
  for (const q of MULTIPLE_CHOICE_QUESTIONS) {
    if (answers.mc[q.id]) {
      completed += 1;
    }
  }
  for (const q of TRUE_FALSE_QUESTIONS) {
    const map = answers.tf[q.id];
    if (map) {
      for (const key of STATEMENT_KEYS) {
        if (typeof map[key] === 'boolean') {
          completed += 1;
        }
      }
    }
  }
  return {
    completed,
    total: MULTIPLE_CHOICE_QUESTIONS.length + TRUE_FALSE_QUESTIONS.length * 4,
  };
}

export interface MissingQuestionInfo {
  questionId: string;
  label: string;
  orderIndex: number;
  missingStatements?: StatementKey[];
}

export function getMissingExamQuestions(
  answers: ExamAnswers,
  questionOrderIds: string[]
): MissingQuestionInfo[] {
  const missing: MissingQuestionInfo[] = [];
  questionOrderIds.forEach((qId, idx) => {
    const q = ALL_QUESTIONS.find((item) => item.id === qId);
    if (!q) return;
    if (q.type === 'multiple-choice') {
      if (!answers.mc[q.id]) {
        missing.push({
          questionId: q.id,
          label: `Phần I - Câu ${q.originalNumber}`,
          orderIndex: idx,
        });
      }
    } else {
      const map = answers.tf[q.id] ?? {};
      const missingKeys = STATEMENT_KEYS.filter((k) => typeof map[k] !== 'boolean');
      if (missingKeys.length > 0) {
        missing.push({
          questionId: q.id,
          label: `Phần II - Câu ${q.originalNumber} (ý ${missingKeys.join(', ')})`,
          orderIndex: idx,
          missingStatements: missingKeys,
        });
      }
    }
  });
  return missing;
}

export function getExamWrongQuestionIds(answers: ExamAnswers): string[] {
  const wrongIds: string[] = [];
  for (const q of ALL_QUESTIONS) {
    if (q.type === 'multiple-choice') {
      if (answers.mc[q.id] !== q.correctAnswer) {
        wrongIds.push(q.id);
      }
    } else {
      const map = answers.tf[q.id] ?? {};
      const allCorrect = STATEMENT_KEYS.every((k) => map[k] === q.correctAnswer[k]);
      if (!allCorrect) {
        wrongIds.push(q.id);
      }
    }
  }
  return wrongIds;
}

export function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDateTimeVi(isoString: string): string {
  try {
    const d = new Date(isoString);
    return new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(d);
  } catch {
    return isoString;
  }
}
