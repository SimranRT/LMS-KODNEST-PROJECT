import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, User, LogOut, Layout, Search, Bell } from 'lucide-react';
import { useAuthStore } from '@/lms-project/frontend/src/store/authStore';
import { Button } from '@/lms-project/frontend/src/components/common/Button';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  const isAuthPage = location.pathname.startsWith('/auth');

  if (isAuthPage) {
    return <div className="min-h-screen bg-zinc-950 text-zinc-100">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between gap-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center group-hover:bg-emerald-400 transition-colors">
              <BookOpen className="w-5 h-5 text-zinc-950" />
            </div>
            <span className="font-bold text-xl tracking-tight text-zinc-100">LMS Platform</span>
          </Link>

          <div className="flex-1 max-w-md relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search courses, lessons..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-400 hover:text-zinc-100 transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-zinc-900" />
            </button>
            
            {user ? (
              <div className="flex items-center gap-4 pl-4 border-l border-zinc-800">
                <Link to="/profile" className="flex items-center gap-3 group">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-zinc-100 group-hover:text-emerald-400 transition-colors">{user.name}</p>
                    <p className="text-xs text-zinc-500">{user.role}</p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center group-hover:border-emerald-500/50 transition-colors">
                    <User className="w-5 h-5 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                  </div>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-zinc-500 hover:text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/auth/login">
                  <Button variant="ghost" size="sm">Login</Button>
                </Link>
                <Link to="/auth/register">
                  <Button variant="primary" size="sm">Get Started</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer (Optional) */}
      <footer className="border-t border-zinc-800 py-8 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© 2026 LMS Platform. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-zinc-300 transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-zinc-300 transition-colors">Help Center</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
