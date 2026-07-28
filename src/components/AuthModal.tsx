import React, { useState } from 'react';
import { Lock, User as UserIcon, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  showToast: (msg: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  showToast
}) => {
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (authTab === 'register' && password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password,
          name: authTab === 'register' ? name : undefined
        })
      });

      const data = await response.json();
      setIsLoading(false);

      if (!response.ok) {
        setError(data.error || 'Đăng nhập thất bại. Kiểm tra lại thông tin.');
        return;
      }

      onLoginSuccess(data);
      onClose();
      showToast(data.role === 'admin' ? 'Đã đăng nhập tài khoản Quản Trị Viên (Admin)!' : 'Đăng nhập thành công!');
      
      // Reset form
      setEmail('');
      setPassword('');
      setName('');
      setConfirmPassword('');
    } catch (err) {
      setIsLoading(false);
      console.error('Login error:', err);
      setError('Lỗi kết nối máy chủ. Vui lòng thử lại.');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative space-y-4">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-1">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-xl mx-auto mb-2 shadow-xs">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-slate-900">
            {authTab === 'login' ? 'Đăng Nhập EduNLS AI' : 'Đăng Ký Tài Khoản mới'}
          </h3>
          <p className="text-xs text-slate-500">
            Dành cho Giáo viên & Quản lý Giáo dục (Tài khoản Admin: admin / admin)
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          <button 
            onClick={() => { setAuthTab('login'); setError(''); }} 
            className={`flex-1 py-2 text-xs font-bold border-b-2 transition ${
              authTab === 'login' ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent hover:text-slate-700'
            }`}
          >
            Đăng Nhập
          </button>
          <button 
            onClick={() => { setAuthTab('register'); setError(''); }} 
            className={`flex-1 py-2 text-xs font-bold border-b-2 transition ${
              authTab === 'register' ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent hover:text-slate-700'
            }`}
          >
            Đăng Ký Mới
          </button>
        </div>

        {/* Admin Quick Test Hint */}
        <div className="p-2.5 bg-purple-50 border border-purple-100 rounded-xl text-[11px] text-purple-900 flex items-center justify-between">
          <span>💡 Tài khoản Quản trị: <b>user/pass: admin/admin</b></span>
          <button 
            type="button" 
            onClick={() => { setEmail('admin'); setPassword('admin'); }} 
            className="text-purple-700 font-bold hover:underline"
          >
            Nạp mẫu
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {authTab === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Họ và tên</label>
              <input 
                type="text" 
                required 
                value={name} 
                onChange={e => setName(e.target.value)} 
                placeholder="ThS. Nguyễn Văn A" 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email / Tên đăng nhập</label>
            <input 
              type="text" 
              required 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="admin hoặc giaovien@truong.edu.vn" 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Mật khẩu</label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••" 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {authTab === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Xác nhận mật khẩu</label>
              <input 
                type="password" 
                required 
                value={confirmPassword} 
                onChange={e => setConfirmPassword(e.target.value)} 
                placeholder="••••••••" 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          {error && (
            <div className="text-xs text-rose-600 font-semibold bg-rose-50 p-2 rounded border border-rose-200">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={isLoading} 
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs transition flex justify-center items-center gap-2 cursor-pointer"
          >
            {isLoading ? 'Đang xử lý...' : authTab === 'login' ? 'Đăng Nhập' : 'Tạo Tài Khoản'}
          </button>
        </form>
      </div>
    </div>
  );
};
