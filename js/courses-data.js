// Dữ liệu mặc định cho Khóa học Online & Lịch học trực tuyến — Toán Thầy Mạnh

const DEFAULT_COURSES = [
  {
    id: 'course-vsat-2026',
    title: 'Luyện thi V-SAT Môn Toán (Mục tiêu 130–150 điểm)',
    category: 'V-SAT',
    teacher: 'Thầy Lê Văn Mạnh',
    level: 'Nâng cao • Luyện đề',
    description: 'Làm chủ 4 dạng câu hỏi đặc trưng của kỳ thi V-SAT: Đúng/Sai, Trắc nghiệm 4 lựa chọn, Ghép nối và Trả lời ngắn.',
    lessons: [
      {
        id: 'l-vsat-1',
        title: 'Bài 1: Chiến thuật xử lý câu hỏi Đúng/Sai Hàm số & Tiệm cận',
        duration: '38 phút',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        summary: 'Phân tích nhanh tiệm cận đứng, tiệm cận ngang của hàm phân thức $y = \\frac{ax+b}{cx+d}$ và cách kiểm tra nhanh 4 mệnh đề Đúng/Sai.',
        docId: 'd1',
        examId: 'exam-vsat-2025-ctu'
      },
      {
        id: 'l-vsat-2',
        title: 'Bài 2: Tích phân & Ứng dụng thực tế (Chuyển động, Thể tích)',
        duration: '45 phút',
        videoUrl: '',
        summary: 'Xử lý bài toán vận tốc $v(t)$, gia tốc $a(t)$ và quãng đường $s = \\int_{t_1}^{t_2} |v(t)|\\,dt$ trong đề thi V-SAT.',
        docId: '',
        examId: 'exam-vsat-2025-ctu'
      },
      {
        id: 'l-vsat-3',
        title: 'Bài 3: Xác suất có điều kiện & Công thức Bayes',
        duration: '42 phút',
        videoUrl: '',
        summary: 'Lập bảng thống kê $2\\times 2$, tính xác suất có điều kiện $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ và bài toán xét nghiệm y khoa.',
        docId: 'd3',
        examId: ''
      }
    ]
  },
  {
    id: 'course-thpt-12',
    title: 'Tổng ôn Toán 12 — Chinh phục 9+ THPT Quốc Gia',
    category: 'THPT',
    teacher: 'Thầy Lê Văn Mạnh',
    level: 'Toàn diện • 8+ đến 9+',
    description: 'Hệ thống toàn bộ kiến thức trọng tâm lớp 12: Khảo sát hàm số, Nguyên hàm - Tích phân, Oxyz và Xác suất thống kê.',
    lessons: [
      {
        id: 'l-thpt-1',
        title: 'Bài 1: Đơn điệu & Cực trị hàm hợp chứa tham số m',
        duration: '50 phút',
        videoUrl: '',
        summary: 'Phương pháp ghép trục và xét dấu đạo hàm $g\'(x) = u\'(x)\\cdot f\'(u(x))$ để tìm số điểm cực trị.',
        docId: 'd4',
        examId: ''
      },
      {
        id: 'l-thpt-2',
        title: 'Bài 2: Phương trình mặt phẳng, đường thẳng & mặt cầu Oxyz',
        duration: '48 phút',
        videoUrl: '',
        summary: 'Tổng hợp các dạng toán khoảng cách từ điểm đến mặt phẳng $d(A,(P)) = \\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$ và góc trong không gian.',
        docId: '',
        examId: ''
      }
    ]
  },
  {
    id: 'course-vact-2026',
    title: 'Tư duy Toán học V-ACT (ĐHQG-HCM)',
    category: 'V-ACT',
    teacher: 'Thầy Lê Văn Mạnh',
    level: 'Luyện tư duy nhanh',
    description: 'Rèn tốc độ giải nhanh 30 câu Toán học V-ACT: Đọc hiểu dữ liệu bảng biểu, bài toán thực tế tài chính & tối ưu.',
    lessons: [
      {
        id: 'l-vact-1',
        title: 'Bài 1: Bài toán Lãi suất ngân hàng & Quy hoạch tuyến tính',
        duration: '35 phút',
        videoUrl: '',
        summary: 'Công thức gửi góp hàng tháng và cách xác định miền nghiệm hệ bất phương trình bậc nhất hai ẩn.',
        docId: 'd2',
        examId: 'exam-vact-2026-math'
      }
    ]
  },
  {
    id: 'course-toan-11',
    title: 'Nền tảng Toán 11 — Lượng giác, Dãy số & Quan hệ vuông góc',
    category: 'Toán 11',
    teacher: 'Thầy Lê Văn Mạnh',
    level: 'Cơ bản đến Khá',
    description: 'Xây dựng gốc vững chắc cho lớp 11 với phương trình lượng giác, cấp số cộng/nhân, giới hạn và hình học không gian.',
    lessons: [
      {
        id: 'l-11-1',
        title: 'Bài 1: Phương trình lượng giác cơ bản & biến đổi nâng cao',
        duration: '40 phút',
        videoUrl: '',
        summary: 'Giải thành thạo $\\sin x = m$, $\\cos x = m$ và biểu diễn nghiệm trên đường tròn lượng giác.',
        docId: '',
        examId: ''
      }
    ]
  },
  {
    id: 'course-toan-10',
    title: 'Toán 10 Chương trình mới — Hàm số bậc hai & Vectơ',
    category: 'Toán 10',
    teacher: 'Thầy Lê Văn Mạnh',
    level: 'Nền tảng lớp 10',
    description: 'Làm quen tư duy Toán THPT: Mệnh đề tập hợp, Bất phương trình bậc nhất 2 ẩn, Hàm số bậc hai và Hệ thức lượng.',
    lessons: [
      {
        id: 'l-10-1',
        title: 'Bài 1: Hàm số bậc hai $y = ax^2 + bx + c$ và ứng dụng thực tế',
        duration: '36 phút',
        videoUrl: '',
        summary: 'Tìm đỉnh Parabol $I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)$, trục đối xứng và bài toán tối ưu cổng parabol.',
        docId: '',
        examId: ''
      }
    ]
  }
];

