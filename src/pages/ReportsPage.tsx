import { BalanceTrendChart } from '../components/charts/BalanceTrendChart';
import { CategoryBreakdownChart } from '../components/charts/CategoryBreakdownChart';
import { InsightsPanel } from '../components/insights/InsightsPanel';

export const ReportsPage = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Reports & Analytics</h2>
        <p className="text-muted-foreground mt-1">
          Deep dive into your financial patterns and trends.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-12">
          <BalanceTrendChart />
        </div>
        <div className="lg:col-span-6">
          <CategoryBreakdownChart />
        </div>
        <div className="lg:col-span-6">
          <InsightsPanel />
        </div>
      </div>
    </div>
  );
};
