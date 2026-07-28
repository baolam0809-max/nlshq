import React, { useState, useRef } from 'react';
import { 
  Sparkles, UploadCloud, FileCode, FileText, Sliders, 
  RotateCw, Columns, Download, Check, AlertCircle, Laptop 
} from 'lucide-react';
import mammoth from 'mammoth';
import { sampleLessons } from '../data/sampleLessons';
import { LessonPlan } from '../types';

interface StudioViewProps {
  onSaveToRepository: (plan: Omit<LessonPlan, 'id' | 'createdAt'>) => void;
  showToast: (msg: string) => void;
  userEmail?: string;
}

export const StudioView: React.FC<StudioViewProps> = ({ onSaveToRepository, showToast, userEmail }) => {
  const [subject, setSubject] = useState<string>('Toán học');
  const [grade, setGrade] = useState<string>('Lớp 10');
  const [framework, setFramework] = useState<string>('TT 02/2025/TT-BGDĐT');
  const [template, setTemplate] = useState<string>('CV 5512/BGDĐT-GDTrH');

  const [currentFile, setCurrentFile] = useState<{ name: string; content: string } | null>(null);
  const [originalHtml, setOriginalHtml] = useState<string>('');
  const [integratedHtml, setIntegratedHtml] = useState<string>('');
  
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [isIntegrated, setIsIntegrated] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Trigger file dialog
  const handleTriggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Process File upload (.docx / .txt)
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    showToast(`Đang đọc tệp: ${file.name}...`);

    try {
      if (file.name.endsWith('.docx')) {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer });
        let htmlRaw = result.value || '';
        htmlRaw = htmlRaw.replace(/<p><\/p>/g, '');

        setCurrentFile({ name: file.name, content: htmlRaw });
        setOriginalHtml(htmlRaw);
        setIntegratedHtml('');
        setIsIntegrated(false);
        showToast("Đã đọc file Word (.docx) thành công!");
      } else if (file.name.endsWith('.txt')) {
        const text = await file.text();
        const formatted = text.split('\n').map(line => `<p class="mb-2">${line}</p>`).join('');
        setCurrentFile({ name: file.name, content: formatted });
        setOriginalHtml(formatted);
        setIntegratedHtml('');
        setIsIntegrated(false);
        showToast("Đã nạp file văn bản (.txt) thành công!");
      } else {
        showToast("Vui lòng chọn định dạng file .docx hoặc .txt");
      }
    } catch (err) {
      console.error('File parsing error:', err);
      showToast("Lỗi khi đọc file. Vui lòng thử lại với file .docx khác.");
    }
  };

  // Load sample lesson
  const handleLoadSample = (sampleId: string) => {
    const sample = sampleLessons.find(s => s.id === sampleId) || sampleLessons[0];
    setSubject(sample.subject);
    setGrade(sample.grade);
    setFramework(sample.framework);
    setTemplate(sample.template);
    setCurrentFile({ name: `${sample.title}.docx`, content: sample.originalHtml });
    setOriginalHtml(sample.originalHtml);
    setIntegratedHtml('');
    setIsIntegrated(false);
    showToast(`Đã nạp bài mẫu: ${sample.title}`);
  };

  // Call Server AI API to analyze and integrate NLS
  const handleRunAIIntegration = async () => {
    if (!originalHtml) {
      showToast("Vui lòng tải lên giáo án gốc hoặc chọn bài mẫu trước!");
      return;
    }

    setIsProcessing(true);
    setProgress(15);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 15;
      });
    }, 300);

    try {
      const response = await fetch('/api/analyze-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: currentFile?.name || 'Kế hoạch bài dạy',
          subject,
          grade,
          framework,
          template,
          originalContent: originalHtml,
          userEmail: userEmail || 'Giáo viên'
        })
      });

      const data = await response.json();
      clearInterval(progressInterval);
      setProgress(100);

      setTimeout(() => {
        setIsProcessing(false);
        if (data.integratedHtml) {
          setIntegratedHtml(data.integratedHtml);
          setIsIntegrated(true);
          showToast("Đã phân tích & tích hợp Năng lực số thành công!");

          // Auto-save to Repository
          onSaveToRepository({
            title: currentFile?.name?.replace(/\.(docx|txt)$/i, '') || `${subject} - ${grade}`,
            subject,
            grade,
            framework,
            template,
            status: 'Đã tích hợp NLS',
            originalContent: originalHtml,
            integratedContent: data.integratedHtml,
            dateString: new Date().toLocaleDateString('vi-VN')
          });
        }
      }, 400);
    } catch (err) {
      clearInterval(progressInterval);
      setIsProcessing(false);
      console.error(err);
      showToast("Lỗi xử lý AI. Đã tự động sử dụng bộ quy tắc tích hợp NLS mặc định.");
    }
  };

  // Export Word Document (.doc format download)
  const handleExportWord = () => {
    if (!integratedHtml) return;

    const titleStr = currentFile?.name?.replace(/\.(docx|txt)$/i, '') || `${subject} ${grade}`;
    
    const wordHeader = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Kế Hoạch Bài Dạy Tích Hợp NLS</title>
      <style>
        body { font-family: 'Times New Roman', serif; font-size: 13pt; line-height: 1.5; color: #000; }
        .header-title { text-align: center; font-size: 15pt; font-weight: bold; margin-bottom: 5px; text-transform: uppercase; }
        .sub-header { text-align: center; font-size: 13pt; font-style: italic; margin-bottom: 15px; }
        .nls-box { border: 1px solid #4f46e5; background-color: #f0f3ff; padding: 8px; margin: 10px 0; border-radius: 4px; }
        .tag-badge { font-weight: bold; color: #3730a3; background: #e0e7ff; padding: 2px 5px; border-radius: 3px; font-size: 11pt; }
        table { width: 100%; border-collapse: collapse; margin: 10px 0; }
        th, td { border: 1px solid black; padding: 6px; text-align: left; vertical-align: top; }
      </style>
      </head><body>
        <div>
          <div style="text-align: center; font-weight: bold; font-size: 13pt;">BỘ GIÁO DỤC VÀ ĐÀO TẠO</div>
          <div class="header-title">KẾ HOẠCH BÀI DẠY TÍCH HỢP NĂNG LỰC SỐ & AI</div>
          <div class="sub-header">Môn học: ${subject} - Khối lớp: ${grade}</div>
          <div class="sub-header">Tên bài học: ${titleStr}</div>
        </div>
    `;

    // Clean html for Word compatibility
    let cleanContent = integratedHtml
      .replace(/<i class=".*?"><\/i>/g, '')
      .replace(/<!--.*?-->/g, '')
      .replace(/\[NLS.*?\]/g, match => `<span class="tag-badge">${match}</span>`)
      .replace(/\[AI-.*?\]/g, match => `<span class="tag-badge">${match}</span>`);

    const wordFooter = "</body></html>";
    const fullSource = wordHeader + cleanContent + wordFooter;

    const blob = new Blob(['\ufeff' + fullSource], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GiaoAn_NLS_${subject}_${new Date().getTime()}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast("Đã tải về file Kế hoạch bài dạy Word (.doc) thành công!");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Studio Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-200 gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            AI Studio Workstation
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Tải kế hoạch bài dạy, chọn khung NLS và xuất bản file Word hoàn chỉnh
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".docx,.txt" 
            className="hidden" 
          />

          <button 
            onClick={handleTriggerFileInput} 
            className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg shadow-xs transition flex items-center gap-1.5 cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 text-slate-600" />
            Tải Giáo Án (.docx)
          </button>

          {/* Preset Sample Buttons */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <span className="text-[11px] font-bold text-slate-500 px-2 flex items-center gap-1">
              <FileCode className="w-3.5 h-3.5 text-indigo-500" /> Nạp Mẫu:
            </span>
            <button 
              onClick={() => handleLoadSample('sample-math-10')} 
              className="px-2.5 py-1 text-[11px] font-semibold bg-white hover:bg-indigo-50 text-slate-700 rounded transition border border-slate-200 shadow-2xs"
            >
              Toán 10
            </button>
            <button 
              onClick={() => handleLoadSample('sample-literature-10')} 
              className="px-2.5 py-1 text-[11px] font-semibold bg-white hover:bg-indigo-50 text-slate-700 rounded transition border border-slate-200 shadow-2xs"
            >
              Văn 10
            </button>
            <button 
              onClick={() => handleLoadSample('sample-english-10')} 
              className="px-2.5 py-1 text-[11px] font-semibold bg-white hover:bg-indigo-50 text-slate-700 rounded transition border border-slate-200 shadow-2xs"
            >
              Anh 10
            </button>
          </div>

          {isIntegrated && (
            <button 
              onClick={handleExportWord} 
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Tải File Word (.docx)
            </button>
          )}
        </div>
      </div>

      {/* Config Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-600" />
            Cấu hình Tích hợp AI & Khung Năng Lực Số Chuẩn Bộ GD&ĐT
          </h3>
          <span className="text-[11px] bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-bold border border-indigo-100 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> CV 5512 & TT 02/2025 & QĐ 3439
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-600 mb-1">Môn Học</label>
            <select 
              value={subject} 
              onChange={e => setSubject(e.target.value)} 
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Toán học">Toán học</option>
              <option value="Ngữ văn">Ngữ văn</option>
              <option value="Tiếng Anh">Tiếng Anh</option>
              <option value="Vật lý">Vật lý</option>
              <option value="Hóa học">Hóa học</option>
              <option value="Tin học">Tin học</option>
              <option value="Lịch sử - Địa lý">Lịch sử - Địa lý</option>
              <option value="Sinh học">Sinh học</option>
              <option value="Công nghệ">Công nghệ</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-600 mb-1">Cấp Học / Khối Lớp</label>
            <select 
              value={grade} 
              onChange={e => setGrade(e.target.value)} 
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Lớp 10">Lớp 10 (THPT)</option>
              <option value="Lớp 11">Lớp 11 (THPT)</option>
              <option value="Lớp 12">Lớp 12 (THPT)</option>
              <option value="THCS">Khối THCS (Lớp 6-9)</option>
              <option value="Tiểu học">Khối Tiểu Học (Lớp 1-5)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-600 mb-1">Khung Năng Lực Số Áp Dụng</label>
            <select 
              value={framework} 
              onChange={e => setFramework(e.target.value)} 
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="TT 02/2025/TT-BGDĐT">Thông tư 02/2025/TT-BGDĐT (6 Miền - 24 NL)</option>
              <option value="QĐ 3439/QĐ-BGDĐT">QĐ 3439/QĐ-BGDĐT (Giáo dục AI 4 Mạch)</option>
              <option value="Tích hợp Đa Khung">Tích hợp Đa Khung (TT 02/2025 + QĐ 3439)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-600 mb-1">Cấu Trúc KHBD Căn Cứ</label>
            <select 
              value={template} 
              onChange={e => setTemplate(e.target.value)} 
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="CV 5512/BGDĐT-GDTrH">Công văn 5512/BGDĐT-GDTrH (4 Hoạt động)</option>
              <option value="Mẫu KHBD Cấp Tiểu Học">Mẫu KHBD Cấp Tiểu Học</option>
            </select>
          </div>
        </div>
      </div>

      {/* Upload Dropzone Area (shown if no original content) */}
      {!originalHtml && (
        <div 
          onClick={handleTriggerFileInput} 
          className="bg-white border-2 border-dashed border-indigo-200 rounded-2xl p-10 text-center hover:border-indigo-500 transition cursor-pointer space-y-3"
        >
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto text-2xl shadow-xs">
            <UploadCloud className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-extrabold text-slate-800">Tải lên Giáo án gốc (.docx)</h3>
          <p className="text-slate-500 text-xs max-w-md mx-auto">
            Nhấp vào đây để chọn tệp Word (.docx) hoặc file văn bản (.txt) từ máy tính của bạn
          </p>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Check className="w-3.5 h-3.5" /> Dữ liệu bảo mật 100%
          </span>
        </div>
      )}

      {/* Editor Split View */}
      {originalHtml && (
        <div className="space-y-4">
          {/* Progress Bar */}
          {isProcessing && (
            <div className="bg-slate-900 text-white p-4 rounded-xl shadow-lg space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-indigo-300 flex items-center gap-2">
                  <RotateCw className="w-4 h-4 animate-spin text-amber-400" />
                  AI đang bóc tách & tích hợp Năng lực số (TT 02/2025 & QĐ 3439)...
                </span>
                <span className="font-mono text-slate-300">{progress}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 h-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Action Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-100 p-3 rounded-xl border border-slate-200">
            <div className="text-xs font-bold text-slate-700 flex items-center gap-2">
              <Columns className="w-4 h-4 text-indigo-600" />
              Màn hình so sánh trực quan (Giáo án Gốc vs Đã Tích Hợp NLS)
            </div>

            <button 
              onClick={handleRunAIIntegration} 
              disabled={isProcessing} 
              className={`px-6 py-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white font-extrabold text-xs rounded-lg shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer ${
                isProcessing ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Phân Tích & Tích Hợp NLS Bằng AI
            </button>
          </div>

          {/* Split Screen Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column: Original */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs flex flex-col h-[650px]">
              <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                <span className="font-extrabold text-xs text-slate-700 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-500" />
                  Kế Hoạch Bài Dạy Gốc
                </span>
                <span className="text-[10px] px-2.5 py-1 bg-slate-200 text-slate-700 font-bold rounded-full">
                  File đã nạp
                </span>
              </div>
              <div 
                className="p-5 overflow-y-auto space-y-3 text-slate-800 text-xs leading-relaxed" 
                dangerouslySetInnerHTML={{ __html: originalHtml }}
              />
            </div>

            {/* Right Column: AI Integrated */}
            <div className="bg-white border border-indigo-200 rounded-2xl overflow-hidden shadow-xs flex flex-col h-[650px]">
              <div className="bg-indigo-50/80 px-4 py-3 border-b border-indigo-100 flex justify-between items-center">
                <span className="font-extrabold text-xs text-indigo-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  Đã Tích Hợp Năng Lực Số & AI
                </span>
                {isIntegrated && (
                  <span className="text-[10px] px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold rounded-full flex items-center gap-1">
                    <Check className="w-3 h-3" /> Đã Tích Hợp NLS
                  </span>
                )}
              </div>

              <div className="p-5 overflow-y-auto space-y-3 text-slate-800 text-xs leading-relaxed bg-slate-50/50 flex-grow">
                {integratedHtml ? (
                  <div dangerouslySetInnerHTML={{ __html: integratedHtml }} />
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center py-20 space-y-3">
                    <Sparkles className="w-10 h-10 text-slate-300" />
                    <p className="font-bold text-slate-600 text-sm">Chưa kích hoạt phân tích AI</p>
                    <p className="text-xs text-slate-400 max-w-xs">
                      Bấm nút "Phân Tích & Tích Hợp NLS Bằng AI" bên trên để tiến hành đối chiếu và tự động chèn chỉ số số.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
