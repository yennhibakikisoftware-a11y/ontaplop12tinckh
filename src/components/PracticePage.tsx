import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  LayoutGrid,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ALL_QUESTIONS,
  MULTIPLE_CHOICE_QUESTIONS,
  TOPICS,
  TRUE_FALSE_QUESTIONS,
} from '../data/questions';
import type {
  OptionKey,
  PracticeFilterMode,
  PracticeProgressState,
  QuizQuestion,
  StatementKey,
} from '../types/quiz';
import { computePracticeStats } from '../utils/storage';
import { QuestionCard } from './QuestionCard';
import { QuestionNavigator } from './QuestionNavigator';

const STATEMENT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

interface PracticePageProps {
  progress: PracticeProgressState;
  onUpdateProgress: (next: PracticeProgressState) => void;
  onResetProgress: () => void;
  onGoHome: () => void;
}

export const PracticePage: React.FC<PracticePageProps> = ({
  progress,
  onUpdateProgress,
  onResetProgress,
  onGoHome,
}) => {
  const [filter, setFilter] = useState<PracticeFilterMode>(progress.lastFilter || 'all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showNavPanel, setShowNavPanel] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const filteredQuestions: QuizQuestion[] = useMemo(() => {
    if (filter === 'all') return ALL_QUESTIONS;
    if (filter === 'multiple-choice') return MULTIPLE_CHOICE_QUESTIONS;
    if (filter === 'true-false') return TRUE_FALSE_QUESTIONS;
    if (filter === 'wrong-only') {
      return ALL_QUESTIONS.filter((q) => progress.wrongQuestionIds.includes(q.id));
    }
    return ALL_QUESTIONS.filter((q) => q.topic === filter);
  }, [filter, progress.wrongQuestionIds]);

  // Keep index valid when filter changes
  useEffect(() => {
    if (progress.lastQuestionId && filteredQuestions.length > 0) {
      const idx = filteredQuestions.findIndex((q) => q.id === progress.lastQuestionId);
      if (idx >= 0) {
        setCurrentIndex(idx);
        return;
      }
    }
    setCurrentIndex(0);
  }, [filter, filteredQuestions.length]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredQuestions.length - 1));
  const currentQuestion = filteredQuestions[safeIndex];
  const stats = useMemo(() => computePracticeStats(progress), [progress]);

  const handleFilterChange = (nextFilter: PracticeFilterMode) => {
    setFilter(nextFilter);
    setCurrentIndex(0);
    onUpdateProgress({
      ...progress,
      lastFilter: nextFilter,
      lastQuestionId: null,
    });
  };

  const handleSelectIndex = (idx: number) => {
    setCurrentIndex(idx);
    setShowNavPanel(false);
    const q = filteredQuestions[idx];
    if (q) {
      onUpdateProgress({
        ...progress,
        lastFilter: filter,
        lastQuestionId: q.id,
      });
    }
  };

  const handleSelectMc = (qId: string, option: OptionKey) => {
    const q = ALL_QUESTIONS.find((item) => item.id === qId);
    if (!q || q.type !== 'multiple-choice') return;

    const isCorrect = option === q.correctAnswer;
    const nextWrong = new Set(progress.wrongQuestionIds);
    if (isCorrect) {
      nextWrong.delete(qId);
    } else {
      nextWrong.add(qId);
    }

    onUpdateProgress({
      ...progress,
      mcAnswers: {
        ...progress.mcAnswers,
        [qId]: option,
      },
      wrongQuestionIds: Array.from(nextWrong),
      lastFilter: filter,
      lastQuestionId: qId,
    });
  };

  const handleSelectTf = (qId: string, stmtKey: StatementKey, val: boolean) => {
    const q = ALL_QUESTIONS.find((item) => item.id === qId);
    if (!q || q.type !== 'true-false') return;

    const prevMap = progress.tfAnswers[qId] ?? {};
    const nextMap = {
      ...prevMap,
      [stmtKey]: val,
    };

    const nextWrong = new Set(progress.wrongQuestionIds);
    const answeredKeys = STATEMENT_KEYS.filter(
      (k) => typeof nextMap[k] === 'boolean'
    );
    const anyWrong = answeredKeys.some((k) => nextMap[k] !== q.correctAnswer[k]);

    if (anyWrong) {
      nextWrong.add(qId);
    } else if (answeredKeys.length === 4) {
      nextWrong.delete(qId);
    }

    onUpdateProgress({
      ...progress,
      tfAnswers: {
        ...progress.tfAnswers,
        [qId]: nextMap,
      },
      wrongQuestionIds: Array.from(nextWrong),
      lastFilter: filter,
      lastQuestionId: qId,
    });
  };

  const handleClearSingleQuestion = (qId: string) => {
    const nextMc = { ...progress.mcAnswers };
    delete nextMc[qId];
    const nextTf = { ...progress.tfAnswers };
    delete nextTf[qId];
    onUpdateProgress({
      ...progress,
      mcAnswers: nextMc,
      tfAnswers: nextTf,
    });
  };

  const completionPct =
    filteredQuestions.length > 0
      ? Math.round(((safeIndex + 1) / filteredQuestions.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Top Toolbar: Filter & Stats */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Home className="h-3.5 w-3.5" />
              Trang chủ
            </button>
            <h1 className="text-lg font-bold text-slate-950 dark:text-white">
              Chế độ Ôn tập kiến thức
            </h1>
          </div>

          {/* Mode Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {[
                { id: 'all' as const, label: 'Tất cả (54)' },
                { id: 'multiple-choice' as const, label: 'Trắc nghiệm (47)' },
                { id: 'true-false' as const, label: 'Đúng/Sai (7)' },
                {
                  id: 'wrong-only' as const,
                  label: `Câu sai (${progress.wrongQuestionIds.length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Topic Selector */}
            <select
              aria-label="Lọc theo chủ đề kiến thức"
              value={
                TOPICS.some((t) => t.id === filter) ? filter : ''
              }
              onChange={(e) => {
                if (e.target.value) {
                  handleFilterChange(e.target.value as PracticeFilterMode);
                }
              }}
              className="min-h-10 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-[#2563EB] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="" disabled>
                Chọn theo chủ đề...
              </option>
              {TOPICS.map((t, i) => (
                <option key={t.id} value={t.id}>
                  {i + 1}. {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Stats & Progress Bar */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs sm:grid-cols-5 dark:border-slate-800">
          <div>
            <span className="text-slate-500 dark:text-slate-400">Câu hiện tại</span>
            <p className="mt-0.5 text-sm font-bold tabular-nums text-slate-900 dark:text-white">
              {filteredQuestions.length > 0
                ? `${safeIndex + 1} / ${filteredQuestions.length}`
                : '0 / 0'}
            </p>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400">Đã làm (toàn đề)</span>
            <p className="mt-0.5 text-sm font-bold tabular-nums text-slate-900 dark:text-white">
              {stats.answeredQuestions} / {stats.totalQuestions}
            </p>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400">Số câu đúng</span>
            <p className="mt-0.5 text-sm font-bold tabular-nums text-[#22C55E]">
              {stats.correctQuestions} câu
            </p>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400">Số câu sai</span>
            <p className="mt-0.5 text-sm font-bold tabular-nums text-[#EF4444]">
              {stats.wrongQuestions} câu
            </p>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400">Tỉ lệ chính xác</span>
            <p className="mt-0.5 text-sm font-bold tabular-nums text-[#2563EB] dark:text-sky-400">
              {stats.accuracyPercent}%
            </p>
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-[#F37021] transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      {/* Main Content Grid */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#22C55E]" />
          <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
            Không có câu hỏi nào trong danh sách này
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {filter === 'wrong-only'
              ? 'Tuyệt vời! Hiện tại em chưa có câu hỏi nào trả lời sai cần ôn tập lại.'
              : 'Vui lòng chọn bộ lọc khác để tiếp tục luyện tập.'}
          </p>
          <button
            type="button"
            onClick={() => handleFilterChange('all')}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#F37021] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#d95f17] cursor-pointer"
          >
            Ôn tập toàn bộ 54 câu hỏi
          </button>
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
              >
                <QuestionCard
                  question={currentQuestion}
                  displayIndex={safeIndex}
                  totalInSet={filteredQuestions.length}
                  mode="practice"
                  selectedMc={progress.mcAnswers[currentQuestion.id]}
                  selectedTf={progress.tfAnswers[currentQuestion.id]}
                  onSelectMc={(opt) => handleSelectMc(currentQuestion.id, opt)}
                  onSelectTf={(k, val) => handleSelectTf(currentQuestion.id, k, val)}
                />
              </motion.div>
            </AnimatePresence>

            {/* Bottom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => handleSelectIndex(Math.max(0, safeIndex - 1))}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Câu trước
                </button>

                <button
                  type="button"
                  disabled={safeIndex >= filteredQuestions.length - 1}
                  onClick={() =>
                    handleSelectIndex(
                      Math.min(filteredQuestions.length - 1, safeIndex + 1)
                    )
                  }
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  Câu tiếp theo
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(progress.mcAnswers[currentQuestion.id] ||
                  progress.tfAnswers[currentQuestion.id]) && (
                  <button
                    type="button"
                    onClick={() => handleClearSingleQuestion(currentQuestion.id)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại câu này
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowNavPanel((v) => !v)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer lg:hidden dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Danh sách câu hỏi
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer dark:border-slate-700 dark:text-red-400 dark:hover:bg-red-950/30"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa tiến độ ôn tập
                </button>
              </div>
            </div>
          </div>

          {/* Right Navigator (always visible on lg, toggleable on mobile) */}
          <div
            className={`lg:col-span-4 lg:block ${
              showNavPanel ? 'block' : 'hidden'
            }`}
          >
            <QuestionNavigator
              questions={filteredQuestions}
              currentIndex={safeIndex}
              onSelectIndex={handleSelectIndex}
              mode="practice"
              mcAnswers={progress.mcAnswers}
              tfAnswers={progress.tfAnswers}
            />
          </div>
        </div>
      )}

      {/* Confirm Reset Dialog */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">
              Xóa toàn bộ tiến độ ôn tập?
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Thao tác này sẽ xóa các đáp án đã luyện tập ở chế độ Ôn tập (lịch
              sử kiểm tra thử vẫn được giữ nguyên).
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-10 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setCurrentIndex(0);
                }}
                className="min-h-10 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
              >
                Xác nhận xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
