export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  description: string;
  status: 'completed' | 'pending';
}

export interface Loan {
  id: string;
  name: string;
  totalAmount: number;
  remainingAmount: number;
  interestRate: number;
  tenure: number; // in months
  startDate: string;
  emi: number;
}

export interface PortfolioItem {
  name: string;
  balance: number;
  change: number;
  color: string;
}

export interface DashboardData {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  creditScore: number;
  portfolio: PortfolioItem[];
  recentTransactions: Transaction[];
  loans: Loan[];
}
