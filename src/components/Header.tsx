import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-8 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-2xl w-96 border border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-3 text-slate-400">
          <Search size={18} />
          <div className="w-5 h-5 rounded bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
             <img src="https://flagcdn.com/w20/us.png" alt="US" className="w-full h-full object-cover" />
          </div>
          <span className="text-sm font-medium">4902 •••• •••• 3300</span>
          <span className="text-primary font-bold ml-2">$1,465,297</span>
          <ChevronDown size={16} />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-6 h-4 rounded-sm overflow-hidden shadow-sm">
            <img src="https://flagcdn.com/w40/us.png" alt="US" className="w-full h-full object-cover" />
          </div>
          <div className="relative">
            <Bell size={22} className="text-slate-400" />
            <div className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900"></div>
          </div>
        </div>

        <div className="flex items-center gap-3 pl-6 border-l border-slate-100 dark:border-slate-800">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 dark:text-white">AR Shakir</p>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 dark:border-slate-800 shadow-sm">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=AR" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
          <button className="text-slate-400">
            <ChevronDown size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};
