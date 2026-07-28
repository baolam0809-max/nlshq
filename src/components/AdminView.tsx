import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Activity, Users, FileText, Cpu, Search, 
  Trash2, Download, Eye, CheckCircle2, RefreshCw, Sliders, X,
  Database, Copy
} from 'lucide-react';
import { LessonPlan, SystemAuditLog, AdminStats } from '../types';

interface AdminViewProps {
  lessonPlans: LessonPlan[];
  onDeleteLesson: (id: string) => void;
  showToast: (msg: string) => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  lessonPlans,
  onDeleteLesson,
  showToast
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'lessons' | 'users' | 'logs' | 'sql'>('overview');
  const [logs, setLogs] = useState<SystemAuditLog[]>([]);
  const [stats, setStats] = useState<AdminStats>({
    totalLessons: lessonPlans.length || 148,
    totalTeachers: 32,
    integratedRate: 98.2,
    aiAccuracy: 99.5,
    topSubject: 'Toán học (42%)',
    geminiStatus: 'Hoạt động tốt'
  });

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedPlan, setSelectedPlan] = useState<LessonPlan | null>(null);

  const supabaseSqlScript = `-- ============================================================
-- EduNLS AI - Supabase Database Schema
-- Run this script in the Supabase SQL Editor
-- Project URL: https://fhikehwfuqlvpajivgae.supabase.co
-- ============================================================

-- 1. Table: lesson_plans (Lưu trữ Giáo án đã tích hợp Năng lực số & AI)
CREATE TABLE IF NOT EXISTS public.lesson_plans (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL DEFAULT 'guest',
    user_name TEXT,
    title TEXT NOT NULL,
    subject TEXT NOT NULL,
    grade TEXT NOT NULL,
    framework TEXT,
    template TEXT,
    status TEXT DEFAULT 'Đã tích hợp NLS',
    original_content TEXT,
    integrated_content TEXT,
    created_at BIGINT NOT NULL DEFAULT (extract(epoch from now()) * 1000)::bigint,
    date_string TEXT,
    tags_count INT DEFAULT 0
);

-- Row Level Security for lesson_plans
ALTER TABLE public.lesson_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select for lesson_plans" ON public.lesson_plans
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert/update for lesson_plans" ON public.lesson_plans
    FOR ALL USING (true);


-- 2. Table: users_profile (Lưu trữ danh sách Giáo viên & Admin)
CREATE TABLE IF NOT EXISTS public.users_profile (
    uid TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'teacher',
    school TEXT,
    created_at BIGINT NOT NULL DEFAULT (extract(epoch from now()) * 1000)::bigint
);

-- Row Level Security for users_profile
ALTER TABLE public.users_profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select for users_profile" ON public.users_profile
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert/update for users_profile" ON public.users_profile
    FOR ALL USING (true);


-- 3. Table: audit_logs (Nhật ký tự động các thao tác AI & Hệ thống)
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id TEXT PRIMARY KEY,
    timestamp TEXT NOT NULL,
    created_at_timestamp BIGINT NOT NULL DEFAULT (extract(epoch from now()) * 1000)::bigint,
    user_email TEXT NOT NULL,
    action TEXT NOT NULL,
    details TEXT,
    type TEXT DEFAULT 'info'
);

-- Row Level Security for audit_logs
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select for audit_logs" ON public.audit_logs
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert for audit_logs" ON public.audit_logs
    FOR ALL USING (true);


-- Sample Initial Seed Data
INSERT INTO public.users_profile (uid, email, name, role, school)
VALUES 
    ('admin-001', 'admin@edunls.edu.vn', 'Quản Trị Viên Hệ Thống (Admin)', 'admin', 'Sở Giáo Dục & Đào Tạo')
ON CONFLICT (uid) DO NOTHING;

INSERT INTO public.audit_logs (id, timestamp, user_email, action, details, type)
VALUES 
    ('log-init', '08:00:00 28/07/2026', 'admin@edunls.edu.vn', 'Khởi tạo Supabase DB', 'Liên kết thành công dự án Supabase fhikehwfuqlvpajivgae.supabase.co', 'success')
ON CONFLICT (id) DO NOTHING;`;

  const copySqlToClipboard = () => {
    navigator.clipboard.writeText(supabaseSqlScript);
    showToast('Đã sao chép toàn bộ mã SQL Supabase!');
  };

  // Fetch admin stats & logs from server
  const fetchAdminData = async () => {
    try {
      const statsRes = await fetch('/api/admin/stats');
      if (statsRes.ok) {
        const statsData = await statsRes.ok ? await statsRes.json() : null;
        if (statsData) {
          setStats(prev => ({ ...prev, ...statsData, totalLessons: Math.max(lessonPlans.length, statsData.totalLessons) }));
        }
      }

      const logsRes = await fetch('/api/admin/logs');
      if (logsRes.ok) {
        const logsData = await logsRes.json();
        setLogs(logsData);
      }
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [lessonPlans.length]);

  const mockUsers = [
    { uid: 'admin-001', name: 'Quản Trị Viên Hệ Thống', email: 'admin@edunls.edu.vn', role: 'admin', school: 'Sở GD&ĐT', status: 'Hoạt động', lessons: lessonPlans.length },
    { uid: 'usr-101', name: 'ThS. Nguyễn Văn An', email: 'nguyenvanan@thptchuyen.edu.vn', role: 'teacher', school: 'THPT Chuyên Hà Nội', status: 'Hoạt động', lessons: 14 },
    { uid: 'usr-102', name: 'Cô Trần Thị Bình', email: 'tranbinh@thptlythaitoc.edu.vn', role: 'teacher', school: 'THPT Lý Thái Tổ', status: 'Hoạt động', lessons: 8 },
    { uid: 'usr-103', name: 'Thầy Lê Hoàng Nam', email: 'hoangnam@thcschuvanan.edu.vn', role: 'teacher', school: 'THCS Chu Văn An', status: 'Hoạt động', lessons: 21 },
    { uid: 'usr-104', name: 'Cô Phạm Thanh Mai', email: 'phammai@tiethocso.edu.vn', role: 'teacher', school: 'Tiểu học Lê Ngọc Hân', status: 'Tạm khóa', lessons: 3 }
  ];

  const filteredPlans = lessonPlans.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.userName && p.userName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-6 rounded-2xl shadow-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="bg-purple-500/30 text-purple-200 border border-purple-400/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 mb-2">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> Control Panel Admin (admin / admin)
          </span>
          <h1 className="text-2xl font-black">Bảng Quản Trị Hệ Thống EduNLS AI</h1>
          <p className="text-xs text-purple-200 mt-1">
            Quản lý giáo án, người dùng, bộ công cụ AI & Nhật ký hệ thống tự động
          </p>
        </div>

        <button 
          onClick={fetchAdminData}
          className="px-4 py-2 bg-purple-700/60 hover:bg-purple-700 border border-purple-400/30 text-white font-bold text-xs rounded-lg transition flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Làm Mới Dữ Liệu
        </button>
      </div>

      {/* Admin Tabs */}
      <div className="flex border-b border-slate-200 gap-2 overflow-x-auto">
        <button 
          onClick={() => setActiveTab('overview')} 
          className={`py-2.5 px-4 font-bold text-xs rounded-t-lg transition flex items-center gap-2 cursor-pointer ${
            activeTab === 'overview' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Activity className="w-4 h-4" /> Tổng Quan Hệ Thống
        </button>

        <button 
          onClick={() => setActiveTab('lessons')} 
          className={`py-2.5 px-4 font-bold text-xs rounded-t-lg transition flex items-center gap-2 cursor-pointer ${
            activeTab === 'lessons' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4" /> Quản Lý Giáo Án ({lessonPlans.length})
        </button>

        <button 
          onClick={() => setActiveTab('users')} 
          className={`py-2.5 px-4 font-bold text-xs rounded-t-lg transition flex items-center gap-2 cursor-pointer ${
            activeTab === 'users' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" /> Quản Lý Giáo Viên ({mockUsers.length})
        </button>

        <button 
          onClick={() => setActiveTab('logs')} 
          className={`py-2.5 px-4 font-bold text-xs rounded-t-lg transition flex items-center gap-2 cursor-pointer ${
            activeTab === 'logs' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Cpu className="w-4 h-4" /> Nhật Ký Audit AI ({logs.length})
        </button>

        <button 
          onClick={() => setActiveTab('sql')} 
          className={`py-2.5 px-4 font-bold text-xs rounded-t-lg transition flex items-center gap-2 cursor-pointer ${
            activeTab === 'sql' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Database className="w-4 h-4 text-emerald-400" /> Mã SQL Supabase
        </button>
      </div>

      {/* TAB 1: OVERVIEW METRICS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs font-bold text-slate-500 uppercase">Tổng Kế Hoạch Bài Dạy</span>
              <div className="text-2xl font-black text-slate-900">{stats.totalLessons}</div>
              <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Đã tích hợp NLS thành công
              </span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs font-bold text-slate-500 uppercase">Giáo Viên Hoạt Động</span>
              <div className="text-2xl font-black text-slate-900">{stats.totalTeachers}</div>
              <span className="text-[10px] text-indigo-600 font-bold">Từ 18 trường THPT & THCS</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs font-bold text-slate-500 uppercase">Tỷ Lệ Chuẩn TT 02/2025</span>
              <div className="text-2xl font-black text-emerald-600">{stats.integratedRate}%</div>
              <span className="text-[10px] text-slate-500">Đối chiếu 6 miền & 24 NL</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs font-bold text-slate-500 uppercase">Trạng Thái Gemini AI</span>
              <div className="text-sm font-extrabold text-purple-700 bg-purple-50 p-2 rounded-lg border border-purple-100 mt-1">
                {stats.geminiStatus}
              </div>
            </div>
          </div>

          {/* Quick System Status Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-600" /> Tình Trạng Kết Nối AI Server, CSDL Supabase & Khung Pháp Lý
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Hệ thống đang hoạt động ở chế độ Full-Stack Express Server kết hợp <b>CSDL Supabase (<code className="text-indigo-600 font-bold">fhikehwfuqlvpajivgae.supabase.co</code>)</b> và mô hình AI <b>Gemini 3.6 Flash</b> (<code className="text-purple-600 font-bold">gemini-3.6-flash</code>). Sẵn sàng deploy Vercel & Cloud Run. Các quy định của Thông tư 02/2025/TT-BGDĐT, Quyết định 3439/QĐ-BGDĐT và Công văn 5512/BGDĐT-GDTrH đã được đồng bộ hóa.
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: LESSONS MANAGEMENT */}
      {activeTab === 'lessons' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs space-y-4">
          <div className="p-4 bg-slate-50 border-b flex justify-between items-center gap-3">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input 
                type="text" 
                value={searchTerm} 
                onChange={e => setSearchTerm(e.target.value)} 
                placeholder="Tìm bài dạy theo tiêu đề, môn học..." 
                className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-300 rounded-lg outline-none"
              />
            </div>
            <span className="text-xs font-bold text-slate-600">Tổng số: {filteredPlans.length} giáo án</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3">Tên Bài Dạy</th>
                  <th className="p-3">Môn / Lớp</th>
                  <th className="p-3">Giáo Viên</th>
                  <th className="p-3">Trạng Thái</th>
                  <th className="p-3">Ngày Tạo</th>
                  <th className="p-3 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredPlans.map(plan => (
                  <tr key={plan.id} className="hover:bg-slate-50 transition">
                    <td className="p-3 font-bold text-slate-800 max-w-[240px] truncate">{plan.title}</td>
                    <td className="p-3">{plan.subject} ({plan.grade})</td>
                    <td className="p-3 font-medium text-slate-700">{plan.userName || 'Giáo viên'}</td>
                    <td className="p-3">
                      <span className="bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                        {plan.status}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-slate-500">{plan.dateString}</td>
                    <td className="p-3 text-right space-x-2">
                      <button onClick={() => setSelectedPlan(plan)} className="text-indigo-600 font-bold hover:underline">Xem</button>
                      <button onClick={() => onDeleteLesson(plan.id)} className="text-rose-600 font-bold hover:underline">Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: USERS MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-3">Họ Và Tên</th>
                <th className="p-3">Email</th>
                <th className="p-3">Vai Trò</th>
                <th className="p-3">Đơn Vị Công Tác</th>
                <th className="p-3">Trạng Thái</th>
                <th className="p-3 text-right">Giáo Án Đã Tạo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {mockUsers.map(user => (
                <tr key={user.uid} className="hover:bg-slate-50 transition">
                  <td className="p-3 font-bold text-slate-800">{user.name}</td>
                  <td className="p-3 text-slate-600 font-mono text-[11px]">{user.email}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-3">{user.school}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      user.status === 'Hoạt động' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-3 text-right font-mono font-bold text-slate-800">{user.lessons} bài</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: SYSTEM AUDIT LOGS */}
      {activeTab === 'logs' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs space-y-2 p-4">
          <h3 className="font-extrabold text-xs text-slate-800 uppercase tracking-wider mb-2">Nhật Ký Tự Động Từ Server</h3>
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {logs.map(log => (
              <div key={log.id} className="p-3 bg-slate-50 border rounded-lg flex items-start justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      log.type === 'success' ? 'bg-emerald-500' : log.type === 'warning' ? 'bg-amber-500' : 'bg-indigo-500'
                    }`}></span>
                    <span className="font-bold text-slate-800">{log.action}</span>
                    <span className="text-[10px] text-slate-400 font-mono">({log.userEmail})</span>
                  </div>
                  <p className="text-slate-600 text-[11px] mt-1">{log.details}</p>
                </div>
                <span className="text-[10px] font-mono text-slate-400 shrink-0">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: SUPABASE SQL QUERY SCRIPT */}
      {activeTab === 'sql' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-4">
            <div>
              <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider block">
                Cơ Sở Dữ Liệu Supabase PostgreSQL
              </span>
              <h3 className="font-black text-slate-900 text-lg flex items-center gap-2">
                <Database className="w-5 h-5 text-indigo-600" /> Mã Lệnh SQL Query Khởi Tạo Bảng & RLS Policy
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Sao chép mã SQL dưới đây và dán vào <b>SQL Editor</b> tại dự án Supabase (<code className="text-indigo-600 font-bold">fhikehwfuqlvpajivgae.supabase.co</code>)
              </p>
            </div>

            <button 
              onClick={copySqlToClipboard}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Copy className="w-4 h-4" /> Sao Chép Mã SQL
            </button>
          </div>

          <div className="relative">
            <pre className="p-4 bg-slate-900 text-slate-100 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800 max-h-[500px]">
              {supabaseSqlScript}
            </pre>
          </div>
        </div>
      )}

      {/* Preview Modal in Admin */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-start border-b pb-3">
              <div>
                <span className="text-[10px] font-bold text-purple-600 uppercase">Kiểm Tra Giáo Án Admin</span>
                <h2 className="text-lg font-bold text-slate-900">{selectedPlan.title}</h2>
              </div>
              <button onClick={() => setSelectedPlan(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div 
              className="overflow-y-auto space-y-3 text-xs text-slate-800 leading-relaxed p-4 bg-slate-50 border rounded-xl flex-grow"
              dangerouslySetInnerHTML={{ __html: selectedPlan.integratedContent }}
            />

            <div className="flex justify-end border-t pt-3">
              <button onClick={() => setSelectedPlan(null)} className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg">
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
