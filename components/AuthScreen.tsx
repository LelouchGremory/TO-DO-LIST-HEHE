import React, { useState } from 'react';
import { User } from '../types';
import { storageService } from '../services/storageService';
import { Button } from './Button';
import { Input } from './Input';
import { KeyRound, Github, Mail, UserPlus, LogIn } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (user: User) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Form fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError('');
    setUsername('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    setter(value);
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;
    
    if (isRegistering) {
        if (!confirmPassword) {
            setError('Vui lòng xác nhận mật khẩu');
            return;
        }
        if (password !== confirmPassword) {
            setError('Mật khẩu nhập lại không khớp');
            return;
        }
    }

    setIsLoading(true);
    setError('');

    try {
      let user: User;
      if (isRegistering) {
        user = await storageService.register(username, password);
      } else {
        user = await storageService.login('credentials', { username, password });
      }
      onLogin(user);
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra, vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleProviderLogin = async (provider: 'google' | 'github') => {
    setIsLoading(true);
    setError('');
    try {
      const user = await storageService.login(provider);
      onLogin(user);
    } catch (err: any) {
      setError('Đăng nhập thất bại.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
            <div className="h-12 w-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                <KeyRound size={24} />
            </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
          {isRegistering ? 'Đăng ký tài khoản' : 'Đăng nhập'}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
          {isRegistering 
            ? 'Tạo tài khoản mới để quản lý công việc của bạn.' 
            : 'Công việc của bạn được lưu trữ an toàn theo ID người dùng.'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10 border dark:border-gray-700">
          
          {error && (
            <div className="mb-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-300 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
                {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <Input
              label="Tên đăng nhập"
              type="text"
              required
              value={username}
              onChange={(e) => handleInputChange(setUsername, e.target.value)}
              placeholder="Nhập tên đăng nhập"
              autoComplete="username"
            />
            <Input
              label="Mật khẩu"
              type="password"
              required
              value={password}
              onChange={(e) => handleInputChange(setPassword, e.target.value)}
              placeholder="Nhập mật khẩu"
              autoComplete={isRegistering ? "new-password" : "current-password"}
            />
            
            {isRegistering && (
              <Input
                label="Nhập lại mật khẩu"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => handleInputChange(setConfirmPassword, e.target.value)}
                placeholder="Xác nhận mật khẩu"
                autoComplete="new-password"
              />
            )}

            <Button type="submit" className="w-full" isLoading={isLoading} icon={isRegistering ? <UserPlus size={16} /> : <LogIn size={16} />}>
              {isRegistering ? 'Đăng ký tài khoản' : 'Đăng nhập'}
            </Button>
          </form>

          <div className="mt-4 flex justify-center">
            <button 
                type="button" 
                onClick={toggleMode}
                className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 focus:outline-none underline"
            >
                {isRegistering 
                    ? 'Đã có tài khoản? Đăng nhập ngay' 
                    : 'Chưa có tài khoản? Đăng ký mới'}
            </button>
          </div>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-600" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                  Hoặc tiếp tục với
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button 
                variant="secondary" 
                onClick={() => handleProviderLogin('github')} 
                disabled={isLoading}
                className="w-full flex justify-center"
              >
                <Github size={20} />
                <span className="ml-2">GitHub</span>
              </Button>

              <Button 
                variant="secondary" 
                onClick={() => handleProviderLogin('google')} 
                disabled={isLoading}
                className="w-full flex justify-center"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                <span className="ml-2">Google</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
