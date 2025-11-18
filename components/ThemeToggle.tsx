import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 rounded-lg transition-all duration-300 overflow-hidden group
        bg-slate-200 hover:bg-slate-300 text-slate-700
        dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300
        border border-transparent dark:border-white/5"
      aria-label="Toggle Theme"
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <div className="relative z-10 flex items-center justify-center">
        {isDark ? (
          <Sun className="w-5 h-5 text-yellow-400 transition-transform group-hover:rotate-90" />
        ) : (
          <Moon className="w-5 h-5 text-indigo-600 transition-transform group-hover:-rotate-12" />
        )}
      </div>
      {isDark && (
        <div className="absolute inset-0 bg-yellow-400/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
      )}
    </button>
  );
};