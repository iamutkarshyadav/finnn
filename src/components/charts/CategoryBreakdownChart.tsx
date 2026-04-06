import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { useFinanceStore } from '../../store/useFinanceStore';
import { getSpendingByCategory } from '../../utils/financeCalculations';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { PieChartIcon } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f43f5e'];

export const CategoryBreakdownChart = () => {
  const transactions = useFinanceStore((state) => state.transactions);
  const theme = useFinanceStore((state) => state.theme);
  const data = getSpendingByCategory(transactions);

  const isDark = theme === 'dark';

  return (
    <Card className="col-span-1 md:col-span-6">
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px] w-full flex items-center justify-center">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                nameKey="name"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1e293b' : '#ffffff',
                  borderRadius: '8px',
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <EmptyState 
            title="No spending data yet"
            description="Add transactions with categories to see your spending distribution."
            icon={PieChartIcon}
          />
        )}
      </CardContent>
    </Card>
  );
};
