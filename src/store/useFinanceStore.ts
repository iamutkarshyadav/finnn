import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Transaction, TransactionType, Role, FinanceState } from '../types/finance';

interface FinanceActions {
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setRole: (role: Role) => void;
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setTypeFilter: (type: 'all' | TransactionType) => void;
  clearFilters: () => void;
  seedInitialData: (initialTransactions: Transaction[]) => void;
  setActiveTab: (tab: string) => void;
  toggleTheme: () => void;
}

const initialState: FinanceState = {
  transactions: [],
  role: 'admin',
  searchQuery: '',
  categoryFilter: 'all',
  typeFilter: 'all',
  theme: 'light',
  activeTab: 'dashboard',
};

export const useFinanceStore = create<FinanceState & FinanceActions>()(
  persist(
    (set) => ({
      ...initialState,

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            ...state.transactions,
            { ...transaction, id: crypto.randomUUID() },
          ],
        })),

      editTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      seedInitialData: (initialTransactions) =>
        set((state) => {
          if (state.transactions.length > 0) return state;
          return { transactions: initialTransactions };
        }),

      setRole: (role) => set({ role }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
      setTypeFilter: (typeFilter) => set({ typeFilter }),
      clearFilters: () => set({ searchQuery: '', categoryFilter: 'all', typeFilter: 'all' }),
      setActiveTab: (activeTab) => set({ activeTab }),
      toggleTheme: () => 
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          document.documentElement.classList.toggle('dark', newTheme === 'dark');
          return { theme: newTheme };
        }),
    }),
    {
      name: 'finance-dashboard-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
