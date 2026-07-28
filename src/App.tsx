import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LandingView } from './components/LandingView';
import { StudioView } from './components/StudioView';
import { RepositoryView } from './components/RepositoryView';
import { LibraryView } from './components/LibraryView';
import { LegalView } from './components/LegalView';
import { AdminView } from './components/AdminView';
import { AuthModal } from './components/AuthModal';
import { Toast } from './components/Toast';
import { LessonPlan, User } from './types';
import { sampleLessons } from './data/sampleLessons';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('edunls_user');
    return saved ? JSON.parse(saved) : null;
  });

  const defaultSamplePlans: LessonPlan[] = [
    {
      id: 'plan-001',
      userId: 'usr-101',
      userName: 'ThS. Nguyễn Văn An',
      title: 'Sự biến thiên và Đồ thị Hàm số Bậc hai (Toán 10)',
      subject: 'Toán học',
      grade: 'Lớp 10',
      framework: 'Tích hợp Đa Khung',
      template: 'CV 5512/BGDĐT-GDTrH',
      status: 'Đã tích hợp NLS',
      originalContent: sampleLessons[0].originalHtml,
      integratedContent: sampleLessons[0].originalHtml,
      createdAt: Date.now() - 86400000,
      dateString: new Date(Date.now() - 86400000).toLocaleDateString('vi-VN')
    },
    {
      id: 'plan-002',
      userId: 'usr-102',
      userName: 'Cô Trần Thị Bình',
      title: 'Bình Ngô Đại Cáo - Nguyễn Trãi (Ngữ văn 10)',
      subject: 'Ngữ văn',
      grade: 'Lớp 10',
      framework: 'TT 02/2025/TT-BGDĐT',
      template: 'CV 5512/BGDĐT-GDTrH',
      status: 'Đã tích hợp NLS',
      originalContent: sampleLessons[1].originalHtml,
      integratedContent: sampleLessons[1].originalHtml,
      createdAt: Date.now() - 172800000,
      dateString: new Date(Date.now() - 172800000).toLocaleDateString('vi-VN')
    }
  ];

  const [lessonPlans, setLessonPlans] = useState<LessonPlan[]>(() => {
    const saved = localStorage.getItem('edunls_lessons');
    if (saved) return JSON.parse(saved);
    return defaultSamplePlans;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  // Load plans from Supabase backend on startup
  useEffect(() => {
    const fetchRemotePlans = async () => {
      try {
        const res = await fetch('/api/lessons');
        if (res.ok) {
          const remoteData = await res.json();
          if (Array.isArray(remoteData)) {
            if (remoteData.length > 0) {
              setLessonPlans(remoteData);
              localStorage.setItem('edunls_lessons', JSON.stringify(remoteData));
            } else {
              // Seed initial sample plans to Supabase if database is empty
              for (const plan of defaultSamplePlans) {
                await fetch('/api/lessons', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(plan)
                }).catch(() => {});
              }
              // Re-fetch after seeding to display exact database rows
              const refetchRes = await fetch('/api/lessons');
              if (refetchRes.ok) {
                const refreshed = await refetchRes.json();
                if (Array.isArray(refreshed) && refreshed.length > 0) {
                  setLessonPlans(refreshed);
                  localStorage.setItem('edunls_lessons', JSON.stringify(refreshed));
                }
              }
            }
          }
        }
      } catch (err) {
        console.warn('Could not fetch remote plans from API/Supabase:', err);
      }
    };

    fetchRemotePlans();
  }, []);

  // Sync local storage
  useEffect(() => {
    localStorage.setItem('edunls_lessons', JSON.stringify(lessonPlans));
  }, [lessonPlans]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('edunls_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('edunls_user');
    }
  }, [currentUser]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleSwitchView = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveToRepository = async (planData: Omit<LessonPlan, 'id' | 'createdAt'>) => {
    const newPlan: LessonPlan = {
      ...planData,
      id: 'plan-' + Date.now(),
      userId: currentUser?.uid || 'guest-001',
      userName: currentUser?.name || 'Giáo viên',
      createdAt: Date.now(),
      dateString: planData.dateString || new Date().toLocaleDateString('vi-VN')
    };

    setLessonPlans(prev => [newPlan, ...prev]);

    // Save to Supabase backend
    try {
      await fetch('/api/lessons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPlan)
      });
      showToast('Đã lưu giáo án thành công vào CSDL Supabase!');
    } catch (err) {
      console.warn('Failed to save to Supabase:', err);
      showToast('Đã lưu giáo án vào bộ nhớ cục bộ.');
    }
  };

  const handleDeleteLesson = async (id: string) => {
    setLessonPlans(prev => prev.filter(p => p.id !== id));

    try {
      await fetch(`/api/lessons/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.warn('Failed to delete from Supabase:', err);
    }

    showToast('Đã xóa giáo án khỏi hệ thống.');
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'admin') {
      setCurrentView('admin');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    if (currentView === 'admin') {
      setCurrentView('landing');
    }
    showToast('Đã đăng xuất tài khoản.');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col">
      <Header 
        currentView={currentView}
        onSwitchView={handleSwitchView}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />

      <main className="flex-grow py-6">
        {currentView === 'landing' && (
          <LandingView onSwitchView={handleSwitchView} />
        )}

        {currentView === 'studio' && (
          <StudioView 
            onSaveToRepository={handleSaveToRepository}
            showToast={showToast}
            userEmail={currentUser?.email}
          />
        )}

        {currentView === 'repository' && (
          <RepositoryView 
            lessonPlans={lessonPlans}
            onSelectLesson={(plan) => {
              handleSwitchView('studio');
            }}
            onDeleteLesson={handleDeleteLesson}
            onSwitchView={handleSwitchView}
            showToast={showToast}
          />
        )}

        {currentView === 'library' && (
          <LibraryView 
            onSwitchView={handleSwitchView}
            showToast={showToast}
          />
        )}

        {currentView === 'legal' && (
          <LegalView />
        )}

        {currentView === 'admin' && (
          <AdminView 
            lessonPlans={lessonPlans}
            onDeleteLesson={handleDeleteLesson}
            showToast={showToast}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-xs text-slate-500 space-y-1">
        <p className="font-bold text-slate-700">EduNLS AI - Tích Hợp Năng Lực Số & AI Vào Kế Hoạch Bài Dạy</p>
        <p>Kết nối CSDL Supabase (fhikehwfuqlvpajivgae.supabase.co) • Tối ưu Deploy Vercel & Cloud Run</p>
        <p className="text-[10px] text-slate-400">Tuân thủ Thông tư 02/2025/TT-BGDĐT, Quyết định 3439/QĐ-BGDĐT và Công văn 5512/BGDĐT-GDTrH</p>
      </footer>

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        showToast={showToast}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