const DEFAULT_SCHEDULE = [
  {
    id: 'sch-1',
    title: 'Live: Giải đề minh họa V-SAT 2025 (Phần III & IV)',
    category: 'V-SAT',
    dayOfWeek: 'Thứ 3 & Thứ 5',
    time: '19:30 – 21:00',
    platform: 'Zoom',
    meetLink: 'https://zoom.us',
    note: 'Học sinh làm trước đề số 1 trên Phòng thi trực tuyến trước giờ học.'
  },
  {
    id: 'sch-2',
    title: 'Live: Tổng ôn Cực trị & Tích phân hàm ẩn',
    category: 'THPT',
    dayOfWeek: 'Thứ 4 & Thứ 7',
    time: '19:30 – 21:15',
    platform: 'Google Meet',
    meetLink: 'https://meet.google.com',
    note: 'Xem trước tài liệu chuyên đề trong Kho tài liệu trước buổi live.'
  },
  {
    id: 'sch-3',
    title: 'Live: Luyện tư duy nhanh Toán V-ACT',
    category: 'V-ACT',
    dayOfWeek: 'Chủ Nhật',
    time: '08:30 – 10:30',
    platform: 'Zoom',
    meetLink: 'https://zoom.us',
    note: 'Chữa chi tiết 30 câu Toán V-ACT và mẹo bấm máy Casio.'
  },
  {
    id: 'sch-4',
    title: 'Live: Bồi dưỡng nền tảng Toán 11 & Toán 10',
    category: 'Toán 11',
    dayOfWeek: 'Thứ 2 & Thứ 6',
    time: '18:00 – 19:30',
    platform: 'Google Meet',
    meetLink: 'https://meet.google.com',
    note: 'Ôn tập kiểm tra giữa kỳ và cuối kỳ.'
  }
];
