import React, { useMemo, useState } from 'react';
import {
  Clock,
  Download,
  Eye,
  History,
  Home,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ExamAttemptRecord } from '../types/quiz';
import { downloadExamResultAsPng } from '../utils/exportResultPng';
import { formatDateTimeVi, formatDuration } from '../utils/ScoringUtils';
import { getHighestExamScore } from '../utils/storage';

interface HistoryPageProps {
  history: ExamAttemptRecord[];
  onViewAttempt: (record: ExamAttemptRecord) => void;
  onClearHistory: () => void;
  onStartExamSetup: () => void;
  onGoHome: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  history,
  onViewAttempt,
  onClearHistory,
  onStartExamSetup,
  onGoHome,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  const highestScore = getHighestExamScore(history);
  const averageScore = useMemo(() => {
    if (history.length === 0) return null;
    const sum = history.reduce((acc, item) => acc + item.summary.finalScore10, 0);
    return Math.round((sum / history.length) * 100) / 100;
  }, [history]);

  // Chronological order for progress chart
  const chartData = useMemo(() => {
    return [...history]
      .reverse()
      .map((item, idx) => ({
        attempt: `Lần ${idx + 1}`,
        score: item.summary.finalScore10,
        date: formatDateTimeVi(item.completedAt),
      }));
  }, [history]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Home className="h-3.5 w-3.5" />
            Trang chủ
          </button>
          <h1 className="text-2xl font-extrabold text-slate-950 dark:text-white">
            Lịch sử kiểm tra & Tiến bộ
          </h1>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer dark:border-red-900/50 dark:bg-slate-900 dark:text-red-400 dark:hover:bg-red-950/30"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Xóa toàn bộ lịch sử
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <History className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
            Chưa có bài kiểm tra nào được lưu
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Hãy hoàn thành một bài kiểm tra thử đủ 54 câu hỏi để theo dõi điểm số
            và sự tiến bộ của em.
          </p>
          <button
            type="button"
            onClick={onStartExamSetup}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 cursor-pointer"
          >
            Bắt đầu kiểm tra thử
          </button>
        </div>
      ) : (
        <>
          {/* Summary KPIs */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Tổng số lần kiểm tra
              </p>
              <p className="mt-1.5 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                {history.length} lần
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Điểm cao nhất
              </p>
              <p className="mt-1.5 text-2xl font-extrabold tabular-nums text-[#F37021]">
                {highestScore !== null ? `${highestScore.toFixed(2)} / 10` : '--'}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Điểm trung bình
              </p>
              <p className="mt-1.5 text-2xl font-extrabold tabular-nums text-[#2563EB] dark:text-sky-400">
                {averageScore !== null ? `${averageScore.toFixed(2)} / 10` : '--'}
              </p>
            </div>
          </div>

          {/* Progression Chart */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[#2563EB]" />
              <h2 className="text-base font-bold text-slate-950 dark:text-white">
                Biểu đồ tiến bộ qua các lần kiểm tra
              </h2>
            </div>
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                  <XAxis dataKey="attempt" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => [`${value} điểm`, 'Điểm số']}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#F37021"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#F37021' }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Attempts List */}
          <section className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-slate-950 dark:text-white">
                      {item.student.fullName}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="text-sm font-semibold text-[#2563EB] dark:text-sky-400">
                      Lớp {item.student.className}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {formatDateTimeVi(item.completedAt)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums dark:text-slate-300">
                    <span>
                      Trắc nghiệm: <strong>{item.summary.mcCorrectCount}/47</strong>
                    </span>
                    <span>
                      Đúng/Sai: <strong>{item.summary.tfCorrectStatements}/28 ý</strong>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {formatDuration(item.durationSeconds)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="mr-2 text-right">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Điểm số
                    </span>
                    <p
                      className={`text-2xl font-extrabold tabular-nums ${
                        item.summary.finalScore10 >= 8
                          ? 'text-[#22C55E]'
                          : item.summary.finalScore10 >= 5
                          ? 'text-[#2563EB] dark:text-sky-400'
                          : 'text-[#EF4444]'
                      }`}
                    >
                      {item.summary.finalScore10.toFixed(2)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => downloadExamResultAsPng(item)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Tải PNG
                  </button>

                  <button
                    type="button"
                    onClick={() => onViewAttempt(item)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Xem chi tiết
                  </button>
                </div>
              </div>
            ))}
          </section>
        </>
      )}

      {/* Confirm Clear History Dialog */}
      {confirmClear && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">
              Xác nhận xóa lịch sử kiểm tra?
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Toàn bộ {history.length} bài kiểm tra đã lưu và biểu đồ tiến bộ sẽ
              bị xóa khỏi trình duyệt. Hành động này không thể hoàn tác.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-10 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-300"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearHistory();
                  setConfirmClear(false);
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
