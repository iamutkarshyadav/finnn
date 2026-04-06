export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: TransactionType;
}

export type Role = 'viewer' | 'admin';

export interface FinanceState {
  transactions: Transaction[];
  role: Role;
  searchQuery: string;
  categoryFilter: string;
  typeFilter: 'all' | TransactionType;
  theme: 'light' | 'dark';
  activeTab: string;
}

export interface Insight {
  title: string;
  value: string | number;
  description: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export type Category = 
  | 'Food' 
  | 'Shopping' 
  | 'Transport' 
  | 'Entertainment' 
  | 'Bills' 
  | 'Housing' 
  | 'Salary' 
  | 'Investment' 
  | 'Other';
