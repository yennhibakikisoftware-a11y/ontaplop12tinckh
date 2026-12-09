import type {
  MultipleChoiceQuestion,
  QuizQuestion,
  TeacherReviewNote,
  TopicInfo,
  TrueFalseQuestion,
} from '../types/quiz';

export const TOPICS: TopicInfo[] = [
  {
    id: 'html-structure',
    name: 'HTML và cấu trúc trang web',
    shortName: 'HTML',
  },
  {
    id: 'text-formatting',
    name: 'Định dạng văn bản trong HTML',
    shortName: 'Định dạng văn bản',
  },
  {
    id: 'lists-tables',
    name: 'Danh sách và bảng trong HTML',
    shortName: 'Danh sách và bảng',
  },
  {
    id: 'links-media',
    name: 'Siêu liên kết, hình ảnh và đa phương tiện',
    shortName: 'Liên kết & đa phương tiện',
  },
  {
    id: 'ai',
    name: 'Trí tuệ nhân tạo AI',
    shortName: 'Trí tuệ nhân tạo',
  },
  {
    id: 'hardware-ports',
    name: 'Thiết bị máy tính và cổng kết nối',
    shortName: 'Thiết bị máy tính',
  },
  {
    id: 'network-protocols',
    name: 'Mạng máy tính và giao thức mạng',
    shortName: 'Mạng máy tính',
  },
  {
    id: 'resource-sharing',
    name: 'Chia sẻ tài nguyên trên mạng',
    shortName: 'Chia sẻ tài nguyên',
  },
  {
    id: 'cyber-ethics',
    name: 'Ứng xử trên không gian mạng',
    shortName: 'Ứng xử không gian mạng',
  },
];

