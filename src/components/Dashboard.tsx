import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Card } from './Card';
import { MOCK_DATA } from '../data/mockData';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Plus, CreditCard, TrendingUp, TrendingDown, Download } from 'lucide-react';
import { cn } from '../utils/cn';

const chartData = [
  { name: 'May 12', current: 1200000, past: 1000000 },
  { name: 'May 13', current: 1400000, past: 1100000 },
  { name: 'May 14', current: 1300000, past: 1200000 },
  { name: 'May 15', current: 1586900, past: 1300000 },
  { name: 'May 16', current: 1500000, past: 1400000 },
  { name: 'May 17', current: 1600000, past: 1450000 },
  { name: 'May 18', current: 1700000, past: 1500000 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm md:text-base text-slate-500">A bird eye view on your portfolio</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl font-semibold shadow-sm hover:bg-slate-50 transition-all w-full sm:w-auto">
          <Plus size={18} />
          <span className="text-sm">Explore More</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Quick Stats */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Quick Stats About Your Portfolio</h2>
            <button className="text-primary text-sm font-bold flex items-center gap-1">
              <Plus size={16} />
              Explore More
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Bitcoin', balance: 1312212, change: 73, color: '#F59E0B' },
              { name: 'Ethereum', balance: 152212, change: 22, color: '#EF4444' },
              { name: 'USDT', balance: 63395, change: 5, color: '#22C55E' },
            ].map((item) => (
              <Card key={item.name} className="relative overflow-hidden group border-none shadow-sm bg-white dark:bg-slate-900">
                <div className="flex flex-col items-center text-center">
                  <span className="text-sm font-bold text-slate-900 dark:text-white mb-1">{item.name} Balance</span>
                  <div className="flex items-center gap-1 text-xs font-bold mb-4" style={{ color: item.color }}>
                    {item.change}% {item.change > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  </div>
                  
                  <div className="w-24 h-24 mb-4 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[{ value: item.change }, { value: 100 - item.change }]}
                          innerRadius={30}
                          outerRadius={40}
                          paddingAngle={0}
                          dataKey="value"
                          startAngle={90}
                          endAngle={-270}
                          stroke="none"
                        >
                          <Cell fill={item.color} />
                          <Cell fill="#F1F5F9" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: item.color }}></div>
                    </div>
                  </div>

                  <h4 className="text-xl font-black text-slate-900 dark:text-white">${item.balance.toLocaleString()}.00</h4>
                  <button className="mt-4 text-[10px] font-bold text-slate-400 hover:text-primary transition-colors uppercase tracking-widest">View More</button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Cards & Balance */}
        <div className="lg:col-span-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Cards & Balance</h2>
            <button className="text-primary text-sm font-bold flex items-center gap-1">
              <Plus size={16} />
              Explore More
            </button>
          </div>
          
          <Card className="bg-gradient-to-br from-orange-100 to-orange-50 dark:from-slate-800 dark:to-slate-900 border-none shadow-sm relative overflow-hidden h-[240px]">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <CreditCard size={100} className="rotate-12" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-200/30 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="mb-6">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Balance</p>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">$1,465,297.00</h3>
              </div>
              
              <div className="mt-auto">
                <p className="text-base font-black text-slate-900 dark:text-white mb-1">AR Shakir</p>
                <div className="flex justify-between items-end">
                  <p className="text-slate-600 dark:text-slate-400 font-mono text-sm tracking-widest">4902 4390 5230 3300</p>
                  <p className="text-[10px] font-bold text-slate-900 dark:text-white">12/2025</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Chart & Currencies */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <Card 
            className="border-none shadow-sm bg-white dark:bg-slate-900" 
            title="Current balance" 
            subtitle="Total summary in Month"
            action={
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-900 dark:bg-white"></div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Current</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-orange-400"></div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Past</span>
                </div>
                <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                  <Download size={18} className="text-slate-400" />
                </button>
              </div>
            }
          >
            <div className="mt-2 mb-6">
              <h3 className="text-3xl font-black text-slate-900 dark:text-white">$ 1,58,690.00</h3>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0F172A" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#0F172A" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPast" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FB923C" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#FB923C" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="0" vertical={false} stroke="#F1F5F9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      borderRadius: '12px', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="current" 
                    stroke="#0F172A" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorCurrent)" 
                    dot={{ r: 4, fill: '#0F172A', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6, fill: '#0F172A', strokeWidth: 2, stroke: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="past" 
                    stroke="#FB923C" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorPast)" 
                    dot={{ r: 4, fill: '#FB923C', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6, fill: '#FB923C', strokeWidth: 2, stroke: '#fff' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {[
            { label: 'USDT', value: '1.46m', change: '13%', color: '#F59E0B', icon: 'U' },
            { label: 'Euro', value: '2.12m', change: '24%', color: '#EF4444', icon: 'E' },
            { label: 'Pound', value: '0.00', change: '0%', color: '#4F46E5', icon: 'P' },
            { label: 'Yen', value: '0.00', change: '33%', color: '#22C55E', icon: 'Y' },
          ].map((curr) => (
            <Card key={curr.label} className="p-4 flex flex-col justify-between h-[140px] border-none shadow-sm bg-white dark:bg-slate-900 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
                 <CreditCard size={60} />
              </div>
              <div className="flex justify-between items-start relative z-10">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm" style={{ backgroundColor: curr.color }}>
                   <span className="font-black text-xs">{curr.icon}</span>
                </div>
                <button className="w-6 h-6 rounded-full border border-slate-100 flex items-center justify-center text-slate-300 hover:text-primary transition-colors">
                   <Plus size={14} />
                </button>
              </div>
              <div className="relative z-10">
                <div className="flex items-baseline gap-2">
                  <h5 className="text-xl font-black text-slate-900 dark:text-white">{curr.value}</h5>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{curr.label}</span>
                </div>
                <p className="text-[10px] font-bold text-slate-400 mt-1">{curr.change} increase in 30 days</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
