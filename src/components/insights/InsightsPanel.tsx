import { type LucideIcon, TrendingUpIcon, TrendingDownIcon, DollarSignIcon, TagIcon } from 'lucide-react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { getInsights } from '../../utils/financeCalculations';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { cn } from '../../utils/cn';

const getIcon = (title: string): LucideIcon => {
  switch (title) {
    case 'Top Category': return TagIcon;
    case 'Monthly Spending': return DollarSignIcon;
    case 'Average Expense': return TrendingUpIcon;
    case 'Largest Purchase': return TrendingDownIcon;
    default: return TagIcon;
  }
};

export const InsightsPanel = () => {
  const transactions = useFinanceStore((state) => state.transactions);
  const insights = getInsights(transactions);

  if (insights.length === 0) {
    return (
      <Card className="col-span-1 md:col-span-6">
        <CardHeader>
          <CardTitle>Insights</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
          <TrendingUpIcon className="w-12 h-12 text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground font-medium">No insights available yet.</p>
          <p className="text-sm text-muted-foreground">Add more transactions to see trends and summaries.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="col-span-1 md:col-span-6">
      <CardHeader>
        <CardTitle>Dynamic Insights</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {insights.map((insight, index) => {
            const Icon = getIcon(insight.title);
            return (
              <div 
                key={index} 
                className="p-4 rounded-xl border bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-background shadow-sm">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm font-semibold">{insight.title}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold">{insight.value}</span>
                  {insight.trendValue && (
                    <span className={cn(
                      "text-xs font-medium px-1.5 py-0.5 rounded-full capitalize",
                      insight.trend === 'up' ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"
                    )}>
                      {insight.trend === 'up' ? '↑' : '↓'} {insight.trendValue}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                  {insight.description}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
