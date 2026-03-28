import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './Card';
import { MOCK_DATA } from '../data/mockData';
import { 
  Plus, 
  Wallet, 
  PieChart as PieIcon, 
  ArrowDownRight, 
  Calendar, 
  Repeat,
  Utensils,
  Car,
  Zap,
  ShoppingBag,
  HeartPulse,
  MoreVertical,
  Trash2,
  Edit2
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

const expenseCategories = [
  { name: 'Food', amount: 800, color: '#4F46E5', icon: Utensils },
  { name: 'Travel', amount: 450, color: '#F59E0B', icon: Car },
  { name: 'Bills', amount: 1200, color: '#EF4444', icon: Zap },
  { name: 'Shopping', amount: 600, color: '#22C55E', icon: ShoppingBag },
  { name: 'Health', amount: 150, color: '#6366F1', icon: HeartPulse },
];

const recurringExpenses = [
  { id: '1', name: 'Netflix Subscription', amount: 15.99, date: 'Every 15th', category: 'Entertainment' },
  { id: '2', name: 'Gym Membership', amount: 45.00, date: 'Every 1st', category: 'Health' },
  { id: '3', name: 'Internet Bill', amount: 60.00, date: 'Every 10th', category: 'Bills' },
];

export const ExpenseManagement: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [expenses, setExpenses] = useState(MOCK_DATA.recentTransactions.filter(t => t.type === 'expense'));
  const [recurringItems, setRecurringItems] = useState(recurringExpenses);
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    isRecurring: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newExpense = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'expense' as const,
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: formData.date,
      description: formData.description,
      status: 'completed' as const
    };

    setExpenses([newExpense, ...expenses]);
    
    if (formData.isRecurring) {
      setRecurringItems([{
        id: Math.random().toString(36).substr(2, 9),
        name: formData.description,
        amount: parseFloat(formData.amount),
        date: 'Every ' + new Date(formData.date).getDate() + 'th',
        category: formData.category
      }, ...recurringItems]);
    }

    setShowAddForm(false);
    setFormData({
      description: '',
      amount: '',
      category: 'Food',
      date: new Date().toISOString().split('T')[0],
      isRecurring: false
    });
  };

  const totalMonthlyExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const monthlyBudget = 5000;
  const budgetUsedPercent = Math.min(100, Math.round((totalMonthlyExpense / monthlyBudget) * 100));
  
  const categoryTotals = expenses.reduce((acc: any, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const dynamicExpenseCategories = expenseCategories.map(cat => ({
    ...cat,
    amount: categoryTotals[cat.name] || 0
  })).filter(cat => cat.amount > 0);

  const highestCategory = dynamicExpenseCategories.sort((a, b) => b.amount - a.amount)[0]?.name || 'None';
  const highestCategoryPercent = totalMonthlyExpense > 0 
    ? Math.round(((dynamicExpenseCategories.sort((a, b) => b.amount - a.amount)[0]?.amount || 0) / totalMonthlyExpense) * 100) 
    : 0;

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Expense Management</h1>
          <p className="text-sm md:text-base text-slate-500">Track, categorize and manage your spending</p>
        </div>
        {!showAddForm && (
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-semibold shadow-lg shadow-primary/30 hover:scale-105 transition-transform w-full sm:w-auto"
          >
            <Plus size={20} />
            <span>Add Expense</span>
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
              title="New Expense" 
              subtitle="Fill in the details below"
              className="border-2 border-primary/20 shadow-2xl mb-8"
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
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
                    <input 
                      type="text" 
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="e.g. Starbucks Coffee" 
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/50 transition-all" 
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
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/50 transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Category</label>
                      <select 
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/50 transition-all"
                      >
                        <option>Food</option>
                        <option>Travel</option>
                        <option>Bills</option>
                        <option>Shopping</option>
                        <option>Health</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Date</label>
                    <input 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/50 transition-all" 
                    />
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <input 
                      type="checkbox" 
                      id="recurring-form" 
                      checked={formData.isRecurring}
                      onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                      className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" 
                    />
                    <label htmlFor="recurring-form" className="text-sm font-medium text-slate-600 dark:text-slate-400 cursor-pointer">Mark as recurring expense</label>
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
                    className="flex-1 py-3 px-4 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all"
                  >
                    Save Expense
                  </button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Expense Overview */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-primary to-indigo-600 text-white border-none shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Wallet size={24} />
                </div>
                <span className="text-sm font-medium opacity-80">Monthly Budget</span>
              </div>
              <h3 className="text-3xl font-bold mb-2">${monthlyBudget.toLocaleString()}</h3>
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mt-4">
                <div className="h-full bg-white" style={{ width: `${budgetUsedPercent}%` }}></div>
              </div>
              <p className="text-xs mt-2 opacity-80">{budgetUsedPercent}% of budget used (${totalMonthlyExpense.toLocaleString()} spent)</p>
            </Card>

            <Card className="flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-danger/10 text-danger rounded-xl">
                  <ArrowDownRight size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Highest Category</p>
                  <h4 className="text-xl font-bold">{highestCategory}</h4>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2">{highestCategory} accounts for {highestCategoryPercent}% of your total spending this month.</p>
            </Card>
          </div>

          <Card title="Spending Trends" subtitle="Daily expenses this week">
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { day: 'Mon', amount: 120 },
                  { day: 'Tue', amount: 80 },
                  { day: 'Wed', amount: 250 },
                  { day: 'Thu', amount: 150 },
                  { day: 'Fri', amount: 300 },
                  { day: 'Sat', amount: 450 },
                  { day: 'Sun', amount: totalMonthlyExpense / 10 }, // Mocking some trend
                ]}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#94A3B8' }}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="amount" fill="#4F46E5" radius={[6, 6, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Recent Expenses" subtitle="Your latest spending activities">
            <div className="space-y-4">
              {expenses.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 group transition-all hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center text-slate-500 shadow-sm">
                      <ShoppingBag size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{tx.description}</p>
                      <p className="text-xs text-slate-500">{tx.date} • {tx.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold text-slate-900 dark:text-white">-${tx.amount.toLocaleString()}</p>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => setExpenses(expenses.filter(e => e.id !== tx.id))}
                        className="p-1.5 text-slate-400 hover:text-danger opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-primary opacity-0 group-hover:opacity-100 transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {expenses.length === 0 && (
                <div className="text-center py-10 text-slate-400">
                  <p>No expense records found.</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Categories & Recurring */}
        <div className="space-y-8">
          <Card title="Categories" subtitle="Spending distribution">
            <div className="h-[200px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dynamicExpenseCategories}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="amount"
                  >
                    {dynamicExpenseCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <PieIcon size={24} className="text-slate-300 mb-1" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Total</span>
              </div>
            </div>
            
            <div className="mt-6 space-y-3">
              {dynamicExpenseCategories.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{cat.name}</span>
                  </div>
                  <span className="text-sm font-bold">${cat.amount.toLocaleString()}</span>
                </div>
              ))}
              {dynamicExpenseCategories.length === 0 && (
                <p className="text-center text-xs text-slate-400">Add expenses to see distribution</p>
              )}
            </div>
          </Card>

          <Card title="Recurring Expenses" subtitle="Monthly subscriptions & bills">
            <div className="space-y-4">
              {recurringItems.map((item) => (
                <div key={item.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 group relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-primary/10 text-primary rounded-lg">
                        <Repeat size={16} />
                      </div>
                      <p className="font-semibold text-sm">{item.name}</p>
                    </div>
                    <p className="font-bold text-primary">${item.amount.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{item.category}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {item.date}</span>
                  </div>
                  <button 
                    onClick={() => setRecurringItems(recurringItems.filter(r => r.id !== item.id))}
                    className="absolute -top-2 -right-2 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-danger opacity-0 group-hover:opacity-100 transition-all shadow-sm"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button 
                onClick={() => setShowAddForm(true)}
                className="w-full py-3 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 text-sm font-medium hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2"
              >
                <Plus size={18} />
                <span>Add Recurring</span>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
