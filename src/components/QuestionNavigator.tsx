import React from 'react';
import type { OptionKey, QuizQuestion, StatementKey } from '../types/quiz';

const STATEMENT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

interface QuestionNavigatorProps {
  questions: QuizQuestion[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  mode: 'practice' | 'exam';
  mcAnswers: Record<string, OptionKey>;
  tfAnswers: Record<string, Partial<Record<StatementKey, boolean>>>;
  flaggedIds?: string[];
  onSubmitExam?: () => void;
}

export const QuestionNavigator: React.FC<QuestionNavigatorProps> = ({
  questions,
  currentIndex,
  onSelectIndex,
  mode,
  mcAnswers,
  tfAnswers,
  flaggedIds = [],
  onSubmitExam,
}) => {
  const mcItems = questions
    .map((q, idx) => ({ q, idx }))
    .filter((item) => item.q.type === 'multiple-choice');

  const tfItems = questions
    .map((q, idx) => ({ q, idx }))
    .filter((item) => item.q.type === 'true-false');

  const getButtonStyle = (q: QuizQuestion, idx: number): string => {
    const isCurrent = idx === currentIndex;
    const isFlagged = flaggedIds.includes(q.id);

    if (mode === 'practice') {
      // Xanh dương: Câu đang làm
      if (isCurrent) {
        return 'border-[#2563EB] bg-[#2563EB] text-white ring-2 ring-[#2563EB]/30';
      }

      if (q.type === 'multiple-choice') {
        const ans = mcAnswers[q.id];
        if (!ans) {
          return 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700';
        }
        return ans === q.correctAnswer
          ? 'border-emerald-500 bg-emerald-500 text-white'
          : 'border-red-500 bg-red-500 text-white';
      } else {
        const map = tfAnswers[q.id] ?? {};
        const answeredCount = STATEMENT_KEYS.filter(
          (k) => typeof map[k] === 'boolean'
        ).length;
        if (answeredCount === 0) {
          return 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700';
        }
        const anyWrong = STATEMENT_KEYS.some(
          (k) => typeof map[k] === 'boolean' && map[k] !== q.correctAnswer[k]
        );
        if (answeredCount === 4 && !anyWrong) {
          return 'border-emerald-500 bg-emerald-500 text-white';
        }
        return 'border-red-500 bg-red-500 text-white';
      }
    }

    // Exam mode:
    // Vàng: Câu được đánh dấu xem lại
    // Xanh dương: Đã trả lời đầy đủ
    // Cam: Câu đúng/sai chưa hoàn thành đủ 4 nhận định
    // Xám: Chưa trả lời
    const currentRing = isCurrent
      ? 'ring-2 ring-slate-900 ring-offset-1 dark:ring-white dark:ring-offset-slate-900'
      : '';

    if (isFlagged) {
      return `border-amber-400 bg-amber-400 text-slate-950 ${currentRing}`;
    }

    if (q.type === 'multiple-choice') {
      const answered = Boolean(mcAnswers[q.id]);
      return answered
        ? `border-[#2563EB] bg-[#2563EB] text-white ${currentRing}`
        : `border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 ${currentRing}`;
    } else {
      const map = tfAnswers[q.id] ?? {};
      const count = STATEMENT_KEYS.filter((k) => typeof map[k] === 'boolean').length;
      if (count === 4) {
        return `border-[#2563EB] bg-[#2563EB] text-white ${currentRing}`;
      }
      if (count > 0) {
        return `border-[#F37021] bg-[#F37021] text-white ${currentRing}`;
      }
      return `border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 ${currentRing}`;
    }
  };

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
        Bảng điều hướng câu hỏi
      </h3>

      {/* Legend */}
      {mode === 'practice' ? (
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-slate-200 dark:bg-slate-700" />
            <span>Chưa làm</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-[#2563EB]" />
            <span>Đang làm</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-[#22C55E]" />
            <span>Đúng hoàn toàn</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-[#EF4444]" />
            <span>Sai / chưa đủ</span>
          </div>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-slate-200 dark:bg-slate-700" />
            <span>Chưa trả lời</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-[#2563EB]" />
            <span>Đã đủ đáp án</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-[#F37021]" />
            <span>Đúng/sai thiếu ý</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-amber-400" />
            <span>Xem lại</span>
          </div>
        </div>
      )}

      {/* Part I */}
      {mcItems.length > 0 && (
        <div className="mt-5">
          <p className="mb-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Phần I: Trắc nghiệm ({mcItems.length} câu)
          </p>
          <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-8 lg:grid-cols-6">
            {mcItems.map(({ q, idx }) => (
              <button
                key={q.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                title={`Câu ${q.originalNumber}`}
                className={`flex h-9 w-full items-center justify-center rounded-lg border text-xs font-bold tabular-nums transition-transform active:scale-95 ${getButtonStyle(
                  q,
                  idx
                )}`}
              >
                {q.originalNumber}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Part II */}
      {tfItems.length > 0 && (
        <div className="mt-5">
          <p className="mb-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Phần II: Đúng / Sai ({tfItems.length} câu)
          </p>
          <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-8 lg:grid-cols-6">
            {tfItems.map(({ q, idx }) => (
              <button
                key={q.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                title={`Phần II - Câu ${q.originalNumber}`}
                className={`flex h-9 w-full items-center justify-center rounded-lg border text-xs font-bold tabular-nums transition-transform active:scale-95 ${getButtonStyle(
                  q,
                  idx
                )}`}
              >
                {q.originalNumber}
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === 'exam' && onSubmitExam && (
        <button
          type="button"
          onClick={onSubmitExam}
          className="mt-6 flex min-h-11 w-full items-center justify-center rounded-xl bg-[#F37021] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#d95f17] cursor-pointer"
        >
          Nộp bài kiểm tra
        </button>
      )}
    </aside>
  );
};
