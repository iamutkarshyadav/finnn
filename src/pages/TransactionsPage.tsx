import { useState } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { TransactionTable } from '../components/transactions/TransactionTable';
import { TransactionForm } from '../components/transactions/TransactionForm';
import { Button } from '../components/ui/Button';
import { PlusIcon } from 'lucide-react';
import type { Transaction } from '../types/finance';

export const TransactionsPage = () => {
  const { role } = useFinanceStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Transactions</h2>
          <p className="text-muted-foreground mt-1">
            Manage and review all your financial records.
          </p>
        </div>
        
        {role === 'admin' && (
          <Button onClick={() => setIsFormOpen(true)} className="gap-2 shadow-lg shadow-primary/20">
            <PlusIcon className="w-4 h-4" />
            Add Transaction
          </Button>
        )}
      </div>

      <TransactionTable onEdit={handleEdit} />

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
