import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './Card';
import { MOCK_DATA } from '../data/mockData';
import { Plus, Calculator, Calendar, ArrowRight, AlertCircle, Trash2 } from 'lucide-react';
import { cn } from '../utils/cn';

export const LoanManagement: React.FC = () => {
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [loans, setLoans] = useState(MOCK_DATA.loans);
  const [loanAmount, setLoanAmount] = useState(50000);
  const [interestRate, setInterestRate] = useState(5);
  const [tenure, setTenure] = useState(12);

  const [formData, setFormData] = useState({
    name: '',
    amount: '50000',
    interest: '5',
    tenure: '12',
    startDate: new Date().toISOString().split('T')[0]
  });

  const monthlyInterest = interestRate / 100 / 12;
  const emi = loanAmount * monthlyInterest * (Math.pow(1 + monthlyInterest, tenure) / (Math.pow(1 + monthlyInterest, tenure) - 1));

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(formData.amount);
    const rate = parseFloat(formData.interest);
    const months = parseInt(formData.tenure);
    const mInterest = rate / 100 / 12;
    const calculatedEmi = amount * mInterest * (Math.pow(1 + mInterest, months) / (Math.pow(1 + mInterest, months) - 1));

    const newLoan = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      totalAmount: amount,
      remainingAmount: amount,
      emi: Math.round(calculatedEmi),
      startDate: formData.startDate,
      interestRate: rate,
      tenure: months
    };

    setLoans([...loans, newLoan]);
    setShowApplyForm(false);
    setFormData({
      name: '',
      amount: '50000',
      interest: '5',
      tenure: '12',
      startDate: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Loan Management</h1>
          <p className="text-sm md:text-base text-slate-500">Track and manage your active loans and EMIs</p>
        </div>
        {!showApplyForm && (
          <button 
            onClick={() => setShowApplyForm(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-semibold shadow-lg shadow-primary/30 hover:scale-105 transition-transform w-full sm:w-auto"
          >
            <Plus size={20} />
            <span>Apply for Loan</span>
          </button>
        )}
      </div>

      <AnimatePresence>
        {showApplyForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <Card 
              title="Loan Application" 
              subtitle="Submit your loan details"
              className="border-2 border-primary/20 shadow-2xl mb-8"
              action={
                <button 
                  onClick={() => setShowApplyForm(false)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-400"
                >
                  <Plus size={24} className="rotate-45" />
                </button>
              }
            >
              <form onSubmit={handleApply} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Loan Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Home Renovation Loan" 
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/50 transition-all" 
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Amount ($)</label>
                      <input 
                        type="number" 
                        required
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/50 transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Rate (%)</label>
                      <input 
                        type="number" 
                        required
                        step="0.1"
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/50 transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Months</label>
                      <input 
                        type="number" 
                        required
                        value={formData.tenure}
                        onChange={(e) => setFormData({ ...formData, tenure: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/50 transition-all" 
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowApplyForm(false)}
                    className="flex-1 py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 px-4 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* EMI Calculator */}
        <Card title="EMI Calculator" subtitle="Estimate your monthly payments" className="lg:col-span-1">
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-2">Loan Amount ($)</label>
              <input 
                type="range" 
                min="1000" 
                max="500000" 
                step="1000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between mt-2 text-lg font-bold text-primary">
                <span>$1,000</span>
                <span>${loanAmount.toLocaleString()}</span>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-2">Interest Rate (%)</label>
              <input 
                type="range" 
                min="1" 
                max="20" 
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between mt-2 text-lg font-bold text-primary">
                <span>1%</span>
                <span>{interestRate}%</span>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-2">Tenure (Months)</label>
              <input 
                type="range" 
                min="6" 
                max="360" 
                step="6"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between mt-2 text-lg font-bold text-primary">
                <span>6m</span>
                <span>{tenure}m</span>
              </div>
            </div>

            <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 text-center">
              <p className="text-sm text-slate-500 mb-1">Estimated Monthly EMI</p>
              <h2 className="text-4xl font-bold text-primary">${emi.toFixed(2)}</h2>
            </div>
          </div>
        </Card>

        {/* Active Loans */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loans.map((loan) => (
              <Card key={loan.id} className="relative overflow-hidden group">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-xl">
                    <Calculator size={24} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-success/10 text-success text-xs font-bold rounded-full">Active</span>
                    <button 
                      onClick={() => setLoans(loans.filter(l => l.id !== loan.id))}
                      className="p-1.5 text-slate-400 hover:text-danger opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-1">{loan.name}</h4>
                <p className="text-sm text-slate-500 mb-6">Started on {loan.startDate}</p>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-500">Repayment Progress</span>
                      <span className="font-bold">{Math.round(((loan.totalAmount - loan.remainingAmount) / loan.totalAmount) * 100)}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary" 
                        style={{ width: `${((loan.totalAmount - loan.remainingAmount) / loan.totalAmount) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Remaining</p>
                      <p className="font-bold">${loan.remainingAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Monthly EMI</p>
                      <p className="font-bold text-primary">${loan.emi.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            {loans.length === 0 && (
              <div className="md:col-span-2 text-center py-20 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                <p className="text-slate-400">No active loans found.</p>
              </div>
            )}
          </div>

          <Card title="Upcoming Payments" subtitle="Don't miss your next EMI">
            <div className="space-y-4">
              {[
                { name: 'Home Loan EMI', date: 'April 05, 2024', amount: 1875, status: 'upcoming' },
                { name: 'Car Loan EMI', date: 'April 10, 2024', amount: 650, status: 'upcoming' },
                { name: 'Personal Loan EMI', date: 'March 28, 2024', amount: 320, status: 'overdue' },
              ].map((payment, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-3 rounded-xl",
                      payment.status === 'overdue' ? "bg-danger/10 text-danger" : "bg-primary/10 text-primary"
                    )}>
                      {payment.status === 'overdue' ? <AlertCircle size={20} /> : <Calendar size={20} />}
                    </div>
                    <div>
                      <p className="font-semibold">{payment.name}</p>
                      <p className="text-xs text-slate-500">{payment.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${payment.amount}</p>
                    <button className="text-xs font-bold text-primary hover:underline flex items-center gap-1 mt-1">
                      Pay Now <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
