import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Clock,
  LayoutGrid,
  Send,
  User,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data/questions';
import type {
  ActiveExamSession,
  OptionKey,
  QuizQuestion,
  StatementKey,
} from '../types/quiz';
import {
  countCompletedChoices,
  formatDuration,
  getMissingExamQuestions,
  type MissingQuestionInfo,
} from '../utils/ScoringUtils';
import { QuestionCard } from './QuestionCard';
import { QuestionNavigator } from './QuestionNavigator';

interface ExamPageProps {
  session: ActiveExamSession;
  onUpdateSession: (next: ActiveExamSession) => void;
  onSubmitFinal: (finalSession: ActiveExamSession) => void;
}

export const ExamPage: React.FC<ExamPageProps> = ({
  session,
  onUpdateSession,
  onSubmitFinal,
}) => {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [missingList, setMissingList] = useState<MissingQuestionInfo[] | null>(
    null
  );
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const submittedGuardRef = useRef(false);
  const sessionRef = useRef(session);
  sessionRef.current = session;

  // Ordered questions matching session.questionOrderIds
  const orderedQuestions: QuizQuestion[] = useMemo(() => {
    const map = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
    return session.questionOrderIds
      .map((id) => map.get(id))
      .filter((q): q is QuizQuestion => Boolean(q));
  }, [session.questionOrderIds]);

  const currentIndex = Math.min(
    session.currentIndex,
    Math.max(0, orderedQuestions.length - 1)
  );
  const currentQuestion = orderedQuestions[currentIndex];

  // Live timer (1s tick)
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (submittedGuardRef.current) return;
      const latest = sessionRef.current;
      onUpdateSession({
        ...latest,
        elapsedSeconds: latest.elapsedSeconds + 1,
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [onUpdateSession]);

  const completion = useMemo(
    () => countCompletedChoices(session.answers),
    [session.answers]
  );

  const handleSelectMc = (qId: string, option: OptionKey) => {
    if (submittedGuardRef.current) return;
    onUpdateSession({
      ...session,
      answers: {
        ...session.answers,
        mc: {
          ...session.answers.mc,
          [qId]: option,
        },
      },
    });
  };

  const handleSelectTf = (qId: string, key: StatementKey, val: boolean) => {
    if (submittedGuardRef.current) return;
    const prevMap = session.answers.tf[qId] ?? {};
    onUpdateSession({
      ...session,
      answers: {
        ...session.answers,
        tf: {
          ...session.answers.tf,
          [qId]: {
            ...prevMap,
            [key]: val,
          },
        },
      },
    });
  };

  const handleToggleFlag = (qId: string) => {
    if (submittedGuardRef.current) return;
    const exists = session.flaggedIds.includes(qId);
    const nextFlagged = exists
      ? session.flaggedIds.filter((id) => id !== qId)
      : [...session.flaggedIds, qId];
    onUpdateSession({
      ...session,
      flaggedIds: nextFlagged,
    });
  };

  const handleSelectIndex = (idx: number) => {
    onUpdateSession({
      ...session,
      currentIndex: idx,
    });
    setShowMobileNav(false);
  };

  const handleAttemptSubmit = () => {
    if (submittedGuardRef.current) return;
    const missing = getMissingExamQuestions(
      session.answers,
      session.questionOrderIds
    );
    if (missing.length > 0) {
      setMissingList(missing);
      return;
    }
    setMissingList(null);
    setShowConfirmModal(true);
  };

  const handleConfirmSubmit = () => {
    if (submittedGuardRef.current) return;
    submittedGuardRef.current = true;
    setShowConfirmModal(false);
    onSubmitFinal(sessionRef.current);
  };

  const completionPercent = Math.round(
    (completion.completed / completion.total) * 100
  );

  return (
    <div className="space-y-6">
      {/* Exam Top Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <User className="h-4 w-4 text-[#F37021]" />
              <span>{session.student.fullName}</span>
              <span className="text-slate-400">·</span>
              <span className="text-[#2563EB] dark:text-sky-400">
                Lớp {session.student.className}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-300">
              <Clock className="h-4 w-4 text-slate-500" />
              <span>Thời gian: {formatDuration(session.elapsedSeconds)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                Tiến độ hoàn thành
              </span>
              <p className="font-bold tabular-nums text-slate-900 dark:text-white">
                {completion.completed} / {completion.total} lượt chọn ({completionPercent}%)
              </p>
            </div>
            <button
              type="button"
              onClick={handleAttemptSubmit}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#F37021] px-4 py-2 text-xs font-bold text-white hover:bg-[#d95f17] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Send className="h-3.5 w-3.5" />
              Nộp bài
            </button>
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      {/* Main Split: Question Area + Right Navigator */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          {currentQuestion && (
            <QuestionCard
              question={currentQuestion}
              displayIndex={currentIndex}
              totalInSet={orderedQuestions.length}
              mode="exam"
              selectedMc={session.answers.mc[currentQuestion.id]}
              selectedTf={session.answers.tf[currentQuestion.id]}
              onSelectMc={(opt) => handleSelectMc(currentQuestion.id, opt)}
              onSelectTf={(k, val) => handleSelectTf(currentQuestion.id, k, val)}
              isFlagged={session.flaggedIds.includes(currentQuestion.id)}
              onToggleFlag={() => handleToggleFlag(currentQuestion.id)}
            />
          )}

          {/* Exam Bottom Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => handleSelectIndex(Math.max(0, currentIndex - 1))}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" />
                Câu trước
              </button>

              <button
                type="button"
                disabled={currentIndex >= orderedQuestions.length - 1}
                onClick={() =>
                  handleSelectIndex(
                    Math.min(orderedQuestions.length - 1, currentIndex + 1)
                  )
                }
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                Câu tiếp theo
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMobileNav((v) => !v)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer lg:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <LayoutGrid className="h-4 w-4" />
                Bảng câu hỏi
              </button>

              <button
                type="button"
                onClick={handleAttemptSubmit}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#F37021] px-4 py-2 text-sm font-bold text-white hover:bg-[#d95f17] cursor-pointer"
              >
                Nộp bài kiểm tra
              </button>
            </div>
          </div>
        </div>

        {/* Right Navigator */}
        <div
          className={`lg:col-span-4 lg:block ${
            showMobileNav ? 'block' : 'hidden'
          }`}
        >
          <QuestionNavigator
            questions={orderedQuestions}
            currentIndex={currentIndex}
            onSelectIndex={handleSelectIndex}
            mode="exam"
            mcAnswers={session.answers.mc}
            tfAnswers={session.answers.tf}
            flaggedIds={session.flaggedIds}
            onSubmitExam={handleAttemptSubmit}
          />
        </div>
      </div>

      {/* Missing Questions Alert Modal */}
      {missingList && missingList.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/40">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                  Chưa thể nộp bài kiểm tra
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Em còn <strong>{completion.total - completion.completed}</strong>{' '}
                  lượt lựa chọn ở <strong>{missingList.length}</strong> câu hỏi
                  chưa hoàn thành. Hãy chọn một câu bên dưới để chuyển nhanh tới
                  làm nốt:
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {missingList.map((item) => (
                <button
                  key={item.questionId}
                  type="button"
                  onClick={() => {
                    setMissingList(null);
                    handleSelectIndex(item.orderIndex);
                  }}
                  className="min-h-9 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setMissingList(null)}
                className="min-h-10 rounded-xl bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer dark:bg-slate-100 dark:text-slate-900"
              >
                Quay lại làm bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog when all 54 questions (75 choices) are complete */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">
              Xác nhận nộp bài kiểm tra
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Em đã hoàn thành toàn bộ 54 câu hỏi. Em có chắc chắn muốn nộp bài
              không? Sau khi nộp bài, em sẽ không thể thay đổi đáp án.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="min-h-11 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Tiếp tục kiểm tra
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="min-h-11 rounded-xl bg-[#F37021] px-5 py-2 text-sm font-bold text-white hover:bg-[#d95f17] cursor-pointer"
              >
                Xác nhận nộp bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
