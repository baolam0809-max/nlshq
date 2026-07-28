export interface SampleLesson {
  id: string;
  title: string;
  subject: string;
  grade: string;
  framework: string;
  template: string;
  originalHtml: string;
}

export const sampleLessons: SampleLesson[] = [
  {
    id: "sample-math-10",
    title: "Sự biến thiên và Đồ thị Hàm số Bậc hai (Toán 10 - Chuẩn CV 5512)",
    subject: "Toán học",
    grade: "Lớp 10",
    framework: "Tích hợp Đa Khung",
    template: "CV 5512/BGDĐT-GDTrH",
    originalHtml: `
      <div class="space-y-4 font-sans text-slate-800">
        <h2 class="text-lg font-bold text-indigo-900 border-b pb-2">BÀI 3: HÀM SỐ BẬC HAI VÀ ĐỒ THỊ (TOÁN 10)</h2>
        
        <div>
          <h3 class="font-bold text-slate-800 text-sm uppercase mb-1">I. MỤC TIÊU BÀI HỌC (CV 5512/BGDĐT-GDTrH)</h3>
          <p class="text-xs text-slate-700"><b>1. Kiến thức:</b> Học sinh hiểu được khái niệm hàm số bậc hai y = ax² + bx + c (a ≠ 0), xác định được tọa độ đỉnh, trục đối xứng và sự biến thiên của đồ thị.</p>
          <p class="text-xs text-slate-700 mt-1"><b>2. Năng lực:</b> Lập được bảng biến thiên và vẽ được đồ thị hàm số bậc hai trong trường hợp cụ thể.</p>
          <p class="text-xs text-slate-700 mt-1"><b>3. Phẩm chất:</b> Trung thực, chăm chỉ, có tinh thần hợp tác nhóm.</p>
        </div>

        <div>
          <h3 class="font-bold text-slate-800 text-sm uppercase mb-1">II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU</h3>
          <p class="text-xs text-slate-700">1. Giáo viên: Sách giáo khoa, bảng phụ, thước kẻ, phấn màu.</p>
          <p class="text-xs text-slate-700 mt-1">2. Học sinh: Sách giáo khoa, vở ghi, giấy nháp, thước kẻ.</p>
        </div>

        <div>
          <h3 class="font-bold text-slate-800 text-sm uppercase mb-1">III. TIẾN TRÌNH DẠY HỌC (4 HOẠT ĐỘNG CHUẨN CV 5512)</h3>
          
          <div class="space-y-3 text-xs border p-3 rounded-lg bg-slate-50">
            <div>
              <p class="font-bold text-slate-900">Hoạt động 1: Mở đầu (Khởi động)</p>
              <p class="mt-1 text-slate-600"><b>a) Mục tiêu:</b> Tạo tâm thế học tập, kích thích sự tò mò của học sinh về đồ thị Parabol.</p>
              <p class="mt-1 text-slate-600"><b>b) Tổ chức thực hiện:</b> Giáo viên đưa bài toán thực tế về đường đi của quả bóng đá hoặc quỹ đạo tia nước vòi phun nước. Yêu cầu học sinh quan sát và nhận xét hình dạng đường cong.</p>
            </div>

            <div class="border-t pt-2">
              <p class="font-bold text-slate-900">Hoạt động 2: Hình thành kiến thức mới</p>
              <p class="mt-1 text-slate-600"><b>a) Tìm hiểu đỉnh và trục đối xứng:</b> Giáo viên trình bày công thức xác định tọa độ đỉnh I(-b/2a; -Δ/4a) và đường thẳng x = -b/2a làm trục đối xứng.</p>
              <p class="mt-1 text-slate-600"><b>b) Khảo sát sự biến thiên:</b> Hướng dẫn học sinh lập bảng biến thiên trong 2 trường hợp a > 0 và a < 0.</p>
            </div>

            <div class="border-t pt-2">
              <p class="font-bold text-slate-900">Hoạt động 3: Luyện tập</p>
              <p class="mt-1 text-slate-600"><b>b) Tổ chức thực hiện:</b> Giáo viên cho bài tập vẽ đồ thị hàm số y = x² - 4x + 3. Học sinh thực hành làm ra giấy, giáo viên gọi 2 học sinh lên bảng vẽ và nhận xét bài làm.</p>
            </div>

            <div class="border-t pt-2">
              <p class="font-bold text-slate-900">Hoạt động 4: Vận dụng</p>
              <p class="mt-1 text-slate-600"><b>b) Tổ chức thực hiện:</b> Bài toán tính chiều cao chiếc cổng hình Parabol tại công viên với chiều rộng 8m và đỉnh cao 6m.</p>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    id: "sample-literature-10",
    title: "Văn bản Bình Ngô Đại Cáo - Nguyễn Trãi (Ngữ văn 10)",
    subject: "Ngữ văn",
    grade: "Lớp 10",
    framework: "TT 02/2025/TT-BGDĐT",
    template: "CV 5512/BGDĐT-GDTrH",
    originalHtml: `
      <div class="space-y-4 font-sans text-slate-800">
        <h2 class="text-lg font-bold text-indigo-900 border-b pb-2">BÀI: BÌNH NGÔ ĐẠI CÁO - NGUYỄN TRÃI (NGỮ VĂN 10)</h2>
        
        <div>
          <h3 class="font-bold text-slate-800 text-sm uppercase mb-1">I. MỤC TIÊU BÀI HỌC</h3>
          <p class="text-xs text-slate-700"><b>1. Kiến thức:</b> Hiểu được hoàn cảnh ra đời, tác giả Nguyễn Trãi, tư tưởng nhân nghĩa và tinh thần đại chiến thắng quân Minh.</p>
          <p class="text-xs text-slate-700 mt-1"><b>2. Năng lực:</b> Phân tích được lập luận chính luận sắc bén, hình ảnh thơ tráng lệ.</p>
          <p class="text-xs text-slate-700 mt-1"><b>3. Phẩm chất:</b> Lòng yêu nước, tự hào dân tộc.</p>
        </div>

        <div>
          <h3 class="font-bold text-slate-800 text-sm uppercase mb-1">II. TIẾN TRÌNH DẠY HỌC (CV 5512)</h3>
          <div class="space-y-3 text-xs border p-3 rounded-lg bg-slate-50">
            <div>
              <p class="font-bold text-slate-900">Hoạt động 1: Khởi động</p>
              <p class="mt-1 text-slate-600">Cho học sinh nghe bản nhạc anh hùng ca hào hùng hoặc xem tư liệu lịch sử thời Lam Sơn.</p>
            </div>

            <div class="border-t pt-2">
              <p class="font-bold text-slate-900">Hoạt động 2: Hình thành kiến thức - Đọc & Tìm hiểu tác giả Nguyễn Trãi</p>
              <p class="mt-1 text-slate-600"><b>Tổ chức thực hiện:</b> Học sinh thảo luận nhóm tìm hiểu về cuộc đời tác giả Nguyễn Trãi và bối cảnh lịch sử cuộc khởi nghĩa Lam Sơn.</p>
            </div>

            <div class="border-t pt-2">
              <p class="font-bold text-slate-900">Hoạt động 3: Luyện tập</p>
              <p class="mt-1 text-slate-600">Học sinh hệ thống hóa sơ đồ tư tư tưởng nhân nghĩa trong bài cáo.</p>
            </div>

            <div class="border-t pt-2">
              <p class="font-bold text-slate-900">Hoạt động 4: Vận dụng</p>
              <p class="mt-1 text-slate-600">Viết đoạn văn ngắn cảm nhận về lòng tự hào dân tộc qua bài cáo.</p>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    id: "sample-english-10",
    title: "Unit 1: Family Life - Reading & Speaking (Tiếng Anh 10)",
    subject: "Tiếng Anh",
    grade: "Lớp 10",
    framework: "QĐ 3439/QĐ-BGDĐT",
    template: "CV 5512/BGDĐT-GDTrH",
    originalHtml: `
      <div class="space-y-4 font-sans text-slate-800">
        <h2 class="text-lg font-bold text-indigo-900 border-b pb-2">LESSON PLAN: UNIT 1 - FAMILY LIFE (ENGLISH 10)</h2>
        <div>
          <h3 class="font-bold text-slate-800 text-sm uppercase mb-1">I. OBJECTIVES</h3>
          <p class="text-xs text-slate-700"><b>1. Knowledge:</b> Students learn vocabulary about household chores and family responsibilities.</p>
          <p class="text-xs text-slate-700 mt-1"><b>2. Competencies:</b> Read for specific information and discuss family roles in English.</p>
        </div>
        <div>
          <h3 class="font-bold text-slate-800 text-sm uppercase mb-1">II. PROCEDURE</h3>
          <div class="space-y-3 text-xs border p-3 rounded-lg bg-slate-50">
            <div>
              <p class="font-bold text-slate-900">Activity 1: Warm-up</p>
              <p class="mt-1 text-slate-600">Play a quick game matching household chore pictures with English phrases.</p>
            </div>
            <div class="border-t pt-2">
              <p class="font-bold text-slate-900">Activity 2: Knowledge Formation - Reading</p>
              <p class="mt-1 text-slate-600">Students read the text about sharing chores in a family and answer comprehension questions.</p>
            </div>
            <div class="border-t pt-2">
              <p class="font-bold text-slate-900">Activity 3: Practice - Speaking</p>
              <p class="mt-1 text-slate-600">Work in pairs to interview each other about their daily chores at home.</p>
            </div>
          </div>
        </div>
      </div>
    `
  }
];
