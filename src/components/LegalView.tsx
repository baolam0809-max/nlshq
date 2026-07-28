import React from 'react';
import { Scale, FileText, Bot, FileCheck, ArrowRight, ListChecks } from 'lucide-react';
import { legalDocsData, legalReferenceTags } from '../data/legalDocsData';

export const LegalView: React.FC = () => {
  const getDocIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileContract': return <FileText className="w-6 h-6 text-indigo-600" />;
      case 'Bot': return <Bot className="w-6 h-6 text-amber-600" />;
      case 'PenRuler': default: return <FileCheck className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-3 py-1 bg-rose-100 text-rose-800 font-extrabold text-[10px] rounded-full uppercase tracking-wider">
            Cơ Sở Pháp Lý Cốt Lõi
          </span>
          <span className="text-xs text-slate-500">Bộ Giáo Dục Và Đào Tạo Ban Hành</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <Scale className="w-6 h-6 text-rose-500" />
          Văn Bản Quy Phạm Pháp Luật & Khung Chuẩn Tích Hợp NLS
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Căn cứ pháp lý bắt buộc và hướng dẫn kỹ thuật khi đưa Năng lực số & AI vào Kế hoạch bài dạy (KHBD)
        </p>
      </div>

      {/* Documents Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {legalDocsData.map(doc => (
          <div key={doc.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
                {getDocIcon(doc.icon)}
              </div>
              <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider block">
                {doc.code}
              </span>
              <h3 className="font-extrabold text-slate-800 text-base leading-snug">
                {doc.title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                {doc.description}
              </p>
            </div>

            <div className="border-t pt-3 flex items-center justify-between">
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${doc.badgeColor}`}>
                {doc.badge}
              </span>
              <span className="text-xs text-indigo-600 font-bold flex items-center gap-1">
                Chi tiết <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Tag Cross-Reference Mapping Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
          <ListChecks className="w-5 h-5 text-indigo-600" />
          Bảng Mã Chỉ Báo Tích Hợp Năng Lực Số & AI Trực Tiếp Vào Kế Hoạch Bài Dạy
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600 border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                <th className="p-3 border-r border-slate-200">Miền / Mạch Năng Lực</th>
                <th className="p-3 border-r border-slate-200">Căn Cứ Pháp Lý</th>
                <th className="p-3 border-r border-slate-200">Mã Chỉ Báo / Tag Tích Hợp</th>
                <th className="p-3">Gợi Ý Vị Trí Chèn Trong KHBD (CV 5512)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {legalReferenceTags.map((tag, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition">
                  <td className="p-3 font-bold text-slate-800 border-r border-slate-200">
                    {tag.domain}
                  </td>
                  <td className="p-3 border-r border-slate-200">
                    <span className={`px-2 py-0.5 rounded font-semibold text-[10px] ${tag.legalBasisBadgeColor}`}>
                      {tag.legalBasis}
                    </span>
                  </td>
                  <td className="p-3 border-r border-slate-200 font-mono text-indigo-700 font-bold">
                    {tag.tagCode}
                  </td>
                  <td className="p-3 text-slate-700">
                    {tag.suggestedPlacement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
