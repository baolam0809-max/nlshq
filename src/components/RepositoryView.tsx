import React, { useState } from 'react';
import { Search, Plus, Eye, Trash2, Download, FileText, CheckCircle2, Filter, X } from 'lucide-react';
import { LessonPlan } from '../types';

interface RepositoryViewProps {
  lessonPlans: LessonPlan[];
  onSelectLesson: (plan: LessonPlan) => void;
  onDeleteLesson: (id: string) => void;
  onSwitchView: (view: string) => void;
  showToast: (msg: string) => void;
}

export const RepositoryView: React.FC<RepositoryViewProps> = ({
  lessonPlans,
  onSelectLesson,
  onDeleteLesson,
  onSwitchView,
  showToast
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('Tất cả môn');
  const [previewPlan, setPreviewPlan] = useState<LessonPlan | null>(null);

  const filteredPlans = lessonPlans.filter(plan => {
    const matchesSearch = plan.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          plan.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'Tất cả môn' || plan.subject.includes(selectedSubject);
    return matchesSearch && matchesSubject;
  });

  const handleExportSingleWord = (plan: LessonPlan) => {
    const titleStr = plan.title || 'GiaoAn_NLS';
    const wordHeader = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Kế Hoạch Bài Dạy Tích Hợp NLS</title>
      <style>
        body { font-family: 'Times New Roman', serif; font-size: 13pt; line-height: 1.5; }
        .header-title { text-align: center; font-size: 15pt; font-weight: bold; margin-bottom: 5px; text-transform: uppercase; }
        .sub-header { text-align: center; font-size: 13pt; font-style: italic; margin-bottom: 15px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid black; padding: 6px; }
      </style>
      </head><body>
        <div class="header-title">KẾ HOẠCH BÀI DẠY TÍCH HỢP NĂNG LỰC SỐ & AI</div>
        <div class="sub-header">Môn: ${plan.subject} | Bài: ${titleStr}</div>
    `;

    const fullSource = wordHeader + plan.integratedContent + '</body></html>';
    const blob = new Blob(['\ufeff' + fullSource], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GiaoAn_NLS_${plan.subject}_${plan.id}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast("Đã xuất file Word về máy tính!");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <FileText className="w-6 h-6 text-indigo-600" />
            Kho Giáo Án Của Tôi
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Danh sách các kế hoạch bài dạy đã tích hợp Năng lực số & AI theo Thông tư 02/2025/TT-BGDĐT
          </p>
        </div>

        <button 
          onClick={() => onSwitchView('studio')} 
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg shadow-sm transition flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Tạo Mới Giáo Án
        </button>
      </div>

      {/* Repository Table Container */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs space-y-4">
        {/* Filters */}
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row justify-between gap-3">
          <div className="relative flex-grow max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input 
              type="text" 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)} 
              placeholder="Tìm kiếm giáo án theo tên bài, môn học..." 
              className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select 
              value={selectedSubject} 
              onChange={e => setSelectedSubject(e.target.value)} 
              className="text-xs border border-slate-300 bg-white rounded-lg px-3 py-2 outline-none"
            >
              <option value="Tất cả môn">Tất cả môn học</option>
              <option value="Toán học">Toán học</option>
              <option value="Ngữ văn">Ngữ văn</option>
              <option value="Tiếng Anh">Tiếng Anh</option>
              <option value="Vật lý">Vật lý</option>
              <option value="Tin học">Tin học</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
              <tr>
                <th class="p-4">Tên Bài Dạy / Giáo Án</th>
                <th class="p-4">Môn / Cấp</th>
                <th class="p-4">Khung NLS</th>
                <th class="p-4">Trạng Thái</th>
                <th class="p-4">Ngày Tạo</th>
                <th class="p-4 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredPlans.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500 italic">
                    Chưa có giáo án nào trong kho. Hãy vào AI Studio Workstation để tạo bài mới.
                  </td>
                </tr>
              ) : (
                filteredPlans.map(plan => (
                  <tr key={plan.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-bold text-slate-800 max-w-[280px] truncate" title={plan.title}>
                      {plan.title}
                    </td>
                    <td className="p-4 text-slate-600 font-medium">
                      {plan.subject} - {plan.grade}
                    </td>
                    <td className="p-4">
                      <span className="text-[10px] bg-slate-100 border border-slate-200 text-slate-700 px-2 py-1 rounded font-mono font-semibold">
                        {plan.framework}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        {plan.status}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-[11px] text-slate-500">
                      {plan.dateString}
                    </td>
                    <td className="p-4 text-right space-x-2 whitespace-nowrap">
                      <button 
                        onClick={() => setPreviewPlan(plan)} 
                        className="text-indigo-600 hover:text-indigo-800 font-bold text-xs transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" /> Xem
                      </button>
                      <button 
                        onClick={() => handleExportSingleWord(plan)} 
                        className="text-emerald-600 hover:text-emerald-800 font-bold text-xs transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> Word
                      </button>
                      <button 
                        onClick={() => onDeleteLesson(plan.id)} 
                        className="text-rose-500 hover:text-rose-700 font-bold text-xs transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Xóa
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Preview Modal */}
      {previewPlan && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-start border-b pb-3">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">Xem Lại Kế Hoạch Bài Dạy</span>
                <h2 className="text-lg font-bold text-slate-900">{previewPlan.title}</h2>
              </div>
              <button onClick={() => setPreviewPlan(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div 
              className="overflow-y-auto space-y-3 text-xs text-slate-800 leading-relaxed p-4 bg-slate-50 border rounded-xl flex-grow"
              dangerouslySetInnerHTML={{ __html: previewPlan.integratedContent }}
            />

            <div className="flex justify-between items-center border-t pt-3">
              <span className="text-xs text-slate-500">{previewPlan.dateString}</span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setPreviewPlan(null)} 
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
                >
                  Đóng
                </button>
                <button 
                  onClick={() => handleExportSingleWord(previewPlan)} 
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" /> Tải File Word
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
