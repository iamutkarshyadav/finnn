import { useEffect, useState } from 'react';
import { 
  TrendingUpIcon, 
  TrendingDownIcon, 
  WalletIcon,
  PlusIcon
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { 
  calculateBalance, 
  calculateIncome, 
  calculateExpenses 
} from '../utils/financeCalculations';
import { SummaryCard } from '../components/dashboard/SummaryCard';
import { BalanceTrendChart } from '../components/charts/BalanceTrendChart';
import { CategoryBreakdownChart } from '../components/charts/CategoryBreakdownChart';
import { InsightsPanel } from '../components/insights/InsightsPanel';
import { TransactionTable } from '../components/transactions/TransactionTable';
import { TransactionForm } from '../components/transactions/TransactionForm';
import { Button } from '../components/ui/Button';
import { mockTransactions } from '../data/mockTransactions';
import type { Transaction } from '../types/finance';

export const Dashboard = () => {
  const { transactions, role, seedInitialData } = useFinanceStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // Seed initial data if empty - improved robust seeding
  useEffect(() => {
    seedInitialData(mockTransactions);
  }, [seedInitialData]);

  const totalBalance = calculateBalance(transactions);
  const totalIncome = calculateIncome(transactions);
  const totalExpenses = calculateExpenses(transactions);

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTransaction(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
          <p className="text-muted-foreground mt-1">
            Track your spending, income and financial health.
          </p>
        </div>
        
        {role === 'admin' && (
          <Button onClick={() => setIsFormOpen(true)} className="gap-2 shadow-lg shadow-primary/20">
            <PlusIcon className="w-4 h-4" />
            Add Transaction
          </Button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard 
          title="Total Balance" 
          value={`$${totalBalance.toLocaleString()}`}
          icon={WalletIcon}
          trend={{ value: '2.5%', type: 'up' }}
          className="md:col-span-1"
        />
        <SummaryCard 
          title="Total Income" 
          value={`$${totalIncome.toLocaleString()}`}
          icon={TrendingUpIcon}
          trend={{ value: '12%', type: 'up' }}
          iconClassName="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
          className="md:col-span-1"
        />
        <SummaryCard 
          title="Total Expenses" 
          value={`$${totalExpenses.toLocaleString()}`}
          icon={TrendingDownIcon}
          trend={{ value: '8%', type: 'down' }}
          iconClassName="bg-rose-100 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400"
          className="md:col-span-1"
        />
      </div>

      {/* Charts & Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6">
          <BalanceTrendChart />
        </div>
        <div className="lg:col-span-6">
          <CategoryBreakdownChart />
        </div>
        <div className="lg:col-span-6">
          <InsightsPanel />
        </div>
        <div className="lg:col-span-6 hidden lg:block">
           <div className="p-8 rounded-2xl border border-dashed border-muted-foreground/20 bg-muted/5 flex flex-col items-center justify-center text-center h-full">
              <PlusIcon className="w-8 h-8 text-muted-foreground/20 mb-2" />
              <p className="text-sm font-medium text-muted-foreground/40">Custom Widget Slot</p>
           </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="mt-8">
        <TransactionTable onEdit={handleEdit} />
      </div>

      {/* Add/Edit Transaction Modal */}
      {isFormOpen && (
        <TransactionForm 
          onClose={handleCloseForm} 
          initialData={editingTransaction}
          mode={editingTransaction ? 'edit' : 'create'}
        />
      )}
    </div>
  );
};
