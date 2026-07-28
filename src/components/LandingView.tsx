import React from 'react';
import { Sparkles, UploadCloud, BookOpen, FileCheck, Layers, Cpu, FileText, CheckCircle2 } from 'lucide-react';

interface LandingViewProps {
  onSwitchView: (view: string) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onSwitchView }) => {
  return (
    <section className="space-y-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8 rounded-3xl shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <Sparkles className="w-4 h-4 text-amber-400" /> 
            Chuẩn Khung Năng Lực Số Bộ GD&ĐT (TT 02/2025/TT-BGDĐT & QĐ 3439/QĐ-BGDĐT)
          </span>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            Tích Hợp <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-300 to-amber-300">Năng Lực Số & AI</span> Vào Kế Hoạch Bài Dạy Chỉ Trong 30 Giây
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Tải lên file Giáo án gốc (.docx), hệ thống AI tự động bóc tách cấu trúc CV 5512, đối chiếu Khung NLS, chèn công cụ tương tác số và xuất file Word hoàn chỉnh sẵn sàng giảng dạy.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <button 
              onClick={() => onSwitchView('studio')} 
              className="px-8 py-4 text-base font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg hover:shadow-amber-400/20 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <UploadCloud className="w-5 h-5 text-indigo-700" />
              Trải Nghiệm AI Studio Ngay
            </button>
            <button 
              onClick={() => onSwitchView('library')} 
              className="px-8 py-4 text-base font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-5 h-5 text-slate-400" />
              Xem Khung Năng Lực Số
            </button>
          </div>
        </div>
      </div>

      {/* 4-Step Interactive Workflow */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Quy Trình Tích Hợp NLS Tự Động
          </h2>
          <p className="text-slate-600 mt-2 text-sm">
            Chuẩn hóa 100% theo Công văn 5512/BGDĐT-GDTrH và Thông tư 02/2025/TT-BGDĐT
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-extrabold text-lg">
              1
            </div>
            <h3 className="font-bold text-slate-800 text-base">Tải File Giáo Án Gốc</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Hỗ trợ định dạng .docx hoặc .txt. Hệ thống tự động đọc và phân tích cấu trúc Mục tiêu & Các hoạt động dạy học.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-extrabold text-lg">
              2
            </div>
            <h3 className="font-bold text-slate-800 text-base">Cấu Hình Khung NLS</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Chọn môn học, khối lớp và khung năng lực áp dụng (Thông tư 02/2025, QĐ 3439 Giáo dục AI hoặc Đa khung).
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-extrabold text-lg">
              3
            </div>
            <h3 className="font-bold text-slate-800 text-base">AI Bóc Tách & Tích Hợp</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Gợi ý thiết bị số, phần mềm tương tác (Canva, Quizizz, GeoGebra, Padlet) & mã thẻ NLS cụ thể từng hoạt động.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-extrabold text-lg">
              4
            </div>
            <h3 className="font-bold text-slate-800 text-base">Duyệt & Tải File Word</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Xem bản so sánh 2 cột trực quan, chỉnh sửa trực tiếp và xuất file Word hoàn chỉnh về máy tính.
            </p>
          </div>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="bg-slate-100/70 border border-slate-200 rounded-3xl p-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">Trí Tuệ Nhân Tạo Thông Minh</h4>
              <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                Tự động nhận diện nội dung môn học, bóc tách nhân vật/tác giả/khái niệm toán học để chèn ví dụ thực hành NLS chính xác.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">Đa Khung Năng Lực Chuẩn</h4>
              <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                Tích hợp đồng thời 6 miền NLS (TT 02/2025) và 4 mạch năng lực AI (QĐ 3439/2025) với mã thẻ [NLS ...] & [AI-...].
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">Xuất File Word Sẵn Giảng Dạy</h4>
              <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                File Word (.doc) giữ nguyên định dạng, bảng biểu, phông chữ Times New Roman chuẩn Công văn 5512.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
