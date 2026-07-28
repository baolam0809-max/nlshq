import React from 'react';
import { Brain, Sparkles, FolderOpen, BookMarked, Scale, User as UserIcon, LogOut, Zap, ShieldAlert, Database } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  currentView: string;
  onSwitchView: (view: string) => void;
  currentUser: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onSwitchView,
  currentUser,
  onOpenAuth,
  onLogout
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => onSwitchView('landing')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white font-bold shadow-md group-hover:scale-105 transition-transform">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800">
                  EduNLS AI
                </span>
                <span className="bg-emerald-50 text-emerald-700 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                  <Database className="w-2.5 h-2.5 text-emerald-600" /> Supabase
                </span>
              </div>
              <span className="block text-xs text-slate-500 font-medium">
                Tích Hợp Năng Lực Số & AI
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button 
              onClick={() => onSwitchView('landing')} 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                currentView === 'landing' 
                  ? 'text-indigo-600 bg-indigo-50 font-semibold' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-100'
              }`}
            >
              Trang Chủ
            </button>

            <button 
              onClick={() => onSwitchView('studio')} 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                currentView === 'studio' 
                  ? 'text-indigo-600 bg-indigo-50 font-semibold' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-100'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              AI Studio Workstation
            </button>

            <button 
              onClick={() => onSwitchView('repository')} 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                currentView === 'repository' 
                  ? 'text-indigo-600 bg-indigo-50 font-semibold' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-100'
              }`}
            >
              <FolderOpen className="w-4 h-4 text-indigo-500" />
              Kho Giáo Án
            </button>

            <button 
              onClick={() => onSwitchView('library')} 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                currentView === 'library' 
                  ? 'text-indigo-600 bg-indigo-50 font-semibold' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-100'
              }`}
            >
              <BookMarked className="w-4 h-4 text-emerald-500" />
              Thư Viện NLS & AI
            </button>

            <button 
              onClick={() => onSwitchView('legal')} 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                currentView === 'legal' 
                  ? 'text-indigo-600 bg-indigo-50 font-semibold' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-100'
              }`}
            >
              <Scale className="w-4 h-4 text-rose-500" />
              Cơ Sở Pháp Lý
            </button>

            {/* Admin View Link (if logged in as admin) */}
            {currentUser?.role === 'admin' && (
              <button 
                onClick={() => onSwitchView('admin')} 
                className={`px-3 py-2 rounded-lg text-sm font-bold transition flex items-center gap-1.5 ${
                  currentView === 'admin' 
                    ? 'text-purple-700 bg-purple-100 border border-purple-200' 
                    : 'text-purple-600 bg-purple-50 hover:bg-purple-100'
                }`}
              >
                <ShieldAlert className="w-4 h-4 text-purple-600" />
                Quản Trị Admin
              </button>
            )}
          </nav>

          {/* User Profile & Auth Buttons */}
          <div className="flex items-center space-x-3">
            {!currentUser ? (
              <button 
                onClick={onOpenAuth} 
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
              >
                <UserIcon className="w-4 h-4 mr-2 text-slate-600" />
                Đăng Nhập
              </button>
            ) : (
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                  <span className={`w-2 h-2 rounded-full ${currentUser.role === 'admin' ? 'bg-purple-600' : 'bg-emerald-500'}`}></span>
                  {currentUser.name || currentUser.email}
                  {currentUser.role === 'admin' && (
                    <span className="bg-purple-600 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">ADMIN</span>
                  )}
                </span>
                <button 
                  onClick={onLogout} 
                  className="inline-flex items-center px-2.5 py-1.5 text-xs font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition"
                  title="Đăng xuất"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button 
              onClick={() => onSwitchView('studio')} 
              className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg shadow-sm hover:shadow transition"
            >
              <Zap className="w-4 h-4 mr-2" />
              Tải Giáo Án Ngay
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
