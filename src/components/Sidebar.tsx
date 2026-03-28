import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Wallet, 
  TrendingUp, 
  CreditCard, 
  History, 
  Settings, 
  Bell,
  LogOut,
  PieChart
} from 'lucide-react';
import { cn } from '../utils/cn';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const menuItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'expenses', icon: Wallet, label: 'Expenses' },
  { id: 'income', icon: TrendingUp, label: 'Income' },
  { id: 'loans', icon: CreditCard, label: 'Loans' },
  { id: 'analytics', icon: PieChart, label: 'Analytics' },
  { id: 'transactions', icon: History, label: 'Transactions' },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-20 h-screen fixed left-0 top-0 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex-col items-center py-8 z-50">
        <div className="mb-12">
          <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-500/30">
            <TrendingUp size={24} />
          </div>
        </div>

        <nav className="flex-1 space-y-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative group p-2"
            >
              <item.icon 
                size={24} 
                className={cn(
                  "transition-all duration-300",
                  activeTab === item.id 
                    ? "text-rose-500 scale-110" 
                    : "text-slate-300 group-hover:text-slate-500"
                )} 
              />
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeDot"
                  className="absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.6)]"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-8">
          <button className="p-2 text-slate-300 hover:text-slate-500 transition-colors">
            <Settings size={24} />
          </button>
          <button className="p-2 text-slate-300 hover:text-rose-500 transition-colors">
            <LogOut size={24} />
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-2 flex justify-around items-center z-50 pb-safe">
        {menuItems.slice(0, 5).map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-200",
              activeTab === item.id ? "text-primary" : "text-slate-400"
            )}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};