export const MULTIPLE_CHOICE_QUESTIONS: MultipleChoiceQuestion[] = [
  {
    id: 'mc-1',
    type: 'multiple-choice',
    originalNumber: 1,
    topic: 'html-structure',
    question: 'HTML là gì?',
    options: [
      'Ngôn ngữ lập trình siêu văn bản.',
      'Ngôn ngữ thiết kế siêu văn bản.',
      'Ngôn ngữ đánh dấu siêu văn bản.',
      'Ngôn ngữ trình bày siêu văn bản.',
    ],
    correctAnswer: 'C',
    explanation:
      'HTML là viết tắt của HyperText Markup Language, nghĩa là Ngôn ngữ đánh dấu siêu văn bản, dùng các thẻ đánh dấu để xác định cấu trúc và nội dung trang web.',
    optionExplanations: {
      A: 'Sai. HTML không phải ngôn ngữ lập trình (không có biến, vòng lặp, rẽ nhánh như Python hay JavaScript).',
      B: 'Sai. Thiết kế giao diện và bố cục thẩm mỹ chủ yếu do CSS đảm nhiệm.',
      C: 'Đúng. HTML (HyperText Markup Language) là ngôn ngữ đánh dấu siêu văn bản.',
      D: 'Sai. Việc trình bày kiểu dáng (màu sắc, cỡ chữ, bố cục) là chức năng của CSS, không phải tên gọi của HTML.',
    },
    knowledgeNote:
      'HTML (HyperText Markup Language) là ngôn ngữ đánh dấu dùng để tạo cấu trúc và nội dung cho trang web.',
  },
  {
    id: 'mc-2',
    type: 'multiple-choice',
    originalNumber: 2,
    topic: 'html-structure',
    question: 'Phần mở rộng của trang HTML là',
    options: ['.hltm.', '.hml.', '.htl.', '.html'],
    correctAnswer: 'D',
    explanation:
      'Tệp tin mã nguồn trang web HTML chuẩn có phần mở rộng (đuôi tệp) là `.html` (hoặc `.htm`).',
    optionExplanations: {
      A: 'Sai. `.hltm` là viết sai thứ tự chữ cái của `.html`.',
      B: 'Sai. `.hml` thiếu chữ cái `t` (Text).',
      C: 'Sai. `.htl` thiếu chữ cái `m` (Markup).',
      D: 'Đúng. Phần mở rộng chuẩn của tệp HTML là `.html` (hoặc `.htm`).',
    },
    knowledgeNote:
      'Khi lưu trang web từ trình soạn thảo mã, luôn đặt tên tệp kết thúc bằng `.html` (ví dụ: `index.html`).',
  },
  {
    id: 'mc-3',
    type: 'multiple-choice',
    originalNumber: 3,
    topic: 'html-structure',
    question:
      'Nội dung trên trang HTML bao gồm phần văn bản (text) và các kí tự đánh dấu đặc biệt nằm trong cặp dấu',
    options: ['"(", ")".', '"{", "}".', '"<", ">".', '"\\", "\\".'],
    correctAnswer: 'C',
    explanation:
      'Các thẻ (tag) trong HTML được viết bằng tên thẻ nằm trong cặp dấu ngoặc nhọn `<` và `>`, ví dụ `<html>`, `<p>`, `<body>`.',
    optionExplanations: {
      A: 'Sai. Dấu ngoặc đơn `(...)` thường dùng trong biểu thức hoặc hàm của ngôn ngữ lập trình.',
      B: 'Sai. Dấu ngoặc nhọn `{...}` thường dùng để khai báo khối lệnh CSS hoặc lập trình.',
      C: 'Đúng. Thẻ HTML luôn được đặt trong cặp dấu `<` và `>`.',
      D: 'Sai. Dấu gạch chéo ngược `\\` dùng cho ký tự thoát hoặc đường dẫn Windows.',
    },
    knowledgeNote:
      'Mọi thẻ đánh dấu HTML đều nằm trong cặp dấu `<` và `>`, ví dụ `<p>Nội dung</p>`.',
  },
  {
    id: 'mc-4',
    type: 'multiple-choice',
    originalNumber: 4,
    topic: 'html-structure',
    question: 'Phần tử HTML có ý nghĩa chú thích trong tệp HTML có dạng như thế nào?',
    options: [
      '!-- chú thích --!.',
      '<!-- chú thích -->.',
      '// chú thích.',
      '{…chú thích…}.',
    ],
    correctAnswer: 'B',
    explanation:
      'Trong HTML, chú thích (comment) bắt đầu bằng `<!--` và kết thúc bằng `-->`. Trình duyệt sẽ bỏ qua nội dung này khi hiển thị trang web.',
    optionExplanations: {
      A: 'Sai. Thiếu cặp dấu `<` ở đầu và `>` ở cuối, đồng thời dấu `!` chỉ đặt ở thẻ mở `<!--`.',
      B: 'Đúng. Cú pháp chú thích chuẩn trong HTML là `<!-- nội dung chú thích -->`.',
      C: 'Sai. `//` là cú pháp chú thích một dòng trong JavaScript, C++, Java, không dùng trong HTML.',
      D: 'Sai. Cặp dấu `{...}` không phải cú pháp chú thích của HTML.',
    },
    knowledgeNote:
      'Chú thích HTML có dạng `<!-- chú thích -->`, giúp người lập trình ghi chú mà không hiển thị trên trình duyệt.',
    codeExample: '<!-- Đây là dòng chú thích trong HTML -->',
  },
  {
    id: 'mc-5',
    type: 'multiple-choice',
    originalNumber: 5,
    topic: 'html-structure',
    question: 'Phương án nào sau đây là tên của một phần mềm soạn thảo HTML?',
    options: ['Mozilla Firefox.', 'Pain', 'Spotify.', 'Visual studio code.'],
    correctAnswer: 'D',
    explanation:
      'Visual Studio Code (VS Code) là trình soạn thảo mã nguồn phổ biến hỗ trợ viết HTML, CSS, JavaScript rất hiệu quả.',
    optionExplanations: {
      A: 'Sai. Mozilla Firefox là trình duyệt web dùng để xem trang web, không phải phần mềm soạn thảo.',
      B: 'Sai. Paint (trong đề cương ghi Pain) là phần mềm vẽ tranh đơn giản, không dùng để soạn thảo mã HTML.',
      C: 'Sai. Spotify là ứng dụng nghe nhạc trực tuyến.',
      D: 'Đúng. Visual Studio Code là phần mềm soạn thảo mã nguồn HTML chuyên dụng.',
    },
    knowledgeNote:
      'Các phần mềm soạn thảo HTML phổ biến gồm Visual Studio Code, Sublime Text, Notepad++.',
  },
  {
    id: 'mc-6',
    type: 'multiple-choice',
    originalNumber: 6,
    topic: 'html-structure',
    question: 'Phiên bản hiện tại của HTML là',
    options: ['HTML4.', 'HTML5.', 'HTML6.', 'HTML7.'],
    correctAnswer: 'B',
    explanation:
      'HTML5 là phiên bản chuẩn hiện đại và được sử dụng rộng rãi nhất hiện nay, hỗ trợ tốt đa phương tiện (`<audio>`, `<video>`) và thẻ ngữ nghĩa.',
    optionExplanations: {
      A: 'Sai. HTML4 là phiên bản cũ trước đây, hiện đã được thay thế bởi HTML5.',
      B: 'Đúng. HTML5 là phiên bản tiêu chuẩn hiện hành của ngôn ngữ HTML.',
      C: 'Sai. Không có chuẩn chính thức mang tên HTML6.',
      D: 'Sai. Không có chuẩn chính thức mang tên HTML7.',
    },
    knowledgeNote:
      'HTML5 (Living Standard) là chuẩn hiện tại với khai báo đầu tệp `<!DOCTYPE html>`.',
  },
  {
    id: 'mc-7',
    type: 'multiple-choice',
    originalNumber: 7,
    topic: 'html-structure',
    question: 'Trên trang HTML, thẻ p có ý nghĩa gì?',
    options: [
      'Đoạn văn bản.',
      'Tiêu đề trang web.',
      'Tiêu đề văn bản.',
      'Một câu trích dẫn ngắn.',
    ],
    correctAnswer: 'A',
    explanation:
      'Thẻ `<p>` là viết tắt của Paragraph, dùng để đánh dấu một đoạn văn bản trên trang web.',
    optionExplanations: {
      A: 'Đúng. Thẻ `<p>` (Paragraph) biểu diễn một đoạn văn bản.',
      B: 'Sai. Tiêu đề trang web (hiển thị trên tab trình duyệt) dùng thẻ `<title>`.',
      C: 'Sai. Tiêu đề mục trong văn bản dùng các thẻ `<h1>` đến `<h6>`.',
      D: 'Sai. Câu trích dẫn ngắn dùng thẻ `<q>` hoặc `<blockquote>`.',
    },
    knowledgeNote:
      'Thẻ `<p>...</p>` tạo đoạn văn bản; trình duyệt tự động chừa khoảng cách trên và dưới mỗi đoạn.',
  },
  {
    id: 'mc-8',
    type: 'multiple-choice',
    originalNumber: 8,
    topic: 'html-structure',
    question: 'Phát biểu nào sau đây sai?',
    options: [
      'Một phần tử HTML được định nghĩa bởi thẻ bắt đầu, thẻ kết thúc và phần nội dung nằm giữa cặp thẻ này.',
      'Dòng đầu tiên của mỗi tệp HTML có dạng <!DOCTYPE html> có vai trò thông báo kiểu của tệp là html và được xem là phần tử HTML.',
      '<br> là thẻ đơn.',
      'HTML không nhận biết kí tự xuống dòng (nhấn phím Enter) để kết thúc đoạn văn bản như các phần mềm soạn thảo văn bản thông thường.',
    ],
    correctAnswer: 'B',
    explanation:
      'Khai báo `<!DOCTYPE html>` dùng để thông báo cho trình duyệt biết tài liệu sử dụng chuẩn HTML5, nhưng nó KHÔNG được xem là một phần tử (element) HTML.',
    optionExplanations: {
      A: 'Đúng với cấu trúc chung của phần tử HTML thông thường (trừ các thẻ đơn).',
      B: 'Đây là phát biểu SAI (đáp án cần chọn). `<!DOCTYPE html>` chỉ là dòng khai báo kiểu tài liệu (Document Type Declaration), không phải phần tử HTML.',
      C: 'Đúng. `<br>` là thẻ đơn (void element) vì không có thẻ đóng và không chứa nội dung.',
      D: 'Đúng. Nhấn Enter trong mã nguồn HTML chỉ tạo khoảng trắng; muốn xuống dòng phải dùng thẻ `<br>` hoặc `<p>`.',
    },
    knowledgeNote:
      '`<!DOCTYPE html>` là khai báo chuẩn tài liệu HTML5 đặt ở dòng đầu tiên, không phải là một phần tử HTML.',
  },
  {
    id: 'mc-9',
    type: 'multiple-choice',
    originalNumber: 9,
    topic: 'html-structure',
    question: 'Phát biểu nào sau đây đúng?',
    options: [
      'Phần tử <meta> nằm trong phần tử <body> và được dùng để mô tả các thông tin bổ sung của trang web như cách mã hoá Unicode, từ khoá dùng để tìm kiếm trang, tên tác giả trang web.',
      'Trong sơ đồ hình cây HTML, phần tử <head> là phần tử gốc (root).',
      'Phần tử <title> nằm trong <head> và phải là văn bản thường, không được phép chứa các phần tử con.',
      'Phần tử <html> là không bắt buộc.',
    ],
    correctAnswer: 'C',
    explanation:
      'Thẻ `<title>` nằm bên trong `<head>`, quy định tên trang web hiển thị trên thanh tiêu đề/tab trình duyệt và nội dung bên trong chỉ được phép là văn bản thuần túy.',
    optionExplanations: {
      A: 'Sai. Phần tử `<meta>` phải nằm trong phần tử `<head>`, không nằm trong `<body>`.',
      B: 'Sai. Phần tử gốc (root) của cây HTML là `<html>`, không phải `<head>`.',
      C: 'Đúng. `<title>` thuộc `<head>` và chỉ chứa văn bản thường (không chứa thẻ HTML con khác).',
      D: 'Sai. Phần tử `<html>` là phần tử gốc bao bọc toàn bộ cấu trúc trang web.',
    },
    knowledgeNote:
      'Trong cây HTML: `<html>` là gốc, chứa hai nhánh chính là `<head>` (chứa `<title>`, `<meta>`) và `<body>` (chứa nội dung hiển thị).',
  },
  {
    id: 'mc-10',
    type: 'multiple-choice',
    originalNumber: 10,
    topic: 'html-structure',
    question: 'Em sử dụng thẻ nào để xuống dòng trong một đoạn văn bản trang HTML?',
    options: ['<br/>.', '<hr/>.', '<qr/>.', '<dr/>.'],
    correctAnswer: 'A',
    explanation:
      'Thẻ `<br>` (hoặc `<br/>`, viết tắt của Break) tạo ngắt dòng ngay trong đoạn văn bản mà không tạo đoạn mới.',
    optionExplanations: {
      A: 'Đúng. `<br/>` (Break) dùng để xuống dòng trong đoạn văn bản.',
      B: 'Sai. `<hr/>` (Horizontal Rule) dùng để kẻ một đường ngang phân cách nội dung.',
      C: 'Sai. `<qr/>` không phải thẻ HTML hợp lệ.',
      D: 'Sai. `<dr/>` không phải thẻ HTML hợp lệ.',
    },
    knowledgeNote:
      'Dùng thẻ đơn `<br>` (hoặc `<br/>`) để xuống dòng bên trong đoạn văn bản.',
  },
  {
    id: 'mc-11',
    type: 'multiple-choice',
    originalNumber: 11,
    topic: 'text-formatting',
    question: 'Thẻ HTML nào dùng để đánh dấu đoạn văn bản (paragraph)?',
    options: ['<div>', '<p>', '<span>', '<h1>'],
    correctAnswer: 'B',
    explanation:
      'Thẻ `<p>` (Paragraph) là thẻ chuẩn dùng để đánh dấu một đoạn văn bản trong HTML.',
    optionExplanations: {
      A: 'Sai. `<div>` là thẻ khối tổng quát dùng để gom nhóm và chia bố cục các phần tử.',
      B: 'Đúng. `<p>` dùng để khai báo đoạn văn bản.',
      C: 'Sai. `<span>` là thẻ nội tuyến (inline) dùng để định dạng một phần văn bản nhỏ trên cùng dòng.',
      D: 'Sai. `<h1>` dùng để tạo tiêu đề cấp 1 (tiêu đề lớn nhất).',
    },
    knowledgeNote:
      '`<p>` đánh dấu đoạn văn bản; `<h1>`–`<h6>` đánh dấu tiêu đề; `<div>` chia khối bố cục.',
  },
  {
    id: 'mc-12',
    type: 'multiple-choice',
    originalNumber: 12,
    topic: 'text-formatting',
    question: 'Muốn in đậm một đoạn chữ, thẻ nào phù hợp theo chuẩn HTML5?',
    options: ['<i>', '<strong>', '<em>', '<u>'],
    correctAnswer: 'B',
    explanation:
      'Trong HTML5, thẻ `<strong>` vừa hiển thị chữ in đậm vừa mang ý nghĩa ngữ nghĩa là nội dung quan trọng.',
    optionExplanations: {
      A: 'Sai. Thẻ `<i>` dùng để in nghiêng văn bản.',
      B: 'Đúng. Thẻ `<strong>` in đậm chữ và nhấn mạnh tầm quan trọng theo chuẩn ngữ nghĩa HTML5.',
      C: 'Sai. Thẻ `<em>` dùng để in nghiêng và nhấn mạnh nội dung.',
      D: 'Sai. Thẻ `<u>` dùng để gạch chân văn bản.',
    },
    knowledgeNote:
      'Theo chuẩn HTML5: ưu tiên dùng `<strong>` (in đậm, quan trọng) và `<em>` (in nghiêng, nhấn mạnh).',
  },
  {
    id: 'mc-13',
    type: 'multiple-choice',
    originalNumber: 13,
    topic: 'text-formatting',
    question: 'Thẻ nào dùng để in nghiêng và biểu thị nhấn mạnh nội dung theo ngữ nghĩa?',
    options: ['<u>', '<em>', '<small>', '<mark>'],
    correctAnswer: 'B',
    explanation:
      'Thẻ `<em>` (Emphasized text) dùng để in nghiêng văn bản đồng thời thể hiện sự nhấn mạnh về mặt ngữ nghĩa.',
    optionExplanations: {
      A: 'Sai. `<u>` dùng để gạch chân văn bản.',
      B: 'Đúng. `<em>` in nghiêng và biểu thị nhấn mạnh theo ngữ nghĩa.',
      C: 'Sai. `<small>` dùng để hiển thị chữ nhỏ hơn bình thường (ví dụ chú thích bản quyền).',
      D: 'Sai. `<mark>` dùng để tô sáng (highlight) đoạn văn bản.',
    },
    knowledgeNote:
      'Thẻ `<em>` (emphasis) hiển thị chữ nghiêng và báo cho trình đọc màn hình biết nội dung cần nhấn giọng.',
  },
  {
    id: 'mc-14',
    type: 'multiple-choice',
    originalNumber: 14,
    topic: 'text-formatting',
    question: 'Để tạo dòng ngắt dòng trong HTML, ta dùng thẻ nào?',
    options: ['<br>', '<hr>', '<nl>', '<break>'],
    correctAnswer: 'A',
    explanation:
      'Thẻ `<br>` (Line Break) được sử dụng để ngắt dòng tại vị trí đặt thẻ.',
    optionExplanations: {
      A: 'Đúng. `<br>` là thẻ tạo ngắt dòng trong HTML.',
      B: 'Sai. `<hr>` tạo đường kẻ ngang phân tách nội dung.',
      C: 'Sai. `<nl>` không phải thẻ HTML chuẩn.',
      D: 'Sai. `<break>` không tồn tại trong HTML.',
    },
    knowledgeNote:
      '`<br>` viết tắt của Break (ngắt dòng), `<hr>` viết tắt của Horizontal Rule (đường kẻ ngang).',
  },
  {
    id: 'mc-15',
    type: 'multiple-choice',
    originalNumber: 15,
    topic: 'text-formatting',
    question: 'Thẻ dùng để đánh dấu văn bản nổi bật bằng cách highlight?',
    options: ['<mark>', '<strong>', '<b>', '<em>'],
    correctAnswer: 'A',
    explanation:
      'Thẻ `<mark>` tô nền vàng (highlight) cho phần văn bản nhằm làm nổi bật thông tin cần chú ý.',
    optionExplanations: {
      A: 'Đúng. `<mark>` dùng để đánh dấu nổi bật (highlight) văn bản.',
      B: 'Sai. `<strong>` dùng để in đậm và nhấn mạnh tầm quan trọng.',
      C: 'Sai. `<b>` dùng để in đậm đơn thuần.',
      D: 'Sai. `<em>` dùng để in nghiêng và nhấn mạnh ngữ nghĩa.',
    },
    knowledgeNote:
      'Thẻ `<mark>từ khóa</mark>` mặc định hiển thị với nền màu vàng như bút dạ quang.',
  },
  {
    id: 'mc-16',
    type: 'multiple-choice',
    originalNumber: 16,
    topic: 'lists-tables',
    question: 'Thẻ HTML dùng để tạo các ô dữ liệu trong bảng là',
    options: ['<td>.', '<th>.', '<table>.', '<tr>.'],
    correctAnswer: 'A',
    explanation:
      'Thẻ `<td>` (Table Data) dùng để tạo một ô chứa dữ liệu thông thường bên trong một hàng (`<tr>`) của bảng.',
    optionExplanations: {
      A: 'Đúng. `<td>` (Table Data) là thẻ tạo ô dữ liệu trong bảng.',
      B: 'Sai. `<th>` (Table Header) tạo ô tiêu đề của cột/hàng (chữ in đậm, căn giữa mặc định).',
      C: 'Sai. `<table>` là thẻ bao bọc toàn bộ bảng.',
      D: 'Sai. `<tr>` (Table Row) dùng để tạo một hàng trong bảng.',
    },
    knowledgeNote:
      'Cấu trúc bảng cơ bản: `<table>` (bảng) → `<tr>` (hàng) → `<th>` (ô tiêu đề) hoặc `<td>` (ô dữ liệu).',
  },
  {
    id: 'mc-17',
    type: 'multiple-choice',
    originalNumber: 17,
    topic: 'lists-tables',
    question: 'Thẻ HTML dùng để tạo một hàng trong bảng là',
    options: ['<td>.', '<th>.', '<table>.', '<tr>.'],
    correctAnswer: 'D',
    explanation:
      'Thẻ `<tr>` là viết tắt của Table Row, dùng để tạo một dòng (hàng) trong bảng HTML.',
    optionExplanations: {
      A: 'Sai. `<td>` dùng để tạo ô dữ liệu nằm trong hàng.',
      B: 'Sai. `<th>` dùng để tạo ô tiêu đề nằm trong hàng.',
      C: 'Sai. `<table>` dùng để khai báo toàn bộ bảng.',
      D: 'Đúng. `<tr>` (Table Row) tạo một hàng trong bảng.',
    },
    knowledgeNote:
      'Mỗi hàng trong bảng được đặt trong cặp thẻ `<tr>...</tr>`, chứa các ô `<th>` hoặc `<td>`.',
  },
  {
    id: 'mc-18',
    type: 'multiple-choice',
    originalNumber: 18,
    topic: 'lists-tables',
    question: 'Thẻ HTML dùng để tiêu đề của cột dữ liệu trong bảng là',
    options: ['<td>.', '<th>.', '<table>.', '<tr>.'],
    correctAnswer: 'B',
    explanation:
      'Thẻ `<th>` (Table Header) tạo ô tiêu đề trong bảng; trình duyệt mặc định in đậm và căn giữa nội dung của `<th>`.',
    optionExplanations: {
      A: 'Sai. `<td>` dùng cho ô dữ liệu bình thường.',
      B: 'Đúng. `<th>` (Table Header) tạo ô tiêu đề cho cột hoặc hàng trong bảng.',
      C: 'Sai. `<table>` tạo khung bảng tổng thể.',
      D: 'Sai. `<tr>` tạo một hàng của bảng.',
    },
    knowledgeNote:
      'Dùng `<th>` cho hàng tiêu đề giúp bảng rõ ràng và hỗ trợ tốt cho trình đọc màn hình.',
  },
  {
    id: 'mc-19',
    type: 'multiple-choice',
    originalNumber: 19,
    topic: 'lists-tables',
    question: 'Khi tạo danh sách, thuộc tính type được dùng để làm gì?',
    options: [
      'Xác định giá trị bắt đầu đánh số, nhận giá trị là các số nguyên.',
      'Xác định kiểu danh sách.',
      'Xác định kiểu kí tự đầu dòng.',
      'Xác định kiểu đánh số, các kiểu đánh số là "1", "A", "a", "I" và "i".',
    ],
    correctAnswer: 'D',
    explanation:
      'Trong danh sách có thứ tự `<ol>`, thuộc tính `type` quy định kiểu đánh số thứ tự gồm: `"1"` (số), `"A"` (chữ hoa), `"a"` (chữ thường), `"I"` (La Mã hoa) và `"i"` (La Mã thường).',
    optionExplanations: {
      A: 'Sai. Việc xác định giá trị bắt đầu đánh số là chức năng của thuộc tính `start` (ví dụ `start="5"`).',
      B: 'Sai. Kiểu danh sách (có thứ tự hay không thứ tự) do tên thẻ `<ol>` hoặc `<ul>` quyết định.',
      C: 'Sai. Kiểu kí tự đầu dòng (cho `<ul>`) được thiết lập bằng `list-style-type` trong CSS (`style`).',
      D: 'Đúng. Thuộc tính `type` của `<ol>` xác định kiểu đánh số `"1"`, `"A"`, `"a"`, `"I"`, `"i"`.',
    },
    knowledgeNote:
      'Đối với `<ol>`: `type` chọn kiểu đánh số (`1`, `A`, `a`, `I`, `i`), còn `start` chọn số bắt đầu.',
    codeExample: '<ol type="I" start="2">\n  <li>Mục hai</li>\n</ol>',
  },
  {
    id: 'mc-20',
    type: 'multiple-choice',
    originalNumber: 20,
    topic: 'lists-tables',
    question: 'Phát biểu nào sau đây đúng?',
    options: [
      'Để thêm tiêu đề cho bảng, ta sử dụng thẻ <caption>, ngay trước thẻ <table>.',
      'Các dạng danh sách trong HTML cơ bản gồm danh sách có thứ tự và danh sách khống có thứ tự.',
      'Để chọn kí tự đầu dòng, ta thiết lập giá trị của đặc tính list-style-type trong thuộc tính style bằng một trong 4 giá trị disc, circle, square và none.',
      'Sử dụng thuộc tính con length và height của thuộc tính style để điều chỉnh kích thước của bảng.',
    ],
    correctAnswer: 'C',
    explanation:
      'Với danh sách không có thứ tự `<ul>`, thuộc tính CSS `list-style-type` nhận các giá trị phổ biến `disc` (chấm tròn đặc), `circle` (tròn rỗng), `square` (ô vuông) và `none` (không có kí tự đầu dòng).',
    optionExplanations: {
      A: 'Sai. Thẻ `<caption>` phải đặt ngay SAU thẻ mở `<table>` (nằm bên trong `<table>`), không phải trước `<table>`.',
      B: 'Sai theo đáp án đề cương (trong HTML còn có dạng thứ 3 là danh sách mô tả `<dl>`).',
      C: 'Đúng. `style="list-style-type: ..."` dùng 4 giá trị `disc`, `circle`, `square`, `none` để tùy chỉnh dấu đầu dòng.',
      D: 'Sai. Để chỉnh kích thước bảng dùng `width` (chiều rộng) và `height` (chiều cao), không có `length`.',
    },
    knowledgeNote:
      'Thẻ `<caption>` đặt ngay sau `<table>`; kích thước dùng `width`/`height`; dấu đầu dòng dùng `list-style-type`.',
  },
  {
    id: 'mc-21',
    type: 'multiple-choice',
    originalNumber: 21,
    topic: 'lists-tables',
    question: 'Cặp thẻ nào trong HTML dùng để tạo danh sách có thứ tự?',
    options: ['<ul></ul>.', '<il></il>.', '<ol></ol>.', '<al></al>.'],
    correctAnswer: 'C',
    explanation:
      '`<ol>` là viết tắt của Ordered List (danh sách có thứ tự), tự động đánh số hoặc chữ cái cho từng mục `<li>`.',
    optionExplanations: {
      A: 'Sai. `<ul></ul>` (Unordered List) tạo danh sách không có thứ tự.',
      B: 'Sai. `<il>` không phải thẻ HTML hợp lệ (các mục con dùng `<li>` - List Item).',
      C: 'Đúng. `<ol></ol>` (Ordered List) tạo danh sách có thứ tự.',
      D: 'Sai. `<al>` không phải thẻ HTML hợp lệ.',
    },
    knowledgeNote:
      'Ghi nhớ: `ol` = Ordered List (có thứ tự), `ul` = Unordered List (không thứ tự), `li` = List Item.',
  },
  {
    id: 'mc-22',
    type: 'multiple-choice',
    originalNumber: 22,
    topic: 'lists-tables',
    question: 'Cặp thẻ nào trong HTML dùng để tạo danh sách không có thứ tự?',
    options: ['<ul></ul>.', '<il></il>.', '<ol></ol>.', '<al></al>.'],
    correctAnswer: 'A',
    explanation:
      '`<ul>` là viết tắt của Unordered List (danh sách không có thứ tự), hiển thị các mục bằng dấu đầu dòng (bullet).',
    optionExplanations: {
      A: 'Đúng. `<ul></ul>` tạo danh sách không có thứ tự.',
      B: 'Sai. `<il>` không phải thẻ HTML hợp lệ.',
      C: 'Sai. `<ol></ol>` tạo danh sách có thứ tự.',
      D: 'Sai. `<al>` không phải thẻ HTML hợp lệ.',
    },
    knowledgeNote:
      'Danh sách không có thứ tự dùng cặp thẻ `<ul>...</ul>`, bên trong mỗi mục dùng `<li>...</li>`.',
  },
  {
    id: 'mc-23',
    type: 'multiple-choice',
    originalNumber: 23,
    topic: 'lists-tables',
    question: 'Để gộp trên cùng một hàng trong bảng, em sử dụng thuộc tính nào?',
    options: ['rowspan.', 'colspan.', 'colframe.', 'rowsize.'],
    correctAnswer: 'B',
    explanation:
      'Gộp các ô trên cùng một hàng tức là một ô kéo dài qua nhiều cột, nên sử dụng thuộc tính `colspan` (column span).',
    optionExplanations: {
      A: 'Sai. `rowspan` dùng để gộp các ô theo chiều dọc (trên cùng một cột, kéo dài qua nhiều hàng).',
      B: 'Đúng. `colspan` gộp nhiều cột trên cùng một hàng.',
      C: 'Sai. `colframe` không phải thuộc tính gộp ô trong HTML.',
      D: 'Sai. `rowsize` không phải thuộc tính HTML hợp lệ.',
    },
    knowledgeNote:
      'Mẹo nhớ: gộp ô theo HÀNG (trải dài qua nhiều CỘT) → `colspan`; gộp ô theo CỘT (trải dài qua nhiều HÀNG) → `rowspan`.',
    codeExample: '<td colspan="2">Ô gộp 2 cột trên 1 hàng</td>',
  },
  {
    id: 'mc-24',
    type: 'multiple-choice',
    originalNumber: 24,
    topic: 'lists-tables',
    question: 'Để gộp trên cùng một cột trong bảng, em sử dụng thuộc tính nào?',
    options: ['rowspan.', 'colspan.', 'colframe.', 'rowsize.'],
    correctAnswer: 'A',
    explanation:
      'Gộp các ô trên cùng một cột tức là một ô kéo dài qua nhiều hàng theo chiều dọc, nên sử dụng thuộc tính `rowspan` (row span).',
    optionExplanations: {
      A: 'Đúng. `rowspan` gộp nhiều hàng trên cùng một cột.',
      B: 'Sai. `colspan` gộp nhiều cột trên cùng một hàng.',
      C: 'Sai. `colframe` không phải thuộc tính HTML chuẩn.',
      D: 'Sai. `rowsize` không phải thuộc tính HTML chuẩn.',
    },
    knowledgeNote:
      '`<td rowspan="3">` giúp một ô chiếm chiều cao bằng 3 hàng liền kề trên cùng một cột.',
  },
  {
    id: 'mc-25',
    type: 'multiple-choice',
    originalNumber: 25,
    topic: 'lists-tables',
    question: 'Để định dạng màu nền cho bảng, em sử dụng thuộc tính nào?',
    options: ['background.', 'color.', 'bgcolor.', 'tablecolor.'],
    correctAnswer: 'C',
    explanation:
      'Theo đề cương và cú pháp thuộc tính bảng HTML truyền thống, `bgcolor` (background color) được dùng để đặt màu nền cho bảng hoặc ô/hàng.',
    optionExplanations: {
      A: 'Sai. Trong HTML thuần, `background` trước đây dùng để đặt ảnh nền chứ không phải tên thuộc tính màu nền của câu hỏi này (trong CSS là `background-color`).',
      B: 'Sai. `color` trong CSS dùng để chỉnh màu chữ, không phải màu nền.',
      C: 'Đúng (theo đáp án đề cương). `bgcolor` là thuộc tính đặt màu nền cho thẻ `<table>`, `<tr>`, `<td>`.',
      D: 'Sai. `tablecolor` không tồn tại trong HTML.',
    },
    knowledgeNote:
      'Trong bài tập HTML cơ bản dùng thuộc tính `bgcolor`; khi viết chuẩn CSS hiện đại dùng `style="background-color: ..."`.',
  },
  {
    id: 'mc-26',
    type: 'multiple-choice',
    originalNumber: 26,
    topic: 'lists-tables',
    question: 'Để định dạng viền cho bảng, em sử dụng thuộc tính nào?',
    options: ['background.', 'color.', 'border.', 'tableborder.'],
    correctAnswer: 'C',
    explanation:
      'Thuộc tính `border` (ví dụ `<table border="1">` hoặc trong CSS `style="border: 1px solid black;"`) dùng để hiển thị và định dạng đường viền cho bảng.',
    optionExplanations: {
      A: 'Sai. `background` liên quan đến nền.',
      B: 'Sai. `color` dùng để quy định màu văn bản.',
      C: 'Đúng. `border` là thuộc tính dùng để tạo và định dạng đường viền cho bảng.',
      D: 'Sai. `tableborder` không phải thuộc tính hợp lệ.',
    },
    knowledgeNote:
      'Mặc định bảng HTML không có đường viền; cần thêm thuộc tính `border` hoặc CSS `border` để hiện khung bảng.',
  },
  {
    id: 'mc-27',
    type: 'multiple-choice',
    originalNumber: 27,
    topic: 'links-media',
    question: 'Thẻ nào trong HTML được dùng để tạo liên kết?',
    options: ['<b>.', '<i>.', '<a>.', '<l>.'],
    correctAnswer: 'C',
    explanation:
      'Thẻ `<a>` (Anchor) được sử dụng để tạo siêu liên kết (hyperlink) trong HTML, kết hợp với thuộc tính `href` để chỉ định địa chỉ đích.',
    optionExplanations: {
      A: 'Sai. Thẻ `<b>` dùng để in đậm văn bản, không có chức năng tạo liên kết.',
      B: 'Sai. Thẻ `<i>` dùng để in nghiêng văn bản.',
      C: 'Đúng. Thẻ `<a>` (Anchor) dùng để tạo siêu liên kết trong HTML.',
      D: 'Sai. Thẻ `<l>` không phải thẻ HTML dùng để tạo liên kết.',
    },
    knowledgeNote:
      'Sử dụng thẻ `<a>` cùng thuộc tính `href` để xác định địa chỉ đích của siêu liên kết.',
    codeExample: '<a href="https://www.google.com/">Google</a>',
  },
  {
    id: 'mc-28',
    type: 'multiple-choice',
    originalNumber: 28,
    topic: 'links-media',
    question: 'Trường hợp liên kết nào sau đây là liên kết ngoài?',
    options: [
      'Liên kết từ một trang web tới một trang web khác trên Internet.',
      'Liên kết tới trang web thuộc thư mục khác, dưới hai (hay nhiều) cấp.',
      'Liên kết tới vị trí khác trong cùng trang web.',
      'Liên kết tới trang web cùng thư mục.',
    ],
    correctAnswer: 'A',
    explanation:
      'Liên kết ngoài (external link) là liên kết trỏ từ trang web hiện tại sang một trang web thuộc tên miền/trang khác trên Internet, thường dùng đường dẫn tuyệt đối.',
    optionExplanations: {
      A: 'Đúng. Liên kết tới một trang web khác trên Internet là liên kết ngoài.',
      B: 'Sai. Đây là liên kết trong (internal link) giữa các trang cùng website nằm ở thư mục con.',
      C: 'Sai. Đây là liên kết neo (anchor link) di chuyển đến vị trí khác trong chính trang đó (dùng `#id`).',
      D: 'Sai. Đây là liên kết trong cùng thư mục của một website.',
    },
    knowledgeNote:
      'Liên kết ngoài dẫn đến trang web ở website khác (dùng URL tuyệt đối có `https://...`); liên kết trong dẫn tới trang thuộc cùng website.',
  },
  {
    id: 'mc-29',
    type: 'multiple-choice',
    originalNumber: 29,
    topic: 'links-media',
    question:
      'Trong trường hợp trang web liên kết tới thuộc thư mục khác và ở mức trên, ta sử dụng các kí tự nào khi viết đường dẫn?',
    options: ['"..".', '"../".', '"./".', '"/..".'],
    correctAnswer: 'B',
    explanation:
      'Trong đường dẫn tương đối, kí hiệu `../` dùng để lùi lên một cấp thư mục cha so với vị trí tệp hiện tại.',
    optionExplanations: {
      A: 'Sai. Thiếu dấu gạch chéo `/` phân tách cấp thư mục.',
      B: 'Đúng. `../` đại diện cho thư mục cha ở mức trên ngay sát thư mục hiện tại.',
      C: 'Sai. `./` biểu thị thư mục hiện tại.',
      D: 'Sai. `/..` viết ngược thứ tự kí tự.',
    },
    knowledgeNote:
      'Đường dẫn tương đối: `./` là thư mục hiện tại; `../` là lùi lên 1 cấp thư mục cha; `../../` là lùi lên 2 cấp.',
    codeExample: '<a href="../index.html">Quay về trang chủ</a>',
  },
  {
    id: 'mc-30',
    type: 'multiple-choice',
    originalNumber: 30,
    topic: 'links-media',
    question: 'Thẻ HTML nào dùng để hiển thị ảnh trong trang web?',
    options: ['<image>.', '<pic>.', '<img>.', '<photo>.'],
    correctAnswer: 'C',
    explanation:
      'Thẻ `<img>` (Image) là thẻ đơn dùng để chèn và hiển thị hình ảnh vào trang web HTML.',
    optionExplanations: {
      A: 'Sai. Trong HTML chuẩn không dùng `<image>` mà viết gọn là `<img>`.',
      B: 'Sai. `<pic>` không phải thẻ HTML hợp lệ.',
      C: 'Đúng. `<img>` là thẻ chuẩn để chèn hình ảnh vào trang web.',
      D: 'Sai. `<photo>` không phải thẻ HTML hợp lệ.',
    },
    knowledgeNote:
      'Thẻ `<img>` là thẻ đơn, cần thuộc tính `src` (đường dẫn ảnh) và nên có `alt` (văn bản thay thế).',
    codeExample: '<img src="images/fpt.jpg" alt="FPT School">',
  },
  {
    id: 'mc-31',
    type: 'multiple-choice',
    originalNumber: 31,
    topic: 'links-media',
    question: 'Phát biểu nào sau đây sai?',
    options: [
      'Có hai loại URL chính là đường dẫn tuyệt đối và đường dẫn tương đối.',
      'Đường dẫn tương đối không yêu cầu giao thức hay tên miền mà chỉ cần tên đường dẫn.',
      'Các tệp có phần mở rộng .txt là các siêu văn bản.',
      'Siêu văn bản là loại văn bản mà nội dung của nó không chỉ chứa văn bản mà còn có thể chứa nhiều dạng dữ liệu khác như âm thanh, hình ảnh,… và đặc biệt là chứa các siêu liên kết tới siêu văn bản khác.',
    ],
    correctAnswer: 'C',
    explanation:
      'Tệp `.txt` là văn bản thuần túy (plain text), chỉ chứa kí tự chữ và không hỗ trợ siêu liên kết hay đa phương tiện, nên KHÔNG phải siêu văn bản.',
    optionExplanations: {
      A: 'Đúng. Đường dẫn có 2 loại là tuyệt đối (đầy đủ giao thức, tên miền) và tương đối.',
      B: 'Đúng. Đường dẫn tương đối chỉ ghi đường đi tính từ vị trí hiện tại trong thư mục dự án.',
      C: 'Đây là phát biểu SAI (đáp án cần chọn). Tệp `.txt` là văn bản thường; siêu văn bản có phần mở rộng `.html` hoặc `.htm`.',
      D: 'Đúng với khái niệm siêu văn bản (Hypertext).',
    },
    knowledgeNote:
      'Văn bản thuần túy có đuôi `.txt`; siêu văn bản (chứa thẻ đánh dấu, đa phương tiện và siêu liên kết) có đuôi `.html`.',
  },
  {
    id: 'mc-32',
    type: 'multiple-choice',
    originalNumber: 32,
    topic: 'links-media',
    question: 'Đoạn mã HTML dùng để tạo liên kết tới trang web https://www.google.com/ là',
    options: [
      '<a url="https://www.google.com/">Google</a>.',
      '<a href="https://www.google.com/">Google</a>.',
      '<a link="https://www.google.com/">Google</a>.',
      '<a domain="https://www.google.com/">Google</a>.',
    ],
    correctAnswer: 'B',
    explanation:
      'Thẻ `<a>` sử dụng thuộc tính `href` (Hypertext Reference) để khai báo địa chỉ URL đích của liên kết.',
    optionExplanations: {
      A: 'Sai. Thẻ `<a>` không dùng thuộc tính `url`.',
      B: 'Đúng. Cú pháp chuẩn là `<a href="URL">Nội dung hiển thị</a>`.',
      C: 'Sai. Không dùng thuộc tính `link` trong thẻ `<a>`.',
      D: 'Sai. Không có thuộc tính `domain` trong thẻ `<a>`.',
    },
    knowledgeNote:
      'Luôn viết đúng tên thuộc tính `href="..."` bên trong thẻ mở `<a>`.',
  },
  {
    id: 'mc-33',
    type: 'multiple-choice',
    originalNumber: 33,
    topic: 'links-media',
    question:
      'Đoạn mã HTML dùng để tạo liên kết từ trang homepage.html tới trang product.html trong thư mục project là',
    options: [
      '<a href="project/homepage.html">Product List</a>.',
      '<a url="project/product">Product List</a>.',
      '<a link="project/product.html">Product List</a>.',
      '<a href="project/product.html">Product List</a>.',
    ],
    correctAnswer: 'D',
    explanation:
      'Để đi từ `homepage.html` vào thư mục con `project` và mở `product.html`, ta dùng thuộc tính `href="project/product.html"`.',
    optionExplanations: {
      A: 'Sai. Đường dẫn `project/homepage.html` trỏ nhầm tên tệp đích.',
      B: 'Sai. Sai cả tên thuộc tính (`url` thay vì `href`) và thiếu phần mở rộng `.html`.',
      C: 'Sai. Sai tên thuộc tính (`link` thay vì `href`).',
      D: 'Đúng. Dùng thuộc tính `href="project/product.html"` trong thẻ `<a>`.',
    },
    knowledgeNote:
      'Đường dẫn tương đối vào thư mục con có dạng `ten_thu_muc/ten_tep.html`.',
  },
  {
    id: 'mc-34',
    type: 'multiple-choice',
    originalNumber: 34,
    topic: 'links-media',
    question: 'Thuộc tính nào của thẻ <img> là bắt buộc?',
    options: ['src.', 'url.', 'sizes.', 'alt.'],
    correctAnswer: 'A',
    explanation:
      'Thuộc tính `src` (source) chỉ định đường dẫn đến tệp ảnh nên bắt buộc phải có để trình duyệt biết cần tải hình ảnh nào.',
    optionExplanations: {
      A: 'Đúng. `src` là thuộc tính bắt buộc xác định nguồn ảnh.',
      B: 'Sai. Thẻ `<img>` không sử dụng thuộc tính `url`.',
      C: 'Sai. `sizes` là thuộc tính tùy chọn cho ảnh đáp ứng (responsive images).',
      D: 'Sai. `alt` rất quan trọng (nên có) để mô tả ảnh khi ảnh lỗi hoặc cho người khiếm thị, nhưng `src` là thuộc tính bắt buộc để hiển thị ảnh.',
    },
    knowledgeNote:
      'Thẻ `<img>` bắt buộc phải có `src="đường_dẫn_ảnh"` để trình duyệt hiển thị được hình ảnh.',
  },
  {
    id: 'mc-35',
    type: 'multiple-choice',
    originalNumber: 35,
    topic: 'links-media',
    question: 'Để chèn tệp âm thanh vào trang web, em sử dụng thẻ HTML nào?',
    options: ['<sound>.', '<music>.', '<audio>.', '<video>.'],
    correctAnswer: 'C',
    explanation:
      'HTML5 cung cấp thẻ `<audio>` để nhúng và phát các tệp âm thanh (như `.mp3`, `.wav`, `.ogg`) trực tiếp trên trang web.',
    optionExplanations: {
      A: 'Sai. `<sound>` không phải thẻ HTML5 chuẩn.',
      B: 'Sai. `<music>` không tồn tại trong HTML.',
      C: 'Đúng. `<audio>` là thẻ chuẩn HTML5 dùng để chèn âm thanh.',
      D: 'Sai. `<video>` dùng để chèn video (hình ảnh kèm tiếng).',
    },
    knowledgeNote:
      'Để chèn âm thanh dùng `<audio src="..." controls></audio>`; để chèn video dùng `<video src="..." controls></video>`.',
  },
  {
    id: 'mc-36',
    type: 'multiple-choice',
    originalNumber: 36,
    topic: 'ai',
    question:
      'Một hệ thống AI được sử dụng để phát hiện thư điện tử rác. Sau khi được huấn luyện bằng nhiều mẫu thư điện tử, hệ thống có thể nhận diện những thư rác mới chưa từng gặp trước đó. Hoạt động này thể hiện đặc trưng nào của trí tuệ nhân tạo?',
    options: [
      'Khả năng lưu trữ và truy xuất dữ liệu.',
      'Khả năng học từ dữ liệu và nhận dạng mẫu.',
      'Khả năng thực hiện các phép tính với tốc độ cao.',
      'Khả năng thực hiện tuần tự các lệnh theo chương trình cố định.',
    ],
    correctAnswer: 'B',
    explanation:
      'Việc hệ thống được huấn luyện từ nhiều mẫu dữ liệu để tự rút ra quy luật và nhận diện dữ liệu mới là đặc trưng "học" (học máy) và nhận dạng mẫu của AI.',
    optionExplanations: {
      A: 'Sai. Lưu trữ và truy xuất là chức năng cơ bản của mọi hệ thống cơ sở dữ liệu, không phải đặc trưng trí tuệ của AI.',
      B: 'Đúng. Hệ thống AI học từ tập dữ liệu mẫu để nhận diện các thư rác mới chưa từng gặp.',
      C: 'Sai. Tính toán nhanh là ưu điểm phần cứng của máy tính thông thường, không riêng gì AI.',
      D: 'Sai. Thực hiện tuần tự theo lệnh cố định là lập trình truyền thống, không phải khả năng tự học của AI.',
    },
    knowledgeNote:
      '5 đặc trưng của AI: khả năng học, khả năng suy luận, khả năng nhận thức, khả năng hiểu ngôn ngữ và khả năng giải quyết vấn đề.',
  },
  {
    id: 'mc-37',
    type: 'multiple-choice',
    originalNumber: 37,
    topic: 'ai',
    question: 'Phát biểu nào sau đây sai?',
    options: [
      'Mục tiêu của việc phát triển ứng dụng AI là nhằm xây dựng các phần mềm giúp máy tính có được những năng lực trí tuệ như con người.',
      'Chương trình máy tính chơi cờ là một ví dụ của trí tuệ nhân tạo mạnh.',
      'Giữa AI và tự động hoá có sự khác biệt.',
      'Mọi ứng dụng AI trong thực tế đều cần có sự kết hợp ở các mức độ khác nhau của những đặc trưng trí tuệ.',
    ],
    correctAnswer: 'B',
    explanation:
      'Chương trình máy tính chơi cờ chỉ thực hiện tốt một nhiệm vụ cụ thể trong phạm vi hẹp, nên đây là ví dụ của Trí tuệ nhân tạo hẹp (AI yếu), KHÔNG phải AI mạnh.',
    optionExplanations: {
      A: 'Đúng với mục tiêu tổng quát của Trí tuệ nhân tạo.',
      B: 'Đây là phát biểu SAI (đáp án cần chọn). Chương trình chơi cờ (như Deep Blue, AlphaGo) thuộc AI hẹp (AI yếu - ANI).',
      C: 'Đúng. Tự động hóa làm theo kịch bản lập trình sẵn, còn AI có khả năng học và thích nghi.',
      D: 'Đúng. Các hệ thống AI thực tế thường kết hợp nhiều đặc trưng (nhận thức, học, suy luận...).',
    },
    knowledgeNote:
      'Phân biệt AI hẹp (ANI - chuyên một việc như chơi cờ, nhận diện mặt) và AI tổng quát/AI mạnh (AGI - trí tuệ toàn diện như con người, hiện chưa đạt được).',
  },
  {
    id: 'mc-38',
    type: 'multiple-choice',
    originalNumber: 38,
    topic: 'ai',
    question: 'Sự phát triển của AI mang lại lợi ích như thế nào cho lĩnh vực giáo dục?',
    options: [
      'AI hỗ trợ tự động hoá cập nhật chứng từ, hoá đơn vào cơ sở dữ liệu của ngân hàng.',
      'AI được sử dụng để phát triển các phương tiện tự lái, quản lí giao thông thông minh và định tuyến phương tiện vận tải.',
      'Các trợ lí ảo học tập dựa trên AI có thể hỗ trợ học sinh và giáo viên bằng cách trả lời câu hỏi, cung cấp hướng dẫn và tài liệu học tập.',
      'AI có thể giúp người nông dân tối ưu hoá quy trình chăm sóc vật nuôi và cây trồng.',
    ],
    correctAnswer: 'C',
    explanation:
      'Trong giáo dục, AI giúp cá nhân hóa việc học thông qua trợ lí ảo, giải đáp thắc mắc, gợi ý tài liệu và hỗ trợ giáo viên chấm bài, soạn giảng.',
    optionExplanations: {
      A: 'Sai. Đây là ứng dụng AI trong lĩnh vực tài chính – ngân hàng.',
      B: 'Sai. Đây là ứng dụng AI trong lĩnh vực giao thông vận tải.',
      C: 'Đúng. Trợ lí ảo học tập hỗ trợ học sinh và giáo viên là lợi ích trực tiếp của AI trong giáo dục.',
      D: 'Sai. Đây là ứng dụng AI trong lĩnh vực nông nghiệp.',
    },
    knowledgeNote:
      'Đọc kỹ từ khóa lĩnh vực trong câu hỏi: Giáo dục gắn với dạy học, trợ lí ảo học tập, cá nhân hóa lộ trình học.',
  },
  {
    id: 'mc-39',
    type: 'multiple-choice',
    originalNumber: 39,
    topic: 'hardware-ports',
    question: 'Thiết bị nào sau đây không phải là thiết bị ngoại vi của máy tính?',
    options: ['Chuột', 'Bàn phím', 'CPU', 'Máy in'],
    correctAnswer: 'C',
    explanation:
      'CPU (Central Processing Unit - Bộ xử lí trung tâm) là thành phần xử lí lõi bên trong thân máy, không phải thiết bị ngoại vi.',
    optionExplanations: {
      A: 'Sai. Chuột là thiết bị ngoại vi (thiết bị nhập).',
      B: 'Sai. Bàn phím là thiết bị ngoại vi (thiết bị nhập).',
      C: 'Đúng. CPU nằm trong khối hệ thống trung tâm, không phải thiết bị ngoại vi.',
      D: 'Sai. Máy in là thiết bị ngoại vi (thiết bị xuất).',
    },
    knowledgeNote:
      'Thiết bị ngoại vi là các thiết bị kết nối bên ngoài để nhập/xuất hoặc lưu trữ mở rộng (chuột, bàn phím, màn hình, máy in, loa...).',
  },
  {
    id: 'mc-40',
    type: 'multiple-choice',
    originalNumber: 40,
    topic: 'hardware-ports',
    question: 'Cổng HDMI được sử dụng chủ yếu để:',
    options: [
      'Truyền âm thanh và hình ảnh chất lượng cao',
      'Truyền dữ liệu văn bản',
      'Kết nối chuột không dây',
      'Cấp nguồn cho ổ cứng ngoài',
    ],
    correctAnswer: 'A',
    explanation:
      'HDMI (High-Definition Multimedia Interface) cho phép truyền đồng thời cả tín hiệu hình ảnh độ phân giải cao và âm thanh kĩ thuật số qua một sợi cáp.',
    optionExplanations: {
      A: 'Đúng. HDMI truyền tải cả hình ảnh và âm thanh chất lượng cao (tới màn hình, máy chiếu, TV).',
      B: 'Sai. Cổng HDMI không chuyên dùng để truyền dữ liệu văn bản.',
      C: 'Sai. Chuột không dây thường dùng đầu thu USB hoặc Bluetooth.',
      D: 'Sai. Cấp nguồn và truyền dữ liệu ổ cứng ngoài thường dùng cổng USB.',
    },
    knowledgeNote:
      'HDMI truyền cả hình ảnh + âm thanh chất lượng cao; VGA chỉ truyền tín hiệu hình ảnh analog.',
  },
  {
    id: 'mc-41',
    type: 'multiple-choice',
    originalNumber: 41,
    topic: 'network-protocols',
    question: 'Mạng cục bộ còn được gọi là',
    options: ['mạng WAN.', 'mạng PAN.', 'mạng MAN.', 'mạng LAN'],
    correctAnswer: 'D',
    explanation:
      'LAN (Local Area Network) là mạng cục bộ, kết nối các máy tính trong phạm vi địa lý hẹp như gia đình, phòng thực hành hoặc tòa nhà.',
    optionExplanations: {
      A: 'Sai. WAN (Wide Area Network) là mạng diện rộng.',
      B: 'Sai. PAN (Personal Area Network) là mạng cá nhân (ví dụ kết nối Bluetooth quanh một người).',
      C: 'Sai. MAN (Metropolitan Area Network) là mạng đô thị.',
      D: 'Đúng. LAN (Local Area Network) là mạng cục bộ.',
    },
    knowledgeNote:
      'Phân loại theo phạm vi: PAN (cá nhân) < LAN (cục bộ) < MAN (đô thị) < WAN (diện rộng, như Internet).',
  },
  {
    id: 'mc-42',
    type: 'multiple-choice',
    originalNumber: 42,
    topic: 'network-protocols',
    question: 'Trong bộ giao thức TCP/IP, giao thức TCP có chức năng chính nào sau đây?',
    options: [
      'Xác định địa chỉ của các thiết bị trên mạng.',
      'Đảm bảo dữ liệu được truyền đầy đủ, chính xác và đúng thứ tự giữa các thiết bị.',
      'Chuyển đổi tên miền thành địa chỉ IP.',
      'Định tuyến các gói tin từ mạng này sang mạng khác.',
    ],
    correctAnswer: 'B',
    explanation:
      'TCP (Transmission Control Protocol) thiết lập kết nối, chia nhỏ dữ liệu thành gói tin, kiểm tra lỗi và gửi lại nếu mất để đảm bảo dữ liệu đến nơi đầy đủ, chính xác và đúng thứ tự.',
    optionExplanations: {
      A: 'Sai. Xác định địa chỉ thiết bị (địa chỉ IP) là nhiệm vụ của giao thức IP.',
      B: 'Đúng. TCP đảm bảo truyền dữ liệu tin cậy: đầy đủ, chính xác và đúng thứ tự.',
      C: 'Sai. Chuyển đổi tên miền sang địa chỉ IP là chức năng của hệ thống DNS.',
      D: 'Sai. Định tuyến gói tin giữa các mạng là chức năng của giao thức IP và thiết bị Router.',
    },
    knowledgeNote:
      'Trong bộ TCP/IP: IP lo đánh địa chỉ & định tuyến; TCP lo truyền tải tin cậy, đủ và đúng thứ tự.',
  },
  {
    id: 'mc-43',
    type: 'multiple-choice',
    originalNumber: 43,
    topic: 'resource-sharing',
    question: 'Khi muốn chia sẻ một tệp tin cho người khác qua Internet, thao tác cơ bản nhất là:',
    options: [
      'Sao chép tệp vào thư mục ẩn của máy tính',
      'Gửi tệp qua email hoặc liên kết chia sẻ',
      'Nén tệp lại và xóa đi',
      'Đổi tên tệp sang định dạng khác',
    ],
    correctAnswer: 'B',
    explanation:
      'Để người khác ở xa nhận được tệp qua Internet, cách cơ bản và phổ biến nhất là đính kèm qua email hoặc tải lên dịch vụ lưu trữ đám mây (Google Drive, OneDrive...) rồi gửi liên kết chia sẻ.',
    optionExplanations: {
      A: 'Sai. Thao tác này chỉ lưu cục bộ trên máy, người khác qua Internet không truy cập được.',
      B: 'Đúng. Gửi qua email hoặc liên kết chia sẻ là thao tác cơ bản nhất để chia sẻ tệp qua Internet.',
      C: 'Sai. Xóa tệp đi thì không còn dữ liệu để chia sẻ.',
      D: 'Sai. Đổi tên tệp chỉ thay đổi trên máy cá nhân, không giúp gửi tệp qua mạng.',
    },
    knowledgeNote:
      'Chia sẻ tệp qua Internet: đính kèm Email (tệp nhỏ) hoặc dùng liên kết lưu trữ đám mây kèm phân quyền xem/sửa.',
  },
  {
    id: 'mc-44',
    type: 'multiple-choice',
    originalNumber: 44,
    topic: 'network-protocols',
    question:
      'Khi truy cập một trang web bằng tên miền, giao thức nào có chức năng chuyển đổi tên miền thành địa chỉ IP tương ứng?',
    options: ['HTTP.', 'TCP.', 'DNS.', 'FTP.'],
    correctAnswer: 'C',
    explanation:
      'DNS (Domain Name System) hoạt động như "danh bạ" của Internet, dịch tên miền dễ nhớ (ví dụ `fpt.edu.vn`) sang địa chỉ IP số của máy chủ.',
    optionExplanations: {
      A: 'Sai. HTTP là giao thức truyền tải siêu văn bản giữa trình duyệt và máy chủ web.',
      B: 'Sai. TCP là giao thức điều khiển truyền tải tin cậy.',
      C: 'Đúng. DNS chuyển đổi tên miền thành địa chỉ IP.',
      D: 'Sai. FTP (File Transfer Protocol) là giao thức truyền tải tệp tin.',
    },
    knowledgeNote:
      'DNS = Domain Name System (Hệ thống phân giải tên miền → địa chỉ IP).',
  },
  {
    id: 'mc-45',
    type: 'multiple-choice',
    originalNumber: 45,
    topic: 'network-protocols',
    question:
      'Một trường học muốn kết nối mạng LAN của phòng thực hành Tin học với mạng Internet. Thiết bị nào sau đây có chức năng định tuyến các gói tin giữa các mạng?',
    options: ['Switch.', 'Hub.', 'Access Point.', 'Router.'],
    correctAnswer: 'D',
    explanation:
      'Router (Bộ định tuyến) có nhiệm vụ tìm đường đi tối ưu và chuyển tiếp (định tuyến) các gói dữ liệu giữa các mạng khác nhau, như kết nối mạng LAN với Internet.',
    optionExplanations: {
      A: 'Sai. Switch dùng để kết nối các thiết bị trong cùng một mạng LAN có dây.',
      B: 'Sai. Hub chỉ khuếch đại và phát tín hiệu tới tất cả các cổng trong mạng LAN nội bộ.',
      C: 'Sai. Access Point (điểm truy cập không dây) giúp các thiết bị kết nối Wi-Fi vào mạng LAN.',
      D: 'Đúng. Router là thiết bị định tuyến gói tin giữa các mạng khác nhau.',
    },
    knowledgeNote:
      'Switch/Hub/Access Point kết nối thiết bị trong mạng LAN; Router kết nối và định tuyến giữa các mạng khác nhau (LAN ↔ Internet).',
  },
  {
    id: 'mc-46',
    type: 'multiple-choice',
    originalNumber: 46,
    topic: 'cyber-ethics',
    question:
      'Khi phát hiện một thông tin sai sự thật về bạn cùng lớp được đăng tải trên mạng xã hội, em nên làm gì?',
    options: [
      'Kiểm chứng thông tin, không chia sẻ và báo cáo nội dung vi phạm.',
      'Chia sẻ bài viết để mọi người cùng biết.',
      'Bình luận bằng những lời lẽ xúc phạm người đăng bài.',
      'Đăng tải thông tin cá nhân của người đăng bài để phản đối.',
    ],
    correctAnswer: 'A',
    explanation:
      'Ứng xử văn minh trên không gian mạng đòi hỏi phải kiểm chứng thông tin, không tiếp tay lan truyền tin giả và sử dụng tính năng báo cáo vi phạm (cũng như báo cho thầy cô/người có trách nhiệm).',
    optionExplanations: {
      A: 'Đúng. Đây là hành động có trách nhiệm, an toàn và văn minh trên không gian mạng.',
      B: 'Sai. Chia sẻ tin sai sự thật sẽ vô tình phát tán tin giả và làm tổn hại thêm đến bạn mình.',
      C: 'Sai. Dùng lời lẽ xúc phạm gây xung đột, bạo lực mạng và vi phạm quy tắc ứng xử.',
      D: 'Sai. Công khai thông tin cá nhân người khác (doxxing) là hành vi vi phạm quyền riêng tư và pháp luật.',
    },
    knowledgeNote:
      'Nguyên tắc ứng xử trên mạng: Tôn trọng, tuân thủ pháp luật, kiểm chứng thông tin trước khi chia sẻ, không xúc phạm hay tiết lộ đời tư người khác.',
  },
  {
    id: 'mc-47',
    type: 'multiple-choice',
    originalNumber: 47,
    topic: 'resource-sharing',
    question:
      'Giáo viên muốn chia sẻ một thư mục chứa tài liệu học tập trên mạng LAN để học sinh có thể xem và sao chép tài liệu nhưng không được chỉnh sửa hoặc xóa tài liệu gốc. Giáo viên cần thực hiện thao tác nào?',
    options: [
      'Cấp quyền Full Control cho tất cả học sinh.',
      'Cấp quyền Change cho tất cả học sinh.',
      'Cấp quyền Read cho học sinh.',
      'Tắt chức năng chia sẻ thư mục trên mạng.',
    ],
    correctAnswer: 'C',
    explanation:
      'Quyền Read (Chỉ đọc) cho phép người dùng mở xem và sao chép tệp trong thư mục chia sẻ nhưng không cho phép sửa đổi, thêm mới hay xóa dữ liệu gốc.',
    optionExplanations: {
      A: 'Sai. Full Control cho phép toàn quyền xem, sửa, xóa và thay đổi phân quyền.',
      B: 'Sai. Change cho phép học sinh chỉnh sửa và xóa được tệp gốc.',
      C: 'Đúng. Cấp quyền Read đảm bảo học sinh chỉ xem và sao chép, không làm thay đổi tài liệu gốc.',
      D: 'Sai. Nếu tắt chia sẻ thì học sinh sẽ không truy cập được tài liệu.',
    },
    knowledgeNote:
      '3 mức phân quyền chia sẻ thư mục Windows trên LAN: Read (chỉ xem/chép), Change (xem/sửa/xóa tệp), Full Control (toàn quyền).',
  },
];

