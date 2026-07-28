import React, { useState } from 'react';
import { 
  BookMarked, Search, MessageSquare, Palette, 
  ShieldCheck, Wrench, Bot, ArrowRight, Sparkles, X, CheckCircle2 
} from 'lucide-react';
import { competencyLibraryData } from '../data/competencyData';
import { CompetencyDomain } from '../types';

interface LibraryViewProps {
  onSwitchView: (view: string) => void;
  showToast: (msg: string) => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({ onSwitchView, showToast }) => {
  const [selectedDomain, setSelectedDomain] = useState<CompetencyDomain | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-5 h-5" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      case 'Wrench': return <Wrench className="w-5 h-5" />;
      case 'Bot': default: return <Bot className="w-5 h-5" />;
    }
  };

  const handleApplyToStudio = (domain: CompetencyDomain) => {
    setSelectedDomain(null);
    onSwitchView('studio');
    showToast(`Đã chọn miền "${domain.title}" cho AI Studio Workstation!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <BookMarked className="w-6 h-6 text-emerald-600" />
          Thư Viện Năng Lực Số & AI Dành Cho Giáo Viên
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Tra cứu 6 miền năng lực số theo Thông tư 02/2025/TT-BGDĐT và 4 mạch năng lực AI theo Quyết định 3439/QĐ-BGDĐT. Nhấp vào bất kỳ thẻ nào bên dưới để xem hướng dẫn chi tiết.
        </p>
      </div>

      {/* Competencies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {competencyLibraryData.map((comp) => (
          <div 
            key={comp.id}
            onClick={() => setSelectedDomain(comp)}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-indigo-400 transition cursor-pointer flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition">
                  {getIcon(comp.icon)}
                </div>
                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full group-hover:bg-indigo-100 transition flex items-center gap-1">
                  Xem chi tiết <ArrowRight className="w-3 h-3" />
                </span>
              </div>

              <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider block">
                {comp.code}
              </span>

              <h3 className="font-extrabold text-slate-800 text-base group-hover:text-indigo-600 transition">
                {comp.title}
              </h3>

              <p className="text-slate-600 text-xs leading-relaxed">
                {comp.description}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 block uppercase">Công cụ AI & Số đề xuất:</span>
              <div className="flex flex-wrap gap-1.5">
                {comp.tools.map((tool, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedDomain && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 max-h-[85vh] flex flex-col">
            <div className="flex items-start justify-between border-b pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xl">
                  {getIcon(selectedDomain.icon)}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">
                    {selectedDomain.code}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">{selectedDomain.title}</h2>
                </div>
              </div>

              <button onClick={() => setSelectedDomain(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-4 text-xs text-slate-700 pr-1 flex-grow">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <h4 className="font-bold text-[10px] uppercase text-slate-500 mb-1">Mô Tả Khung Chuẩn Bộ GD&ĐT</h4>
                <p className="leading-relaxed">{selectedDomain.fullDescription}</p>
              </div>

              <div>
                <h4 className="font-bold text-[10px] uppercase text-slate-500 mb-2">
                  Các Năng Lực Thành Phần & Mã Chỉ Báo
                </h4>
                <div className="space-y-2">
                  {selectedDomain.components.map((c, idx) => (
                    <div key={idx} className="p-2.5 bg-white border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-800">{c.code}. {c.title}</span>
                      <span className="bg-indigo-50 text-indigo-700 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                        {c.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl space-y-1">
                <h4 className="font-bold text-[10px] uppercase text-amber-900 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Gợi Ý Vị Trí Tích Hợp Vào KHBD (Công văn 5512)
                </h4>
                <p className="text-amber-800 leading-relaxed">{selectedDomain.lessonGuide}</p>
              </div>

              <div>
                <h4 className="font-bold text-[10px] uppercase text-slate-500 mb-1.5">Công Cụ AI & Nền Tảng Số Đề Xuất</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDomain.tools.map((t, idx) => (
                    <span key={idx} className="bg-indigo-50 text-indigo-700 font-semibold text-xs px-3 py-1 rounded-lg border border-indigo-100 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t pt-3 flex justify-between items-center">
              <span className="text-[11px] text-slate-500 font-medium">Khung Thông tư 02/2025 & QĐ 3439</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setSelectedDomain(null)} 
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
                >
                  Đóng
                </button>
                <button 
                  onClick={() => handleApplyToStudio(selectedDomain)} 
                  className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Áp Dụng Vào AI Studio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
