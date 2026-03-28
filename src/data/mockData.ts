import { DashboardData } from '../types';

export const MOCK_DATA: DashboardData = {
  totalBalance: 158690.00,
  monthlyIncome: 5000,
  monthlyExpense: 3200,
  creditScore: 750,
  portfolio: [
    { name: 'Bitcoin', balance: 1312212.00, change: 73, color: '#F7931A' },
    { name: 'Ethereum', balance: 152212.00, change: -22, color: '#627EEA' },
    { name: 'USDT', balance: 63395.00, change: 5, color: '#26A17B' },
  ],
  recentTransactions: [
    { id: '1', type: 'expense', amount: 120, category: 'Food', date: '2024-03-25', description: 'Grocery Store', status: 'completed' },
    { id: '2', type: 'income', amount: 5000, category: 'Salary', date: '2024-03-01', description: 'Monthly Salary', status: 'completed' },
    { id: '3', type: 'expense', amount: 45, category: 'Travel', date: '2024-03-24', description: 'Uber Ride', status: 'completed' },
    { id: '4', type: 'expense', amount: 850, category: 'Bills', date: '2024-03-20', description: 'Electricity Bill', status: 'pending' },
  ],
  loans: [
    { id: '1', name: 'Home Loan', totalAmount: 250000, remainingAmount: 180000, interestRate: 7.5, tenure: 240, startDate: '2022-01-15', emi: 1875 },
    { id: '2', name: 'Car Loan', totalAmount: 35000, remainingAmount: 12000, interestRate: 5.2, tenure: 60, startDate: '2021-06-10', emi: 650 },
  ]
};