export const TRUE_FALSE_QUESTIONS: TrueFalseQuestion[] = [
  {
    id: 'tf-1',
    type: 'true-false',
    originalNumber: 1,
    topic: 'html-structure',
    question:
      'Mỗi tệp HTML bao gồm nhiều phần tử HTML, các phần tử HTML có thể lồng nhau.',
    statements: [
      {
        key: 'a',
        text: 'Phần tử <meta> nằm trong phần tử <body> và được dùng để mô tả các thông tin bổ sung của trang web như cách mã hoá Unicode, từ khoá dùng để tìm kiếm trang, tên tác giả trang web.',
      },
      {
        key: 'b',
        text: 'Trong sơ đồ hình cây HTML, phần tử <html> là phần tử gốc (root).',
      },
      {
        key: 'c',
        text: 'Nhóm các thẻ định dạng văn bản thường dùng là các thẻ tiêu đề theo thứ tự tăng cấp dần là <h1>, <h2>, <h3>, <h4>, <h5>, <h6>.',
      },
      {
        key: 'd',
        text: 'Phần tử <title> nằm trong phần tử <head> và được dùng để mô tả tên của trang web.',
      },
    ],
    correctAnswer: {
      a: false,
      b: true,
      c: false,
      d: true,
    },
    explanation: {
      a: 'Sai vì phần tử <meta> phải nằm bên trong phần tử <head> (phần đầu tài liệu), không phải trong <body>.',
      b: 'Đúng vì toàn bộ tài liệu HTML bắt nguồn từ cặp thẻ <html>...</html>, đóng vai trò là nút gốc (root) của cây DOM.',
      c: 'Sai vì <h1> đến <h6> được sắp xếp theo thứ tự GIẢM cấp (giảm kích cỡ và mức độ ưu tiên từ lớn nhất <h1> xuống nhỏ nhất <h6>), không phải tăng cấp dần.',
      d: 'Đúng vì <title> luôn đặt trong <head> để hiển thị tên trang web trên tab trình duyệt.',
    },
    correctedStatements: {
      a: 'Phần tử <meta> nằm trong phần tử <head> và dùng để mô tả các thông tin bổ sung của trang web.',
      c: 'Các thẻ tiêu đề từ <h1> đến <h6> được sắp xếp theo thứ tự giảm cấp dần (<h1> lớn nhất, <h6> nhỏ nhất).',
    },
    knowledgeNote:
      'Cấu trúc cây HTML chuẩn: <html> (gốc) chứa <head> (gồm <meta>, <title>...) và <body> (nội dung trang web).',
  },
  {
    id: 'tf-2',
    type: 'true-false',
    originalNumber: 2,
    topic: 'lists-tables',
    question:
      'Sử dụng danh sách và bảng sẽ giúp văn bản được trình bày khoa học hơn.',
    statements: [
      {
        key: 'a',
        text: 'Có hai dạng danh sách trong HTML là danh sách có thứ tự và danh sách không có thứ tự.',
      },
      {
        key: 'b',
        text: 'Để chọn kí tự đầu dòng, ta thiết lập giá trị của đặc tính list-style-type trong thuộc tính style bằng một trong 4 giá trị disc, circle, square và none.',
      },
      {
        key: 'c',
        text: 'Để thêm tiêu đề cho bảng, ta sử dụng thẻ <caption>, ngay trước thẻ <table>.',
      },
      {
        key: 'd',
        text: 'Sử dụng thuộc tính con width và height của thuộc tính style để điều chỉnh kích thước của bảng.',
      },
    ],
    correctAnswer: {
      a: false,
      b: true,
      c: false,
      d: true,
    },
    explanation: {
      a: 'Sai theo đáp án đề cương (trong HTML đầy đủ có 3 dạng danh sách gồm: có thứ tự <ol>, không thứ tự <ul> và danh sách mô tả <dl>).',
      b: 'Đúng vì đặc tính CSS list-style-type trong style hỗ trợ 4 giá trị phổ biến cho <ul> là disc, circle, square và none.',
      c: 'Sai vì thẻ <caption> phải đặt ngay SAU thẻ mở <table> (bên trong cặp thẻ <table>...</table>), không đặt trước thẻ <table>.',
      d: 'Đúng vì có thể dùng style="width: ...; height: ...;" để điều chỉnh chiều rộng và chiều cao của bảng.',
    },
    correctedStatements: {
      a: 'Trong HTML có 3 dạng danh sách: có thứ tự (<ol>), không có thứ tự (<ul>) và danh sách mô tả (<dl>).',
      c: 'Để thêm tiêu đề cho bảng, ta sử dụng thẻ <caption> đặt ngay sau thẻ mở <table>.',
    },
    knowledgeNote:
      'Ghi nhớ vị trí <caption> nằm ngay sau thẻ mở <table>, và thuộc tính CSS dùng cho kích thước là width, height.',
  },
  {
    id: 'tf-3',
    type: 'true-false',
    originalNumber: 3,
    topic: 'links-media',
    question:
      'Siêu văn bản là loại văn bản mà nội dung của nó không chỉ chứa văn bản mà còn có thể chứa nhiều dạng dữ liệu khác như âm thanh, hình ảnh,… và đặc biệt là chứa các siêu liên kết tới siêu văn bản khác.',
    statements: [
      {
        key: 'a',
        text: 'Các tệp có phần mở rộng .txt đều là các siêu văn bản.',
      },
      {
        key: 'b',
        text: 'Trong HTML, người ta sử dụng thẻ <href> để tạo siêu liên kết.',
      },
      {
        key: 'c',
        text: 'Có hai loại đường dẫn chính là đường dẫn tuyệt đối và đường dẫn tương đối.',
      },
      {
        key: 'd',
        text: 'Đường dẫn tương đối không yêu cầu giao thức hay tên miền mà chỉ cần tên đường dẫn.',
      },
    ],
    correctAnswer: {
      a: false,
      b: false,
      c: true,
      d: true,
    },
    explanation: {
      a: 'Sai vì tệp .txt là tệp văn bản thuần túy, không chứa thẻ đánh dấu hay siêu liên kết; siêu văn bản là tệp .html hoặc .htm.',
      b: 'Sai vì thẻ tạo liên kết là <a>, còn href là thuộc tính bên trong thẻ <a> (không có thẻ <href>).',
      c: 'Đúng vì URL liên kết gồm 2 loại chính: đường dẫn tuyệt đối và đường dẫn tương đối.',
      d: 'Đúng vì đường dẫn tương đối chỉ cần chỉ đường đi từ tệp hiện tại đến tệp đích mà không cần ghi https:// hay tên miền.',
    },
    correctedStatements: {
      a: 'Các tệp có phần mở rộng .txt là văn bản thuần túy; tệp siêu văn bản có phần mở rộng .html hoặc .htm.',
      b: 'Trong HTML, người ta sử dụng thẻ <a> với thuộc tính href để tạo siêu liên kết.',
    },
    knowledgeNote:
      'Phân biệt rõ tên thẻ <a> và tên thuộc tính href; phân biệt đường dẫn tuyệt đối (đầy đủ URL) và tương đối.',
  },
  {
    id: 'tf-4',
    type: 'true-false',
    originalNumber: 4,
    topic: 'links-media',
    question:
      'Chèn hình ảnh và video không chỉ giúp trang web của bạn đẹp mắt hơn mà còn giúp người dùng dễ dàng hiểu nội dung hơn.',
    statements: [
      {
        key: 'a',
        text: 'Để chèn âm thanh và video vào trang web, ta chỉ sử dụng thẻ <video> và <audio>',
      },
      {
        key: 'b',
        text: 'Định dạng tệp video phổ biến nhất là mp4 và webm, trong đó mp4 được hỗ trợ bởi hầu hết các trình duyệt.',
      },
      {
        key: 'c',
        text: 'Các thuộc tính width và height chỉ áp dụng cho thẻ <video>.',
      },
      {
        key: 'd',
        text: 'Thuộc tính poster sử dụng được cho thẻ <video> và <audio>',
      },
    ],
    correctAnswer: {
      a: true,
      b: true,
      c: false,
      d: false,
    },
    explanation: {
      a: 'Đúng (theo chương trình Tin học 12 và đáp án đề cương): hai thẻ chuẩn trong HTML5 để chèn video và âm thanh là <video> và <audio>.',
      b: 'Đúng vì MP4 và WebM là hai định dạng video web phổ biến nhất, trong đó MP4 tương thích với hầu hết trình duyệt.',
      c: 'Sai vì width và height còn được áp dụng cho nhiều thẻ khác như <img>, <table>, <iframe>, <canvas>...',
      d: 'Sai vì thuộc tính poster (chọn ảnh bìa hiển thị trước khi phát) chỉ dùng cho thẻ <video>, không dùng cho thẻ <audio>.',
    },
    correctedStatements: {
      c: 'Các thuộc tính width và height áp dụng cho nhiều thẻ như <img>, <video>, <table>, <iframe>...',
      d: 'Thuộc tính poster chỉ sử dụng được cho thẻ <video>, không áp dụng cho thẻ <audio>.',
    },
    knowledgeNote:
      'Thẻ <video> hỗ trợ controls, width, height, poster; thẻ <audio> hỗ trợ controls, autoplay, loop nhưng không có poster.',
  },
  {
    id: 'tf-5',
    type: 'true-false',
    originalNumber: 5,
    topic: 'network-protocols',
    question:
      'Trong quá trình truyền dữ liệu trên Internet, các thiết bị cần tuân thủ những quy tắc chung để có thể trao đổi thông tin với nhau. Những quy tắc này được gọi là giao thức mạng.',
    statements: [
      {
        key: 'a',
        text: 'Giao thức mạng là tập hợp các quy tắc quy định cách thức trao đổi dữ liệu giữa các thiết bị trên mạng.',
      },
      {
        key: 'b',
        text: 'Giao thức IP có nhiệm vụ đảm bảo các gói tin luôn đến đích đầy đủ và đúng thứ tự.',
      },
      {
        key: 'c',
        text: 'Giao thức TCP hỗ trợ việc truyền dữ liệu một cách tin cậy giữa các thiết bị trên mạng.',
      },
      {
        key: 'd',
        text: 'Giao thức HTTP có chức năng chuyển đổi tên miền thành địa chỉ IP.',
      },
    ],
    correctAnswer: {
      a: true,
      b: false,
      c: true,
      d: false,
    },
    explanation: {
      a: 'Đúng với định nghĩa về giao thức mạng (Network Protocol).',
      b: 'Sai vì IP đảm nhiệm việc đánh địa chỉ và chuyển các gói tin qua mạng nhưng không đảm bảo các gói tin luôn đến đích đầy đủ và đúng thứ tự. TCP mới cung cấp cơ chế truyền dữ liệu tin cậy và đúng thứ tự.',
      c: 'Đúng vì TCP kiểm tra lỗi, xác nhận nhận gói và sắp xếp lại đúng thứ tự để truyền tin cậy.',
      d: 'Sai vì DNS mới có chức năng chuyển đổi tên miền thành địa chỉ IP; HTTP là giao thức truyền tải siêu văn bản (trang web).',
    },
    correctedStatements: {
      b: 'Giao thức IP đánh địa chỉ và định tuyến gói tin; giao thức TCP mới đảm bảo gói tin đến đích đầy đủ và đúng thứ tự.',
      d: 'Hệ thống DNS có chức năng chuyển đổi tên miền thành địa chỉ IP; HTTP dùng để truyền tải trang web.',
    },
    knowledgeNote:
      'Phân biệt bộ giao thức: IP (địa chỉ & định tuyến), TCP (truyền tin cậy, đủ, đúng thứ tự), DNS (tên miền ↔ IP), HTTP (truyền trang web).',
  },
  {
    id: 'tf-6',
    type: 'true-false',
    originalNumber: 6,
    topic: 'network-protocols',
    question:
      'Một trường THPT xây dựng phòng thực hành Tin học gồm 30 máy tính được kết nối với nhau bằng mạng LAN. Nhà trường muốn các máy tính có thể trao đổi dữ liệu, truy cập Internet và hỗ trợ kết nối không dây cho giáo viên.',
    statements: [
      {
        key: 'a',
        text: 'Switch có thể được sử dụng để kết nối các máy tính trong cùng một mạng LAN có dây.',
      },
      {
        key: 'b',
        text: 'Router có chức năng định tuyến các gói tin giữa các mạng khác nhau.',
      },
      {
        key: 'c',
        text: 'Hub có khả năng xác định chính xác cổng kết nối của thiết bị nhận để chỉ chuyển dữ liệu đến cổng đó.',
      },
      {
        key: 'd',
        text: 'Để cung cấp kết nối mạng không dây cho giáo viên, nhà trường có thể sử dụng thiết bị Access Point.',
      },
    ],
    correctAnswer: {
      a: true,
      b: true,
      c: false,
      d: true,
    },
    explanation: {
      a: 'Đúng vì Switch là bộ chuyển mạch chuyên dùng kết nối các thiết bị trong mạng LAN có dây.',
      b: 'Đúng vì Router định tuyến gói tin giữa mạng LAN của trường với mạng Internet.',
      c: 'Sai vì Hub phát dữ liệu ra tất cả các cổng (broadcast); chỉ có Switch mới xác định đúng cổng thiết bị nhận dựa vào địa chỉ MAC.',
      d: 'Đúng vì Access Point (AP) tạo điểm truy cập Wi-Fi để thiết bị không dây kết nối vào mạng LAN.',
    },
    correctedStatements: {
      c: 'Switch mới có khả năng xác định chính xác cổng của thiết bị nhận để chuyển dữ liệu; Hub gửi dữ liệu tới tất cả các cổng.',
    },
    knowledgeNote:
      'Switch: chuyển mạch thông minh theo cổng MAC trong LAN; Hub: phát tới mọi cổng; Router: định tuyến liên mạng; Access Point: phát Wi-Fi.',
  },
  {
    id: 'tf-7',
    type: 'true-false',
    originalNumber: 7,
    topic: 'cyber-ethics',
    question:
      'Trong nhóm học tập trên mạng xã hội của lớp, một học sinh đăng tải thông tin chưa được kiểm chứng về một bạn cùng lớp. Một số thành viên bình luận bằng lời lẽ thiếu lịch sự và chia sẻ bài viết sang các nhóm khác.',
    statements: [
      {
        key: 'a',
        text: 'Người dùng cần kiểm chứng thông tin trước khi chia sẻ trên không gian mạng.',
      },
      {
        key: 'b',
        text: 'Việc sử dụng tài khoản ẩn danh giúp người dùng không phải chịu trách nhiệm về những nội dung mình đăng tải.',
      },
      {
        key: 'c',
        text: 'Khi phát hiện nội dung xúc phạm người khác, học sinh nên báo cáo nội dung vi phạm và thông báo cho giáo viên hoặc người có trách nhiệm.',
      },
      {
        key: 'd',
        text: 'Học sinh có quyền công khai thông tin cá nhân của người đăng bài để phản đối hành vi sai trái mà không cần sự đồng ý của người đó.',
      },
    ],
    correctAnswer: {
      a: true,
      b: false,
      c: true,
      d: false,
    },
    explanation: {
      a: 'Đúng vì kiểm chứng nguồn tin giúp ngăn chặn tin giả và bảo vệ danh dự người khác.',
      b: 'Sai vì mọi cá nhân đều phải chịu trách nhiệm trước pháp luật và cộng đồng về nội dung mình đăng tải, kể cả khi dùng tài khoản ẩn danh.',
      c: 'Đúng vì báo cáo vi phạm và nhờ thầy cô, người lớn hỗ trợ là cách xử lí văn minh, đúng quy trình.',
      d: 'Sai vì việc tự ý công khai thông tin cá nhân của người khác khi chưa được đồng ý là hành vi xâm phạm quyền riêng tư và có thể vi phạm pháp luật.',
    },
    correctedStatements: {
      b: 'Dù sử dụng tài khoản ẩn danh, người dùng vẫn phải chịu trách nhiệm về mọi thông tin mình đăng tải trên mạng.',
      d: 'Không được tự ý công khai thông tin cá nhân của người khác khi chưa có sự đồng ý, kể cả để phản đối hành vi sai trái.',
    },
    knowledgeNote:
      'An toàn và đạo đức số: Không ẩn danh để vi phạm, kiểm chứng trước khi chia sẻ, báo cáo hành vi xấu và tôn trọng quyền riêng tư.',
  },
];

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...MULTIPLE_CHOICE_QUESTIONS,
  ...TRUE_FALSE_QUESTIONS,
];

