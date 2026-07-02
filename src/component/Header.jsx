import React from 'react';
import { Contact, Moon, Sun } from 'lucide-react';

function Header({ isDarkMode, toggleTheme }) {
  return (
    <header className="flex items-center justify-between py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300">
          <Contact size={24} />
        </div>
        <h1 className="text-2xl font-semibold">Quản lý danh bạ</h1>
      </div>

      <button
        onClick={toggleTheme}
        className="rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 transition-all"
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  );
}

export default Header;
