import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, LogIn, LogOut, Moon, Sun, Monitor } from 'lucide-react';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const progress = useScrollProgress();
  const { user, signOut } = useAuth();
  const { theme, cycleTheme } = useTheme();

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-cosmos-950/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-purple-500 to-emerald-400 p-[2px]">
            <div className="w-full h-full bg-cosmos-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <span className="font-extrabold tracking-tight text-sm sm:text-lg gradient-text whitespace-nowrap">
            AI EVOLUTION
          </span>
        </Link>

        <nav className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={cycleTheme}
            title={`Theme: ${theme}`}
            aria-label={`Theme: ${theme}`}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-cyan-300 transition flex items-center gap-1"
          >
            <ThemeIcon className="w-4 h-4" />
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/top-ai"
                className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:opacity-90 transition flex items-center gap-1 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Top 5 AI
              </Link>
              <button
                onClick={handleSignOut}
                className="px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/5 hover:bg-rose-500/20 border border-white/10 text-slate-200 text-xs sm:text-sm font-semibold flex items-center gap-1 transition whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:opacity-90 transition flex items-center gap-1.5 whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </Link>
          )}
        </nav>
      </div>
      <div
        className="h-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-emerald-400 transition-all duration-75"
        style={{ width: `${progress}%` }}
      />
    </header>
  );
};
