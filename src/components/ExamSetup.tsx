import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Home, Play, Shuffle } from 'lucide-react';
import type { ActiveExamSession, StudentInfo } from '../types/quiz';

interface ExamSetupProps {
  initialStudent: StudentInfo;
  activeSession: ActiveExamSession | null;
  onStartExam: (student: StudentInfo, shuffle: boolean) => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onGoHome: () => void;
}

export const ExamSetup: React.FC<ExamSetupProps> = ({
  initialStudent,
  activeSession,
  onStartExam,
  onResumeSession,
  onDiscardSession,
  onGoHome,
}) => {
  const [fullName, setFullName] = useState(initialStudent.fullName);
  const [className, setClassName] = useState(initialStudent.className);
  const [shuffle, setShuffle] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedClass = className.trim();

    if (!trimmedName) {
      setError('Vui lòng nhập họ và tên học sinh trước khi bắt đầu.');
      return;
    }
    if (!trimmedClass) {
      setError('Vui lòng nhập lớp của em (ví dụ: 12A1).');
      return;
    }

    setError(null);
    onStartExam(
      { fullName: trimmedName, className: trimmedClass },
      shuffle
    );
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Home className="h-3.5 w-3.5" />
          Quay về trang chủ
        </button>
      </div>

      {/* Resume Banner if unfinished exam exists */}
      {activeSession && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 dark:border-blue-900/60 dark:bg-blue-950/30">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Em đang có một bài kiểm tra chưa nộp
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Học sinh: <strong>{activeSession.student.fullName}</strong> ·
                Lớp: <strong>{activeSession.student.className}</strong>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onDiscardSession}
                className="min-h-10 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                Làm bài mới
              </button>
              <button
                type="button"
                onClick={onResumeSession}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                Tiếp tục làm bài
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-bold tracking-wide text-[#F37021]">
          FPT SCHOOL BẮC NINH · KIỂM TRA THỬ CUỐI HỌC KÌ I
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white">
          Thông tin thí sinh & Hướng dẫn làm bài
        </h1>

        {/* Exam Rules Summary */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/50">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Cấu trúc & Quy định bài kiểm tra
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>
                <strong>Phần I:</strong> 47 câu trắc nghiệm 4 phương án (0,25 điểm
                thô/câu).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>
                <strong>Phần II:</strong> 7 câu đúng/sai gồm 28 nhận định (tối đa
                1 điểm thô/câu).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>
                <strong>Tổng cộng:</strong> 54 câu hỏi (75 lượt lựa chọn), quy đổi
                về <strong>thang điểm 10</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F37021]" />
              <span>
                Học sinh phải <strong>hoàn thành toàn bộ 54 câu hỏi</strong>{' '}
                trước khi nộp bài.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F37021]" />
              <span>
                Kết quả, điểm số và lời giải chi tiết chỉ được hiển thị sau khi
                nộp bài.
              </span>
            </li>
          </ul>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="student-fullname"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Họ và tên <span className="text-red-500">*</span>
              </label>
              <input
                id="student-fullname"
                type="text"
                required
                placeholder="Ví dụ: Nguyễn Minh Anh"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="student-class"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Lớp <span className="text-red-500">*</span>
              </label>
              <input
                id="student-class"
                type="text"
                required
                placeholder="Ví dụ: 12A1"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 text-sm text-slate-700 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300">
            <input
              type="checkbox"
              checked={shuffle}
              onChange={(e) => setShuffle(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
            />
            <Shuffle className="h-4 w-4 shrink-0 text-slate-500" />
            <span>
              Xáo trộn thứ tự câu hỏi trong từng phần (vẫn giữ nguyên đủ 54 câu
              hỏi)
            </span>
          </label>

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
              {error}
            </p>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F37021] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#d95f17] cursor-pointer"
            >
              BẮT ĐẦU LÀM BÀI
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