export const TEACHER_REVIEW_NOTES: TeacherReviewNote[] = [
  {
    id: 'note-1',
    questionRef: 'Phần A – Câu 5 (Phương án B)',
    issueType: 'Lỗi chính tả trong văn bản gốc',
    detail:
      'Phương án B trong đề cương gốc ghi là "Pain" (thiếu chữ "t" của phần mềm vẽ "Paint"). Hệ thống giữ nguyên văn bản gốc theo yêu cầu.',
    teacherDecision: 'Đáp án giữ nguyên: D (Visual studio code).',
  },
  {
    id: 'note-2',
    questionRef: 'Phần A – Câu 12',
    issueType: 'Có dòng đáp án lộ sẵn trong file đề cương',
    detail:
      'File gốc có dòng "Đáp án: B" nằm ngay dưới phương án D. Hệ thống đã tách phần này khỏi nội dung câu hỏi để không làm lộ đáp án khi học sinh làm bài.',
    teacherDecision: 'Đáp án giữ nguyên: B (<strong>).',
  },
  {
    id: 'note-3',
    questionRef: 'Phần A – Câu 20 (Phương án B)',
    issueType: 'Lỗi đánh máy trong văn bản gốc',
    detail:
      'Phương án B ghi "danh sách khống có thứ tự" ("khống" thay vì "không"). Đồng thời câu hỏi có 2 ý dễ gây băn khoăn vì SGK Tin học 12 thường giới thiệu 2 loại danh sách chính (ol, ul), trong khi HTML còn có danh sách mô tả (dl).',
    teacherDecision: 'Đáp án đỏ trong đề cương giữ nguyên: C (list-style-type).',
  },
  {
    id: 'note-4',
    questionRef: 'Phần A – Câu 25',
    issueType: 'Kiến thức HTML cũ (Deprecated in HTML5)',
    detail:
      'Thuộc tính "bgcolor" là thuộc tính của HTML4 đã lỗi thời trong chuẩn HTML5 (HTML5 khuyến nghị dùng CSS "background-color"). Tuy nhiên, nhiều đề thi THPT vẫn nhắc đến thuộc tính này ở mức nhận biết.',
    teacherDecision: 'Đáp án đỏ trong đề cương giữ nguyên: C (bgcolor), có chú thích bổ sung CSS hiện đại trong phần giải thích.',
  },
  {
    id: 'note-5',
    questionRef: 'Phần B – Tiêu đề & Câu 4a',
    issueType: 'Tiêu đề gốc ghi "(1 CÂU)" & phạm vi kiến thức SGK',
    detail:
      'Tiêu đề phần B trong file gốc ghi "B. TRẮC NGHIỆM ĐÚNG – SAI (1 CÂU)" nhưng nội dung thực tế có đủ 7 câu (28 nhận định). Ở Câu 4a, ngoài <video>/<audio>, thực tế web còn có <iframe>/<embed>, nhưng xét theo SGK Tin học 12, phát biểu được đánh dấu màu đỏ là Đúng.',
    teacherDecision: 'Giữ nguyên toàn bộ 7 câu đúng/sai và đáp án màu đỏ theo tài liệu gốc.',
  },
];

export function getTopicInfo(topicId: string): TopicInfo {
  return (
    TOPICS.find((t) => t.id === topicId) ?? {
      id: 'html-structure',
      name: 'Kiến thức chung',
      shortName: 'Chung',
    }
  );
}
