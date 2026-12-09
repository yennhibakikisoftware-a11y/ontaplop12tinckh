import React from 'react';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { getTopicInfo } from '../data/questions';
import type {
  OptionKey,
  QuizQuestion,
  StatementKey,
} from '../types/quiz';
import { SafeCodeBlock, SafeCodeText } from './SafeCodeText';

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];
const STATEMENT_KEYS: StatementKey[] = ['a', 'b', 'c', 'd'];

interface QuestionCardProps {
  question: QuizQuestion;
  displayIndex?: number;
  totalInSet?: number;
  mode: 'practice' | 'exam' | 'review';
  selectedMc?: OptionKey;
  selectedTf?: Partial<Record<StatementKey, boolean>>;
  onSelectMc?: (option: OptionKey) => void;
  onSelectTf?: (statementKey: StatementKey, value: boolean) => void;
  isFlagged?: boolean;
  onToggleFlag?: () => void;
  tfScoreInfo?: { earned: number; correctCount: number };
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  displayIndex,
  totalInSet,
  mode,
  selectedMc,
  selectedTf = {},
  onSelectMc,
  onSelectTf,
  isFlagged = false,
  onToggleFlag,
  tfScoreInfo,
}) => {
  const topic = getTopicInfo(question.topic);
  const partLabel =
    question.type === 'multiple-choice'
      ? 'Phần I · Trắc nghiệm 4 phương án'
      : 'Phần II · Trắc nghiệm Đúng / Sai';

  const headerTitle =
    question.type === 'multiple-choice'
      ? `Câu ${question.originalNumber}`
      : `Câu ${question.originalNumber} (Đúng / Sai)`;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors sm:p-7 dark:border-slate-800 dark:bg-slate-900">
      {/* Header metadata line — clean unboxed typography */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-[#F37021]">
            {partLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span>{topic.name}</span>
          {typeof displayIndex === 'number' && typeof totalInSet === 'number' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-slate-600 dark:text-slate-300">
                Vị trí {displayIndex + 1}/{totalInSet}
              </span>
            </>
          )}
        </div>

        {mode === 'exam' && onToggleFlag && (
          <button
            type="button"
            onClick={onToggleFlag}
            className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isFlagged
                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-500/60 dark:bg-amber-950/50 dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isFlagged ? 'fill-current' : ''}`} />
            {isFlagged ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}
          </button>
        )}

        {mode === 'review' && question.type === 'true-false' && tfScoreInfo && (
          <div className="text-sm font-bold tabular-nums text-[#2563EB] dark:text-sky-400">
            Đạt {tfScoreInfo.earned.toFixed(2).replace(/\.00$/, '')} / 1 điểm ({tfScoreInfo.correctCount}/4 ý đúng)
          </div>
        )}
      </div>

      {/* Question stem */}
      <div className="mt-5">
        <h2 className="text-lg font-semibold leading-relaxed text-slate-900 sm:text-xl dark:text-slate-50">
          <span className="mr-2 font-bold text-slate-950 dark:text-white">
            {headerTitle}:
          </span>
          <SafeCodeText text={question.question} />
        </h2>
      </div>

      {/* Body: Multiple choice vs True/False */}
      {question.type === 'multiple-choice' ? (
        <div className="mt-6 space-y-3">
          {OPTION_KEYS.map((key, idx) => {
            const optionText = question.options[idx];
            const isSelected = selectedMc === key;
            const isCorrect = question.correctAnswer === key;
            const showFeedback =
              (mode === 'practice' && Boolean(selectedMc)) || mode === 'review';

            let containerClass =
              'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800/70';
            let badgeClass =
              'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300';

            if (mode === 'exam') {
              if (isSelected) {
                containerClass =
                  'border-[#2563EB] bg-blue-50/70 text-slate-900 ring-1 ring-[#2563EB] dark:border-sky-500 dark:bg-sky-950/40 dark:text-white dark:ring-sky-500';
                badgeClass =
                  'border-[#2563EB] bg-[#2563EB] text-white dark:border-sky-500 dark:bg-sky-500';
              }
            } else if (showFeedback) {
              if (isCorrect) {
                containerClass =
                  'border-emerald-500 bg-emerald-50/80 text-emerald-950 dark:border-emerald-500/70 dark:bg-emerald-950/30 dark:text-emerald-100';
                badgeClass =
                  'border-emerald-600 bg-emerald-600 text-white';
              } else if (isSelected && !isCorrect) {
                containerClass =
                  'border-red-500 bg-red-50/80 text-red-950 dark:border-red-500/70 dark:bg-red-950/30 dark:text-red-100';
                badgeClass =
                  'border-red-600 bg-red-600 text-white';
              } else {
                containerClass =
                  'border-slate-200 bg-slate-50/60 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400';
              }
            }

            const isDisabled = mode === 'review';

            return (
              <button
                key={key}
                type="button"
                disabled={isDisabled}
                onClick={() => onSelectMc?.(key)}
                className={`flex min-h-[52px] w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:p-4 ${containerClass} ${
                  isDisabled ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-sm font-bold tabular-nums transition-colors ${badgeClass}`}
                >
                  {key}
                </span>
                <span className="flex-1 text-base leading-relaxed">
                  <SafeCodeText text={optionText} />
                </span>
                {showFeedback && isCorrect && (
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-label="Đáp án đúng"
                  />
                )}
                {showFeedback && isSelected && !isCorrect && (
                  <XCircle
                    className="mt-1 h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
                    aria-label="Đáp án sai"
                  />
                )}
              </button>
            );
          })}

          {/* Practice / Review Immediate Feedback Panel */}
          {((mode === 'practice' && Boolean(selectedMc)) || mode === 'review') && (
            <div className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
              {selectedMc === question.correctAnswer ? (
                <div className="flex items-start gap-3 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-bold">
                      {mode === 'practice'
                        ? 'Chính xác! Em làm rất tốt!'
                        : `Đáp án của em: ${selectedMc} – Chính xác`}
                    </p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                      <SafeCodeText text={question.explanation} />
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-red-700 dark:text-red-400">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    <div className="space-y-1">
                      <p className="font-bold">
                        {mode === 'practice'
                          ? 'Chưa chính xác!'
                          : `Đáp án của em: ${selectedMc ?? 'Chưa chọn'} – Chưa chính xác`}
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300">
                        <span className="font-semibold">Đáp án đúng: {question.correctAnswer}.</span>{' '}
                        {selectedMc && (
                          <span>
                            Lựa chọn {selectedMc} chưa đúng:{' '}
                            <SafeCodeText
                              text={question.optionExplanations[selectedMc]}
                            />
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 text-sm text-slate-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-slate-200">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      Giải thích đáp án đúng ({question.correctAnswer}):{' '}
                    </span>
                    <SafeCodeText text={question.explanation} />
                  </div>

                  {/* Giải thích ngắn gọn các phương án còn lại */}
                  <div className="space-y-1.5 pt-1">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Phân tích các phương án:
                    </p>
                    <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
                      {OPTION_KEYS.map((k) => (
                        <li key={k} className="flex gap-2">
                          <span
                            className={`font-bold ${
                              k === question.correctAnswer
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : k === selectedMc
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {k}.
                          </span>
                          <span>
                            <SafeCodeText text={question.optionExplanations[k]} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Kiến thức cần ghi nhớ */}
              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 text-sm text-slate-800 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-slate-200">
                <div className="flex items-start gap-2.5">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-sky-400" />
                  <div>
                    <span className="font-semibold text-[#2563EB] dark:text-sky-400">
                      Kiến thức cần ghi nhớ:{' '}
                    </span>
                    <SafeCodeText text={question.knowledgeNote} />
                  </div>
                </div>
              </div>

              {question.codeExample && <SafeCodeBlock code={question.codeExample} />}
            </div>
          )}
        </div>
      ) : (
        /* TRUE / FALSE QUESTION */
        <div className="mt-6 space-y-4">
          {question.statements.map((stmt) => {
            const studentChoice = selectedTf[stmt.key];
            const isAnswered = typeof studentChoice === 'boolean';
            const correctVal = question.correctAnswer[stmt.key];
            const showStmtFeedback =
              (mode === 'practice' && isAnswered) || mode === 'review';
            const isStmtCorrect = isAnswered && studentChoice === correctVal;

            return (
              <div
                key={stmt.key}
                className={`rounded-xl border p-4 transition-colors ${
                  showStmtFeedback
                    ? isStmtCorrect
                      ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-800/70 dark:bg-emerald-950/20'
                      : 'border-red-300 bg-red-50/50 dark:border-red-800/70 dark:bg-red-950/20'
                    : 'border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/60'
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <p className="flex-1 text-base leading-relaxed text-slate-800 dark:text-slate-100">
                    <span className="mr-2 font-bold text-slate-950 dark:text-white">
                      {stmt.key})
                    </span>
                    <SafeCodeText text={stmt.text} />
                  </p>

                  {/* 2 large buttons: ĐÚNG / SAI */}
                  <div className="flex shrink-0 items-center gap-2">
                    {[
                      { label: 'ĐÚNG', val: true },
                      { label: 'SAI', val: false },
                    ].map((btn) => {
                      const active = studentChoice === btn.val;
                      let btnStyle =
                        'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';

                      if (mode === 'exam') {
                        if (active) {
                          btnStyle =
                            'border-[#2563EB] bg-[#2563EB] text-white shadow-xs';
                        }
                      } else if (showStmtFeedback) {
                        if (btn.val === correctVal) {
                          btnStyle =
                            'border-emerald-600 bg-emerald-600 text-white';
                        } else if (active && btn.val !== correctVal) {
                          btnStyle = 'border-red-600 bg-red-600 text-white';
                        } else {
                          btnStyle =
                            'border-slate-200 bg-white/70 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={btn.label}
                          type="button"
                          disabled={mode === 'review'}
                          onClick={() => onSelectTf?.(stmt.key, btn.val)}
                          className={`min-h-11 min-w-[78px] rounded-lg border px-4 py-2 text-xs font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 ${btnStyle} ${
                            mode === 'review' ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          {btn.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Statement-level feedback (chỉ hiện cho nhận định ĐÃ trả lời ở Practice, hoặc tất cả ở Review) */}
                {showStmtFeedback && (
                  <div className="mt-3 border-t border-slate-200/80 pt-3 text-sm dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-2 font-semibold">
                      {isStmtCorrect ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" />
                          Chính xác
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-red-700 dark:text-red-400">
                          <XCircle className="h-4 w-4" />
                          Chưa chính xác
                        </span>
                      )}
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-700 dark:text-slate-300">
                        Đáp án em chọn:{' '}
                        <strong>
                          {isAnswered ? (studentChoice ? 'Đúng' : 'Sai') : 'Chưa chọn'}
                        </strong>
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-emerald-700 dark:text-emerald-400">
                        Đáp án đúng: <strong>{correctVal ? 'Đúng' : 'Sai'}</strong>
                      </span>
                    </div>

                    <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                      <span className="font-semibold">Giải thích: </span>
                      <SafeCodeText text={question.explanation[stmt.key]} />
                    </p>

                    {!correctVal && question.correctedStatements[stmt.key] && (
                      <div className="mt-2 flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50/70 p-2.5 text-xs text-slate-800 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-slate-200">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-sky-400" />
                        <span>
                          <strong className="text-[#2563EB] dark:text-sky-400">
                            Diễn đạt đúng:{' '}
                          </strong>
                          <SafeCodeText
                            text={question.correctedStatements[stmt.key] ?? ''}
                          />
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* Total True/False summary after all 4 statements answered */}
          {(() => {
            const answeredCount = STATEMENT_KEYS.filter(
              (k) => typeof selectedTf[k] === 'boolean'
            ).length;
            const correctCount = STATEMENT_KEYS.filter(
              (k) => selectedTf[k] === question.correctAnswer[k]
            ).length;
            const showSummary =
              (mode === 'practice' && answeredCount === 4) || mode === 'review';

            if (!showSummary) return null;

            return (
              <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    Kết quả câu hỏi Đúng/Sai: Đúng {correctCount}/4 nhận định
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-400">
                    {correctCount === 4
                      ? 'Hoàn thành xuất sắc!'
                      : 'Xem lại giải thích các ý chưa đúng ở trên'}
                  </span>
                </div>

                <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 text-sm text-slate-800 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-slate-200">
                  <div className="flex items-start gap-2.5">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-sky-400" />
                    <div>
                      <span className="font-semibold text-[#2563EB] dark:text-sky-400">
                        Kiến thức cần ghi nhớ:{' '}
                      </span>
                      <SafeCodeText text={question.knowledgeNote} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </article>
  );
};
