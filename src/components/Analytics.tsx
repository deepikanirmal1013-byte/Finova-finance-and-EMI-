import React from 'react';
import { Card } from './Card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, PieChart as PieIcon } from 'lucide-react';

const expenseData = [
  { category: 'Food', amount: 800, color: '#4F46E5' },
  { category: 'Travel', amount: 450, color: '#F59E0B' },
  { category: 'Bills', amount: 1200, color: '#EF4444' },
  { category: 'Shopping', amount: 600, color: '#22C55E' },
  { category: 'Health', amount: 150, color: '#6366F1' },
];

const cashFlowData = [
  { month: 'Jan', income: 4500, expense: 3000 },
  { month: 'Feb', income: 5200, expense: 3200 },
  { month: 'Mar', income: 4800, expense: 3500 },
  { month: 'Apr', income: 6100, expense: 4000 },
  { month: 'May', income: 5500, expense: 3800 },
  { month: 'Jun', income: 5900, expense: 4200 },
];

export const Analytics: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-sm md:text-base text-slate-500">Deep dive into your financial habits and trends</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary text-white border-none">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-primary-foreground/70 text-sm">Total Savings</p>
              <h3 className="text-2xl font-bold">$42,500.00</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-primary-foreground/80">
            <TrendingUp size={16} />
            <span>+12.5% from last month</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-success/10 text-success rounded-2xl">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-slate-500 text-sm">Savings Rate</p>
              <h3 className="text-2xl font-bold">35.4%</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-success">
            <TrendingUp size={16} />
            <span>On track for your goal</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-danger/10 text-danger rounded-2xl">
              <TrendingDown size={24} />
            </div>
            <div>
              <p className="text-slate-500 text-sm">Burn Rate</p>
              <h3 className="text-2xl font-bold">$3,200/mo</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-danger">
            <TrendingUp size={16} />
            <span>+5% higher than average</span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Expense Breakdown" subtitle="Spending by category">
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expenseData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="category" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94A3B8' }}
                  width={80}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="amount" radius={[0, 8, 8, 0]} barSize={20}>
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Cash Flow" subtitle="Income vs Expenses over time">
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#94A3B8' }}
                  dy={10}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="income" stroke="#22C55E" strokeWidth={3} dot={{ r: 4, fill: '#22C55E' }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="expense" stroke="#EF4444" strokeWidth={3} dot={{ r: 4, fill: '#EF4444' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
