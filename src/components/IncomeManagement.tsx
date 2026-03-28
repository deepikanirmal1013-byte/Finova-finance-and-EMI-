import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './Card';
import { MOCK_DATA } from '../data/mockData';
import { 
  Plus, 
  TrendingUp, 
  PieChart as PieIcon, 
  ArrowUpRight, 
  Calendar, 
  Repeat,
  DollarSign,
  Briefcase,
  Gift,
  MoreHorizontal,
  MoreVertical,
  Trash2,
  Edit2,
  ArrowUpCircle
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { cn } from '../utils/cn';

const incomeCategories = [
  { name: 'Salary', amount: 5000, color: '#22C55E', icon: DollarSign },
  { name: 'Freelance', amount: 1200, color: '#3B82F6', icon: Briefcase },
  { name: 'Investments', amount: 800, color: '#F59E0B', icon: TrendingUp },
  { name: 'Gifts', amount: 200, color: '#EC4899', icon: Gift },
  { name: 'Other', amount: 150, color: '#6366F1', icon: MoreHorizontal },
];

const recurringIncome = [
  { id: '1', name: 'Monthly Salary', amount: 5000.00, date: 'Every 1st', category: 'Salary' },
  { id: '2', name: 'Retainer Client', amount: 800.00, date: 'Every 5th', category: 'Freelance' },
  { id: '3', name: 'Dividend Payout', amount: 120.00, date: 'Every 20th', category: 'Investments' },
];

export const IncomeManagement: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [incomes, setIncomes] = useState(MOCK_DATA.recentTransactions.filter(t => t.type === 'income'));
  const [recurringStreams, setRecurringStreams] = useState(recurringIncome);
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Salary',
    date: new Date().toISOString().split('T')[0],
    isRecurring: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newIncome = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'income' as const,
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: formData.date,
      description: formData.description,
      status: 'completed' as const
    };

    setIncomes([newIncome, ...incomes]);
    
    if (formData.isRecurring) {
      setRecurringStreams([{
        id: Math.random().toString(36).substr(2, 9),
        name: formData.description,
        amount: parseFloat(formData.amount),
        date: 'Every ' + new Date(formData.date).getDate() + 'th',
        category: formData.category
      }, ...recurringStreams]);
    }

    setShowAddForm(false);
    setFormData({
      description: '',
      amount: '',
      category: 'Salary',
      date: new Date().toISOString().split('T')[0],
      isRecurring: false
    });
  };

  const totalMonthlyIncome = incomes.reduce((acc, curr) => acc + curr.amount, 0);
  
  const categoryTotals = incomes.reduce((acc: any, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const dynamicIncomeCategories = incomeCategories.map(cat => ({
    ...cat,
    amount: categoryTotals[cat.name] || 0
  })).filter(cat => cat.amount > 0);

  const primaryStream = dynamicIncomeCategories.sort((a, b) => b.amount - a.amount)[0]?.name || 'None';
  const primaryStreamPercent = totalMonthlyIncome > 0 
    ? Math.round(((dynamicIncomeCategories.sort((a, b) => b.amount - a.amount)[0]?.amount || 0) / totalMonthlyIncome) * 100) 
    : 0;

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Income Management</h1>
          <p className="text-sm md:text-base text-slate-500">Track and manage your revenue streams</p>
        </div>
        {!showAddForm && (
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-success text-white rounded-2xl font-semibold shadow-lg shadow-success/30 hover:scale-105 transition-transform w-full sm:w-auto"
          >
            <Plus size={20} />
            <span>Add Income</span>
          </button>
        )}
      </div>

      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <Card 
              title="New Income Source" 
              subtitle="Record your earnings"
              className="border-2 border-success/20 shadow-2xl mb-8"
              action={
                <button 
                  onClick={() => setShowAddForm(false)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-400"
                >
                  <Plus size={24} className="rotate-45" />
                </button>
              }
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Source Description</label>
                    <input 
                      type="text" 
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="e.g. Project Bonus" 
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-success/50 transition-all" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Amount ($)</label>
                      <input 
                        type="number" 
                        required
                        step="0.01"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        placeholder="0.00" 
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-success/50 transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Category</label>
                      <select 
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-success/50 transition-all"
                      >
                        <option>Salary</option>
                        <option>Freelance</option>
                        <option>Investments</option>
                        <option>Gifts</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Date Received</label>
                    <input 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-success/50 transition-all" 
                    />
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <input 
                      type="checkbox" 
                      id="recurring-income-form" 
                      checked={formData.isRecurring}
                      onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                      className="w-5 h-5 rounded border-slate-300 text-success focus:ring-success" 
                    />
                    <label htmlFor="recurring-income-form" className="text-sm font-medium text-slate-600 dark:text-slate-400 cursor-pointer">Mark as recurring income</label>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="flex-1 py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 px-4 bg-success text-white rounded-xl font-semibold shadow-lg shadow-success/20 hover:scale-[1.02] transition-all"
                  >
                    Save Income
                  </button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Income Overview */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-success to-emerald-600 text-white border-none shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <ArrowUpCircle size={24} />
                </div>
                <span className="text-sm font-medium opacity-80">Total Monthly Income</span>
              </div>
              <h3 className="text-3xl font-bold mb-2">${totalMonthlyIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
              <div className="flex items-center gap-2 text-xs opacity-90">
                <span className="px-1.5 py-0.5 bg-white/20 rounded-md">+12%</span>
                <span>from last month</span>
              </div>
            </Card>

            <Card className="flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-success/10 text-success rounded-xl">
                  <ArrowUpRight size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Primary Stream</p>
                  <h4 className="text-xl font-bold">{primaryStream}</h4>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2">{primaryStream} accounts for {primaryStreamPercent}% of your total income this month.</p>
            </Card>
          </div>

          <Card title="Income Trends" subtitle="Monthly earnings comparison">
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { month: 'Oct', amount: 6200 },
                  { month: 'Nov', amount: 6500 },
                  { month: 'Dec', amount: 7800 },
                  { month: 'Jan', amount: 6900 },
                  { month: 'Feb', amount: 7100 },
                  { month: 'Mar', amount: totalMonthlyIncome },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#94A3B8' }}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="amount" fill="#22C55E" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Recent Income" subtitle="Your latest earnings">
            <div className="space-y-4">
              {incomes.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 group transition-all hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center text-success shadow-sm">
                      <DollarSign size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{tx.description}</p>
                      <p className="text-xs text-slate-500">{tx.date} • {tx.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold text-success">+${tx.amount.toLocaleString()}</p>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => setIncomes(incomes.filter(i => i.id !== tx.id))}
                        className="p-1.5 text-slate-400 hover:text-danger opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-success opacity-0 group-hover:opacity-100 transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {incomes.length === 0 && (
                <div className="text-center py-10 text-slate-400">
                  <p>No income records found.</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Categories & Recurring */}
        <div className="space-y-8">
          <Card title="Income Sources" subtitle="Revenue distribution">
            <div className="h-[200px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dynamicIncomeCategories}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="amount"
                  >
                    {dynamicIncomeCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <TrendingUp size={24} className="text-slate-300 mb-1" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Total</span>
              </div>
            </div>
            
            <div className="mt-6 space-y-3">
              {dynamicIncomeCategories.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{cat.name}</span>
                  </div>
                  <span className="text-sm font-bold">${cat.amount.toLocaleString()}</span>
                </div>
              ))}
              {dynamicIncomeCategories.length === 0 && (
                <p className="text-center text-xs text-slate-400">Add income to see distribution</p>
              )}
            </div>
          </Card>

          <Card title="Recurring Revenue" subtitle="Fixed monthly income">
            <div className="space-y-4">
              {recurringStreams.map((item) => (
                <div key={item.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 group relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-success/10 text-success rounded-lg">
                        <Repeat size={16} />
                      </div>
                      <p className="font-semibold text-sm">{item.name}</p>
                    </div>
                    <p className="font-bold text-success">${item.amount.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{item.category}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {item.date}</span>
                  </div>
                  <button 
                    onClick={() => setRecurringStreams(recurringStreams.filter(s => s.id !== item.id))}
                    className="absolute -top-2 -right-2 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-danger opacity-0 group-hover:opacity-100 transition-all shadow-sm"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button 
                onClick={() => setShowAddForm(true)}
                className="w-full py-3 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 text-sm font-medium hover:border-success hover:text-success transition-all flex items-center justify-center gap-2"
              >
                <Plus size={18} />
                <span>Add Recurring Stream</span>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
