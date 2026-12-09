import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Home,
  History,
  RotateCcw,
} from 'lucide-react';
import { ALL_QUESTIONS, TOPICS } from '../data/questions';
import type {
  ExamAttemptRecord,
  QuizQuestion,
  StatementKey,
  TopicId,
} from '../types/quiz';
import { QuestionCard } from './QuestionCard';

const STATEMENT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

type ReviewFilter = 'wrong' | 'all' | 'correct';

interface ReviewPageProps {
  record: ExamAttemptRecord;
  embedded?: boolean;
  onPracticeWrong: (wrongIds: string[]) => void;
  onRetakeExam?: () => void;
  onOpenHistory?: () => void;
  onGoHome?: () => void;
}

export const ReviewPage: React.FC<ReviewPageProps> = ({
  record,
  embedded = false,
  onPracticeWrong,
  onRetakeExam,
  onOpenHistory,
  onGoHome,
}) => {
  const [statusFilter, setStatusFilter] = useState<ReviewFilter>('wrong');
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all-topics'>('all-topics');

  const orderedQuestions: QuizQuestion[] = useMemo(() => {
    const map = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
    const fromOrder = record.questionOrderIds
      .map((id) => map.get(id))
      .filter((q): q is QuizQuestion => Boolean(q));
    return fromOrder.length === ALL_QUESTIONS.length ? fromOrder : ALL_QUESTIONS;
  }, [record.questionOrderIds]);

  const isQuestionCompletelyCorrect = (q: QuizQuestion): boolean => {
    if (q.type === 'multiple-choice') {
      return record.answers.mc[q.id] === q.correctAnswer;
    }
    const map = record.answers.tf[q.id] ?? {};
    return STATEMENT_KEYS.every((k) => map[k] === q.correctAnswer[k]);
  };

  const wrongIds = useMemo(
    () => orderedQuestions.filter((q) => !isQuestionCompletelyCorrect(q)).map((q) => q.id),
    [orderedQuestions, record.answers]
  );

  const correctCount = orderedQuestions.length - wrongIds.length;

  const filteredList = useMemo(() => {
    return orderedQuestions.filter((q) => {
      if (topicFilter !== 'all-topics' && q.topic !== topicFilter) return false;
      const isRight = isQuestionCompletelyCorrect(q);
      if (statusFilter === 'wrong') return !isRight;
      if (statusFilter === 'correct') return isRight;
      return true;
    });
  }, [orderedQuestions, statusFilter, topicFilter, record.answers]);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-950 dark:text-white">
              Xem lại và giải thích chi tiết bài làm
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {wrongIds.length > 0
                ? `Có ${wrongIds.length} câu làm sai hoặc chưa đúng hoàn toàn cần chú ý xem lại.`
                : 'Tuyệt vời! Em đã trả lời đúng hoàn toàn cả 54 câu hỏi.'}
            </p>
          </div>

          {wrongIds.length > 0 && (
            <button
              type="button"
              onClick={() => onPracticeWrong(wrongIds)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#F37021] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#d95f17] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
              ÔN TẬP LẠI {wrongIds.length} CÂU SAI
            </button>
          )}
        </div>

        {/* Filter Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            {[
              {
                id: 'wrong' as const,
                label: `Chỉ xem câu sai (${wrongIds.length})`,
              },
              {
                id: 'correct' as const,
                label: `Chỉ xem câu đúng (${correctCount})`,
              },
              {
                id: 'all' as const,
                label: `Tất cả câu hỏi (${orderedQuestions.length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  statusFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Lọc câu hỏi theo chủ đề"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value as TopicId | 'all-topics')}
            className="min-h-10 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-[#2563EB] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all-topics">Tất cả 9 chủ đề kiến thức</option>
            {TOPICS.map((t, i) => (
              <option key={t.id} value={t.id}>
                {i + 1}. {t.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Question List */}
      {filteredList.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#22C55E]" />
          <p className="mt-3 text-base font-bold text-slate-900 dark:text-white">
            Không có câu hỏi nào khớp với bộ lọc hiện tại
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Hãy chuyển sang tab &quot;Tất cả câu hỏi&quot; hoặc chọn chủ đề khác.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredList.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              mode="review"
              selectedMc={record.answers.mc[q.id]}
              selectedTf={record.answers.tf[q.id]}
              tfScoreInfo={record.summary.tfQuestionScores[q.id]}
            />
          ))}
        </div>
      )}

      {!embedded && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {onRetakeExam && (
            <button
              type="button"
              onClick={onRetakeExam}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 cursor-pointer"
            >
              LÀM LẠI BÀI KIỂM TRA
            </button>
          )}
          {onOpenHistory && (
            <button
              type="button"
              onClick={onOpenHistory}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <History className="h-4 w-4" />
              XEM LỊCH SỬ KIỂM TRA
            </button>
          )}
          {onGoHome && (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Home className="h-4 w-4" />
              QUAY VỀ TRANG CHỦ
            </button>
          )}
        </div>
      )}
    </section>
  );
};
