import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  FileWarning,
  History,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  MULTIPLE_CHOICE_QUESTIONS,
  TEACHER_REVIEW_NOTES,
  TRUE_FALSE_QUESTIONS,
} from '../data/questions';
import type { ExamAttemptRecord, PracticeProgressState } from '../types/quiz';
import { computePracticeStats, getHighestExamScore } from '../utils/storage';

interface HomePageProps {
  practiceProgress: PracticeProgressState;
  examHistory: ExamAttemptRecord[];
  onStartPractice: (initialFilter?: 'all' | 'wrong-only') => void;
  onStartExamSetup: () => void;
  onOpenHistory: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  practiceProgress,
  examHistory,
  onStartPractice,
  onStartExamSetup,
  onOpenHistory,
}) => {
  const [imageError, setImageError] = useState(false);
  const [showTeacherNotes, setShowTeacherNotes] = useState(false);

  const practiceStats = computePracticeStats(practiceProgress);
  const highestScore = getHighestExamScore(examHistory);
  const wrongCount = practiceProgress.wrongQuestionIds.length;
  const practicePercent = Math.round(
    (practiceStats.answeredQuestions / ALL_QUESTIONS.length) * 100
  );

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-bold tracking-wide text-[#F37021]">
            FPT SCHOOL BẮC NINH
          </p>
          <h1
            className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] lg:leading-[1.15] dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Ôn tập cuối học kì I – Tin học 12
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Ôn tập thông minh – Tự tin chinh phục điểm 10. Hệ thống hóa toàn bộ
            kiến thức HTML, đa phương tiện, AI, mạng máy tính và ứng xử số theo
            đúng đề cương nhà trường.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartPractice('all')}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#F37021] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#d95f17] cursor-pointer whitespace-nowrap shrink-0"
            >
              Bắt đầu ôn tập
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onStartExamSetup}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              Làm bài kiểm tra thử
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xs lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          {!imageError ? (
            <img
              src="/src/assets/images/fpt_tin12_hero_1796699824843.jpg"
              alt="Minh họa học tập Tin học 12 với HTML và mạng máy tính tại FPT School Bắc Ninh"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full min-h-[240px] w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[240px] flex-col items-center justify-center bg-gradient-to-br from-orange-50 via-white to-blue-50 p-8 text-center dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
              <div className="rounded-xl border border-slate-200 bg-white p-5 font-mono text-sm text-slate-800 shadow-xs dark:border-slate-700 dark:bg-slate-950 dark:text-sky-300">
                <p>&lt;!DOCTYPE html&gt;</p>
                <p className="pl-3">&lt;html lang=&quot;vi&quot;&gt;</p>
                <p className="pl-6 text-[#F37021]">&lt;title&gt;Tin học 12&lt;/title&gt;</p>
                <p className="pl-3">&lt;/html&gt;</p>
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
                Ngân hàng 54 câu hỏi · 75 lượt lựa chọn
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 5 Stat Cards Strip */}
      <section aria-label="Thống kê ngân hàng câu hỏi và tiến độ">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Tổng ngân hàng đề
            </p>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
              {ALL_QUESTIONS.length} câu hỏi
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Phần I (4 phương án)
            </p>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
              {MULTIPLE_CHOICE_QUESTIONS.length} trắc nghiệm
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Phần II (28 nhận định)
            </p>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
              {TRUE_FALSE_QUESTIONS.length} đúng/sai
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Tiến độ ôn tập
            </p>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#2563EB] dark:text-sky-400">
              {practicePercent}% ({practiceStats.answeredQuestions}/{ALL_QUESTIONS.length})
            </p>
          </div>

          <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-5 sm:col-span-1 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Điểm kiểm tra cao nhất
            </p>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#F37021]">
              {highestScore !== null ? `${highestScore.toFixed(2)} / 10` : 'Chưa có'}
            </p>
          </div>
        </div>
      </section>

      {/* Two Main Feature Cards */}
      <section className="grid gap-6 md:grid-cols-2">
        {/* Chức năng 1 */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[#F37021] dark:bg-orange-950/50">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold tracking-wide text-[#F37021]">
                CHỨC NĂNG 1
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">
              ÔN TẬP KIẾN THỨC
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Luyện tập từng câu hỏi, nhận phản hồi ngay lập tức, hiểu rõ đáp
              án và củng cố kiến thức theo từng chủ đề trọng tâm.
            </p>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => onStartPractice('all')}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F37021] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#d95f17] cursor-pointer sm:w-auto"
            >
              BẮT ĐẦU ÔN TẬP
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Chức năng 2 */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/50 dark:text-sky-400">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold tracking-wide text-[#2563EB] dark:text-sky-400">
                CHỨC NĂNG 2
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">
              KIỂM TRA THỬ
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Hoàn thành toàn bộ 54 câu hỏi (75 lượt lựa chọn) theo thang điểm
              10 chuẩn THPT, đánh giá năng lực và xem kết quả sau khi nộp bài.
            </p>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={onStartExamSetup}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 cursor-pointer sm:w-auto"
            >
              BẮT ĐẦU KIỂM TRA
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Secondary Quick Actions: History, Wrong Questions, Teacher Review */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button
          type="button"
          onClick={onOpenHistory}
          className="flex min-h-[76px] items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:bg-slate-50 cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <History className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Lịch sử kiểm tra
              </p>
              <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {examHistory.length} bài đã hoàn thành
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400" />
        </button>

        <button
          type="button"
          onClick={() => onStartPractice('wrong-only')}
          className="flex min-h-[76px] items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:bg-slate-50 cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#EF4444] dark:bg-red-950/40">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Ôn tập lại câu làm sai
              </p>
              <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {wrongCount > 0
                  ? `${wrongCount} câu cần củng cố`
                  : 'Chưa có câu làm sai'}
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400" />
        </button>

        <button
          type="button"
          onClick={() => setShowTeacherNotes(true)}
          className="flex min-h-[76px] items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:bg-slate-50 cursor-pointer sm:col-span-2 lg:col-span-1 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
              <FileWarning className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Rà soát đề cương (Giáo viên)
              </p>
              <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {TEACHER_REVIEW_NOTES.length} điểm lưu ý từ tài liệu gốc
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400" />
        </button>
      </section>

      {/* Teacher Review Notes Modal */}
      {showTeacherNotes && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="teacher-notes-title"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h3
                  id="teacher-notes-title"
                  className="text-lg font-bold text-slate-950 dark:text-white"
                >
                  Danh sách rà soát đề cương dành cho giáo viên
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Hệ thống giữ nguyên 100% nội dung và đáp án đánh dấu đỏ của
                  giáo viên, đồng thời ghi nhận các điểm cần lưu ý dưới đây.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTeacherNotes(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Đóng"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {TEACHER_REVIEW_NOTES.map((note) => (
                <div
                  key={note.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {note.questionRef}
                    </span>
                    <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                      {note.issueType}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {note.detail}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {note.teacherDecision}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowTeacherNotes(false)}
                className="min-h-10 rounded-xl bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer dark:bg-slate-100 dark:text-slate-900"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
