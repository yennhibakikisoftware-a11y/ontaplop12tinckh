import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertCircle,
  Award,
  Download,
  History,
  Home,
  RotateCcw,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ExamAttemptRecord } from '../types/quiz';
import { downloadExamResultAsPng } from '../utils/exportResultPng';
import {
  formatDateTimeVi,
  formatDuration,
  getExamWrongQuestionIds,
} from '../utils/ScoringUtils';
import { ReviewPage } from './ReviewPage';

interface ResultPageProps {
  record: ExamAttemptRecord;
  celebrate?: boolean;
  onPracticeWrong: (wrongIds: string[]) => void;
  onRetakeExam: () => void;
  onOpenHistory: () => void;
  onGoHome: () => void;
}

export const ResultPage: React.FC<ResultPageProps> = ({
  record,
  celebrate = false,
  onPracticeWrong,
  onRetakeExam,
  onOpenHistory,
  onGoHome,
}) => {
  const { summary, student, durationSeconds, completedAt } = record;
  const wrongQuestionIds = getExamWrongQuestionIds(record.answers);

  useEffect(() => {
    if (!celebrate || summary.finalScore10 < 8) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#F37021', '#2563EB', '#22C55E', '#FBBF24'],
    });
  }, [celebrate, summary.finalScore10]);

  const pieData = [
    { name: 'Trả lời đúng', value: summary.totalCorrectChoices, color: '#22C55E' },
    { name: 'Trả lời sai', value: summary.totalWrongChoices, color: '#EF4444' },
  ];

  const scoreAccentClass =
    summary.finalScore10 >= 8
      ? 'text-[#22C55E]'
      : summary.finalScore10 >= 5
      ? 'text-[#2563EB] dark:text-sky-400'
      : 'text-[#EF4444]';

  return (
    <div className="space-y-8">
      {/* Main Score Hero Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#F37021] dark:bg-orange-950/50">
            <Award className="h-6 w-6" />
          </div>
          <p className="mt-3 text-xs font-bold tracking-wide text-[#F37021]">
            KẾT QUẢ BÀI KIỂM TRA THỬ – TIN HỌC 12
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white">
            {student.fullName} · Lớp {student.className}
          </h1>
          <p className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            Thời gian làm bài: {formatDuration(durationSeconds)} · Hoàn thành:{' '}
            {formatDateTimeVi(completedAt)}
          </p>

          {/* Prominent Center Score */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 px-10 py-6 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              ĐIỂM KIỂM TRA (THANG ĐIỂM 10)
            </p>
            <p
              className={`mt-2 text-5xl font-extrabold tabular-nums sm:text-6xl ${scoreAccentClass}`}
            >
              {summary.finalScore10.toFixed(2)}
            </p>
            <p className="mt-2 text-xs font-medium tabular-nums text-slate-600 dark:text-slate-300">
              Tổng điểm thô: {summary.totalRawScore} / {summary.maxRawScore}
            </p>
          </div>

          <p className="mt-5 max-w-xl text-base font-bold text-slate-900 sm:text-lg dark:text-white">
            {summary.remark}
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {wrongQuestionIds.length > 0 && (
              <button
                type="button"
                onClick={() => onPracticeWrong(wrongQuestionIds)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#F37021] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#d95f17] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                ÔN TẬP LẠI CÂU SAI ({wrongQuestionIds.length})
              </button>
            )}
            <button
              type="button"
              onClick={onRetakeExam}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 cursor-pointer"
            >
              LÀM LẠI BÀI KIỂM TRA
            </button>
            <button
              type="button"
              onClick={() => downloadExamResultAsPng(record)}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <Download className="h-4 w-4" />
              Tải ảnh kết quả (PNG)
            </button>
            <button
              type="button"
              onClick={onOpenHistory}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <History className="h-4 w-4" />
              XEM LỊCH SỬ KIỂM TRA
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <Home className="h-4 w-4" />
              QUAY VỀ TRANG CHỦ
            </button>
          </div>
        </div>

        {/* Breakdown Stat Strip */}
        <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Phần I · Trắc nghiệm (47 câu)
            </p>
            <p className="mt-1.5 text-xl font-bold tabular-nums text-slate-900 dark:text-white">
              Đúng {summary.mcCorrectCount}/47 · Sai {summary.mcWrongCount}
            </p>
            <p className="mt-1 text-xs font-semibold tabular-nums text-[#2563EB] dark:text-sky-400">
              Điểm thô: {summary.mcRawScore} / {summary.mcMaxRawScore}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Phần II · Đúng/Sai (28 nhận định)
            </p>
            <p className="mt-1.5 text-xl font-bold tabular-nums text-slate-900 dark:text-white">
              Đúng {summary.tfCorrectStatements}/28 · Sai{' '}
              {summary.tfWrongStatements}
            </p>
            <p className="mt-1 text-xs font-semibold tabular-nums text-[#2563EB] dark:text-sky-400">
              Điểm thô: {summary.tfRawScore} / {summary.tfMaxRawScore}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Tổng số lượt lựa chọn
            </p>
            <p className="mt-1.5 text-xl font-bold tabular-nums text-[#22C55E]">
              {summary.totalCorrectChoices} / {summary.totalChoices} đúng
            </p>
            <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
              Tỉ lệ chính xác:{' '}
              {Math.round(
                (summary.totalCorrectChoices / summary.totalChoices) * 100
              )}
              %
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Thời gian hoàn thành
            </p>
            <p className="mt-1.5 text-xl font-bold tabular-nums text-slate-900 dark:text-white">
              {formatDuration(durationSeconds)}
            </p>
            <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {formatDateTimeVi(completedAt)}
            </p>
          </div>
        </div>
      </section>

      {/* Recommendations for Weak Topics */}
      {summary.weakTopics.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <h2 className="text-sm font-bold text-slate-950 dark:text-white">
                Đề xuất chủ đề cần ưu tiên ôn tập lại
              </h2>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                Dựa trên kết quả thực tế, em nên củng cố thêm các chủ đề có tỉ
                lệ chính xác dưới 80%:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {summary.weakTopics.map((topic) => (
                  <span
                    key={topic.topicId}
                    className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold tabular-nums text-slate-800 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-200"
                  >
                    {topic.topicName}: {topic.percentage}% ({topic.earnedChoices}/
                    {topic.totalChoices})
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Charts Grid: PieChart (75 choices) + BarChart (9 Topics) */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Pie Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-950 dark:text-white">
            Tỉ lệ đúng / sai (75 lượt trả lời)
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Bao gồm 47 câu trắc nghiệm và 28 nhận định đúng/sai
          </p>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value} lượt`, 'Số lượng']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 flex items-center justify-center gap-6 text-xs font-semibold">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <span className="h-3 w-3 rounded-sm bg-[#22C55E]" />
              <span className="tabular-nums">
                Đúng: {summary.totalCorrectChoices}/75
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <span className="h-3 w-3 rounded-sm bg-[#EF4444]" />
              <span className="tabular-nums">
                Sai: {summary.totalWrongChoices}/75
              </span>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-950 dark:text-white">
            Mức độ nắm vững theo 9 chủ đề kiến thức (%)
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tỉ lệ trả lời chính xác từng nhóm nội dung trong đề cương
          </p>

          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={summary.topicBreakdown}
                layout="vertical"
                margin={{ top: 4, right: 24, left: 8, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="shortName"
                  width={150}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Độ chính xác']}
                />
                <Bar dataKey="percentage" radius={[0, 6, 6, 0]} barSize={18}>
                  {summary.topicBreakdown.map((entry) => (
                    <Cell
                      key={entry.topicId}
                      fill={
                        entry.percentage >= 80
                          ? '#22C55E'
                          : entry.percentage >= 50
                          ? '#2563EB'
                          : '#EF4444'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Automatically display wrong/review section right after grading */}
      <ReviewPage
        record={record}
        embedded
        onPracticeWrong={onPracticeWrong}
      />
    </div>
  );
};
