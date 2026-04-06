import { Trash2Icon, Edit3Icon, SearchIcon, XIcon } from 'lucide-react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { Button } from '../ui/Button';
import { Input, Select } from '../ui/FormElements';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/FormElements';
import { format, parseISO } from 'date-fns';
import { cn } from '../../utils/cn';
import type { Transaction } from '../../types/finance';

interface TransactionTableProps {
  onEdit?: (transaction: Transaction) => void;
}

export const TransactionTable = ({ onEdit }: TransactionTableProps) => {
  const { 
    transactions, 
    role, 
    deleteTransaction,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    typeFilter,
    setTypeFilter 
  } = useFinanceStore();

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;
    const matchesType = typeFilter === 'all' || t.type === typeFilter;
    return matchesSearch && matchesCategory && matchesType;
  });

  const categories = Array.from(new Set(transactions.map((t) => t.category)));
  const isFiltered = searchQuery !== '' || categoryFilter !== 'all' || typeFilter !== 'all';

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setTypeFilter('all');
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-xl font-bold">Recent Transactions</CardTitle>
        <div className="flex items-center gap-2">
          {isFiltered && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleClearFilters}
              className="text-muted-foreground hover:text-foreground gap-2"
            >
              <XIcon className="w-4 h-4" />
              Clear Filters
            </Button>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search transactions..." 
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select 
              className="w-[140px]" 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
            <Select 
              className="w-[120px]" 
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </Select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-muted/50 font-medium text-muted-foreground border-y">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((t) => (
                  <tr key={t.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="px-4 py-4 whitespace-nowrap text-muted-foreground">
                      {format(parseISO(t.date), 'MMM d, yyyy')}
                    </td>
                    <td className="px-4 py-4 font-medium">
                      {t.description}
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="secondary" className="capitalize">
                        {t.category}
                      </Badge>
                    </td>
                    <td className={cn(
                      "px-4 py-4 font-bold tabular-nums",
                      t.type === 'income' ? "text-emerald-500" : "text-rose-500"
                    )}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {role === 'admin' ? (
                          <>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-muted-foreground hover:text-primary"
                              onClick={() => onEdit?.(t)}
                            >
                              <Edit3Icon className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={() => handleDelete(t.id)}
                            >
                              <Trash2Icon className="w-4 h-4" />
                            </Button>
                          </>
                        ) : (
                          <div className="text-xs text-muted-foreground italic px-2">Read-only</div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center">
                      <SearchIcon className="w-12 h-12 text-muted-foreground/20 mb-4" />
                      <p className="text-lg font-semibold text-muted-foreground">No transactions found</p>
                      <p className="text-sm text-muted-foreground">Try adjusting your search or filters.</p>
                      <Button variant="outline" className="mt-4" onClick={handleClearFilters}>
                        Reset Filters
                      </Button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};
