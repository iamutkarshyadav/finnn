import React, { useState, useEffect } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { Button } from '../ui/Button';
import { Input, Select } from '../ui/FormElements';
import { XIcon } from 'lucide-react';
import type { Transaction, TransactionType } from '../../types/finance';

interface TransactionFormProps {
  onClose: () => void;
  initialData?: Transaction | null;
  mode?: 'create' | 'edit';
}

export const TransactionForm = ({ onClose, initialData, mode = 'create' }: TransactionFormProps) => {
  const { addTransaction, editTransaction } = useFinanceStore();
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '' as string | number,
    category: 'Food',
    type: 'expense' as TransactionType,
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (mode === 'edit' && initialData) {
      setFormData({
        description: initialData.description,
        amount: initialData.amount,
        category: initialData.category,
        type: initialData.type,
        date: initialData.date,
      });
    }
  }, [mode, initialData]);

  const categories = ['Food', 'Shopping', 'Transport', 'Entertainment', 'Bills', 'Housing', 'Salary', 'Investment', 'Other'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      description: formData.description,
      amount: typeof formData.amount === 'string' ? parseFloat(formData.amount) : formData.amount,
      category: formData.category,
      type: formData.type,
      date: formData.date,
    };

    if (mode === 'edit' && initialData?.id) {
      editTransaction(initialData.id, data);
    } else {
      addTransaction(data);
    }
    
    // Reset form and close
    setFormData({
      description: '',
      amount: '',
      category: 'Food',
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-card border rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-xl font-bold">
            {mode === 'edit' ? 'Edit Transaction' : 'Add Transaction'}
          </h3>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <XIcon className="w-5 h-5" />
          </Button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Input 
              required
              placeholder="e.g. Starbucks Coffee"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Amount ($)</label>
              <Input 
                required
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Date</label>
              <Input 
                required
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <Select 
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Select 
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </div>
          </div>
          
          <div className="pt-4 flex gap-3">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {mode === 'edit' ? 'Save Changes' : 'Add Transaction'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
