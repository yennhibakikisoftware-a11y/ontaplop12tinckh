# TIN HỌC 12 – CHINH PHỤC CUỐI KÌ I (FPT School Bắc Ninh)

Web App ôn tập và kiểm tra thử cuối học kì I môn Tin học lớp 12, chuyển thể đầy đủ từ đề cương chính thức của **FPT School Bắc Ninh**.

## Tính năng chính

- **Ngân hàng 54 câu hỏi chuẩn đề cương (75 lượt lựa chọn)**:
  - **Phần I**: 47 câu trắc nghiệm 4 phương án (A, B, C, D).
  - **Phần II**: 7 câu trắc nghiệm Đúng/Sai (mỗi câu 4 nhận định a, b, c, d = 28 nhận định).
  - Hiển thị an toàn các thẻ và đoạn mã HTML (`<html>`, `<head>`, `<a>`, `<img>`, `<table>`, `<!-- ... -->`...) mà không để trình duyệt thực thi mã.
- **Chế độ Ôn tập kiến thức**:
  - Lọc theo toàn bộ 54 câu, 47 câu trắc nghiệm, 7 câu đúng/sai, 9 chủ đề kiến thức, hoặc ôn tập lại các câu đã làm sai.
  - Phản hồi tức thì ngay khi chọn đáp án kèm giải thích từng phương án, sửa diễn đạt sai và kiến thức cần ghi nhớ.
  - Tự động lưu tiến độ bằng `LocalStorage`.
- **Chế độ Kiểm tra thử (mô phỏng chuẩn THPT)**:
  - Yêu cầu nhập Họ tên và Lớp; tùy chọn xáo trộn câu hỏi trong từng phần.
  - Bắt buộc hoàn thành đủ 75 lượt lựa chọn trước khi nộp bài; không lộ đáp án hay chấm điểm tạm thời trong khi thi.
  - Chấm điểm một lần duy nhất theo công thức THPT (Phần I: 0,25đ/câu; Phần II: 0,1 / 0,25 / 0,5 / 1,0đ theo số ý đúng; tổng thô 18,75 quy đổi thang 10).
- **Kết quả, Xem lại & Lịch sử học tập**:
  - Biểu đồ tròn tỉ lệ đúng/sai (75 lượt) và biểu đồ cột mức độ nắm vững theo 9 chủ đề.
  - Danh sách câu sai kèm giải thích chi tiết và nút chuyển sang ôn tập lại câu sai.
  - Biểu đồ tiến bộ qua các lần thi và chức năng **Tải ảnh kết quả (PNG)** để gửi giáo viên.
  - Hỗ trợ giao diện Sáng / Tối và tương thích điện thoại, máy tính bảng, máy tính.

## Cài đặt và chạy ứng dụng

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Build triển khai (Vercel / Static Hosting)

```bash
npm run build
```

Thư mục đầu ra là `dist/`.
