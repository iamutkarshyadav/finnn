import type { Transaction, Insight } from '../types/finance';
import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval, subMonths } from 'date-fns';

export const calculateBalance = (transactions: Transaction[]): number => {
  return transactions.reduce((acc, t) => {
    return t.type === 'income' ? acc + t.amount : acc - t.amount;
  }, 0);
};

export const calculateIncome = (transactions: Transaction[]): number => {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
};

export const calculateExpenses = (transactions: Transaction[]): number => {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
};

export const getSpendingByCategory = (transactions: Transaction[]) => {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const categories: Record<string, number> = {};

  expenses.forEach((t) => {
    categories[t.category] = (categories[t.category] || 0) + t.amount;
  });

  return Object.entries(categories).map(([name, value]) => ({
    name,
    value,
  }));
};

export const getMonthlyTrend = (transactions: Transaction[]) => {
  const last6Months = Array.from({ length: 6 }, (_, i) => {
    const date = subMonths(new Date(), i);
    return format(date, 'MMM yyyy');
  }).reverse();

  return last6Months.map((month) => {
    const monthTransactions = transactions.filter(
      (t) => format(parseISO(t.date), 'MMM yyyy') === month
    );

    return {
      month,
      income: monthTransactions
        .filter((t) => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0),
      expenses: monthTransactions
        .filter((t) => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0),
      balance: calculateBalance(monthTransactions),
    };
  });
};

export const getInsights = (transactions: Transaction[]): Insight[] => {
  if (transactions.length === 0) return [];

  const expenses = transactions.filter((t) => t.type === 'expense');
  if (expenses.length === 0) return [];

  // 1. Highest Spending Category
  const byCategory = getSpendingByCategory(transactions);
  const highestCategory = byCategory.sort((a, b) => b.value - a.value)[0];

  // 2. Total monthly expenses comparison
  const now = new Date();
  const thisMonthInterval = { start: startOfMonth(now), end: endOfMonth(now) };
  const lastMonthInterval = { 
    start: startOfMonth(subMonths(now, 1)), 
    end: endOfMonth(subMonths(now, 1)) 
  };

  const thisMonthExpenses = expenses
    .filter((t) => isWithinInterval(parseISO(t.date), thisMonthInterval))
    .reduce((acc, t) => acc + t.amount, 0);

  const lastMonthExpenses = expenses
    .filter((t) => isWithinInterval(parseISO(t.date), lastMonthInterval))
    .reduce((acc, t) => acc + t.amount, 0);

  const expenseDiff = thisMonthExpenses - lastMonthExpenses;
  const expenseTrend = expenseDiff > 0 ? 'up' : 'down';
  const expenseTrendPct = lastMonthExpenses 
    ? Math.abs((expenseDiff / lastMonthExpenses) * 100).toFixed(1) 
    : '0';

  // 3. Average transaction value
  const avgValue = calculateExpenses(transactions) / expenses.length;

  // 4. Largest transaction
  const largestTransaction = [...expenses].sort((a, b) => b.amount - a.amount)[0];

  return [
    {
      title: 'Top Category',
      value: highestCategory.name,
      description: `You spent ${((highestCategory.value / calculateExpenses(transactions)) * 100).toFixed(1)}% of your budget on ${highestCategory.name}.`,
      trend: 'neutral',
    },
    {
      title: 'Monthly Spending',
      value: `$${thisMonthExpenses.toLocaleString()}`,
      description: `${expenseTrend === 'up' ? 'Increased' : 'Decreased'} by ${expenseTrendPct}% compared to last month.`,
      trend: expenseTrend as 'up' | 'down',
      trendValue: `${expenseTrendPct}%`,
    },
    {
      title: 'Average Expense',
      value: `$${avgValue.toFixed(2)}`,
      description: 'The average amount spent per transaction this period.',
    },
    {
      title: 'Largest Purchase',
      value: `$${largestTransaction.amount.toLocaleString()}`,
      description: `Your biggest expense was "${largestTransaction.description}" on ${format(parseISO(largestTransaction.date), 'MMM d')}.`,
    }
  ];
};
