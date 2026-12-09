import type { ExamAttemptRecord } from '../types/quiz';
import { formatDateTimeVi, formatDuration } from './ScoringUtils';

/**
 * Tạo ảnh PNG kết quả bài kiểm tra bằng HTML5 Canvas độ phân giải cao
 * (đảm bảo hiển thị sắc nét trên mọi trình duyệt và không phụ thuộc CSS bên ngoài).
 */
export function downloadExamResultAsPng(record: ExamAttemptRecord): void {
  const width = 1200;
  const height = 1360;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, width, height);

  // Top Header Banner (FPT Orange + Deep Navy accent)
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, width, 210);

  ctx.fillStyle = '#F37021';
  ctx.fillRect(0, 204, width, 6);

  ctx.fillStyle = '#F37021';
  ctx.font = '700 22px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText('FPT SCHOOL BẮC NINH', 64, 62);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 38px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText('PHIẾU KẾT QUẢ KIỂM TRA – TIN HỌC 12', 64, 118);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '400 20px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(
    'Ôn tập cuối học kì I  ·  Ôn tập thông minh – Tự tin chinh phục điểm 10',
    64,
    162
  );

  // Student Info & Big Score Card
  drawRoundedRect(ctx, 64, 246, width - 128, 220, 20, '#FFFFFF', '#E2E8F0');

  ctx.fillStyle = '#64748B';
  ctx.font = '600 16px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText('THÔNG TIN HỌC SINH', 100, 290);

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 30px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(record.student.fullName, 100, 336);

  ctx.fillStyle = '#334155';
  ctx.font = '500 20px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(`Lớp: ${record.student.className}`, 100, 376);
  ctx.fillText(
    `Thời gian làm bài: ${formatDuration(record.durationSeconds)}  ·  Hoàn thành: ${formatDateTimeVi(record.completedAt)}`,
    100,
    414
  );

  // Score Box on the right
  const scoreColor =
    record.summary.finalScore10 >= 8
      ? '#16A34A'
      : record.summary.finalScore10 >= 5
      ? '#2563EB'
      : '#DC2626';
  drawRoundedRect(ctx, 820, 272, 280, 168, 16, '#FFF7ED', '#FDBA74');
  ctx.fillStyle = '#9A3412';
  ctx.font = '600 16px "Be Vietnam Pro", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ĐIỂM TỔNG KẾT (THANG 10)', 960, 308);

  ctx.fillStyle = scoreColor;
  ctx.font = '800 64px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(record.summary.finalScore10.toFixed(2), 960, 384);

  ctx.fillStyle = '#475569';
  ctx.font = '500 16px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(
    `Điểm thô: ${record.summary.totalRawScore} / ${record.summary.maxRawScore}`,
    960,
    420
  );
  ctx.textAlign = 'left';

  // Remark banner
  drawRoundedRect(ctx, 64, 490, width - 128, 76, 14, '#EFF6FF', '#BFDBFE');
  ctx.fillStyle = '#1E40AF';
  ctx.font = '700 22px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(`Nhận xét: ${record.summary.remark}`, 96, 536);

  // Summary 3 metrics row
  const cardW = (width - 128 - 40) / 3;
  drawStatCard(
    ctx,
    64,
    592,
    cardW,
    132,
    'PHẦN I – TRẮC NGHIỆM',
    `${record.summary.mcCorrectCount} / 47 câu đúng`,
    `Điểm thô: ${record.summary.mcRawScore} / ${record.summary.mcMaxRawScore}`
  );
  drawStatCard(
    ctx,
    64 + cardW + 20,
    592,
    cardW,
    132,
    'PHẦN II – ĐÚNG / SAI',
    `${record.summary.tfCorrectStatements} / 28 nhận định đúng`,
    `Điểm thô: ${record.summary.tfRawScore} / ${record.summary.tfMaxRawScore}`
  );
  drawStatCard(
    ctx,
    64 + (cardW + 20) * 2,
    592,
    cardW,
    132,
    'TỔNG LƯỢT LỰA CHỌN',
    `${record.summary.totalCorrectChoices} / 75 chính xác`,
    `Sai: ${record.summary.totalWrongChoices} lượt`
  );

  // Topic Breakdown Table
  drawRoundedRect(ctx, 64, 752, width - 128, 520, 20, '#FFFFFF', '#E2E8F0');
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 22px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText('MỨC ĐỘ NẮM VỮNG THEO CHỦ ĐỀ KIẾN THỨC', 100, 800);

  let y = 845;
  for (const topic of record.summary.topicBreakdown) {
    ctx.fillStyle = '#1E293B';
    ctx.font = '600 18px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(topic.topicName, 100, y);

    // Bar track
    const barX = 560;
    const barW = 420;
    const barH = 18;
    drawRoundedRect(ctx, barX, y - 15, barW, barH, 9, '#E2E8F0', '#E2E8F0');

    // Bar fill
    const fillW = Math.max(8, Math.round((topic.percentage / 100) * barW));
    const fillColor =
      topic.percentage >= 80
        ? '#22C55E'
        : topic.percentage >= 50
        ? '#2563EB'
        : '#EF4444';
    if (topic.percentage > 0) {
      drawRoundedRect(ctx, barX, y - 15, fillW, barH, 9, fillColor, fillColor);
    }

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 18px "Be Vietnam Pro", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(
      `${topic.percentage}% (${topic.earnedChoices}/${topic.totalChoices})`,
      width - 100,
      y
    );
    ctx.textAlign = 'left';

    y += 46;
  }

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.font = '500 16px "Be Vietnam Pro", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    'Tạo bởi hệ thống Ôn tập Cuối học kì I – Tin học 12 | FPT School Bắc Ninh',
    width / 2,
    1316
  );

  // Trigger download
  const safeName = record.student.fullName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u00C0-\u1EF9]+/gi, '_')
    .replace(/^_+|_+$/g, '');
  const filename = `ket-qua-tin12-${safeName || 'hoc-sinh'}.png`;

  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  stroke: string
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

function drawStatCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  main: string,
  sub: string
) {
  drawRoundedRect(ctx, x, y, w, h, 16, '#FFFFFF', '#E2E8F0');
  ctx.fillStyle = '#64748B';
  ctx.font = '600 14px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(title, x + 24, y + 36);

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 24px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(main, x + 24, y + 76);

  ctx.fillStyle = '#475569';
  ctx.font = '500 16px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(sub, x + 24, y + 108);
}
