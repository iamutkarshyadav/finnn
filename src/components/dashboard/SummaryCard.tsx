import { ArrowDownIcon, ArrowUpIcon, type LucideIcon } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { cn } from '../../utils/cn';

interface SummaryCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    type: 'up' | 'down' | 'neutral';
  };
  className?: string;
  iconClassName?: string;
}

export const SummaryCard = ({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  className,
  iconClassName 
}: SummaryCardProps) => {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {title}
            </p>
            <h3 className="text-2xl font-bold mt-1 tabular-nums">{value}</h3>
            
            {trend && (
              <div className="flex items-center gap-1 mt-2">
                {trend.type === 'up' && <ArrowUpIcon className="w-4 h-4 text-emerald-500" />}
                {trend.type === 'down' && <ArrowDownIcon className="w-4 h-4 text-rose-500" />}
                <span className={cn(
                  "text-sm font-medium",
                  trend.type === 'up' && "text-emerald-500",
                  trend.type === 'down' && "text-rose-500",
                  trend.type === 'neutral' && "text-muted-foreground"
                )}>
                  {trend.value}
                </span>
                <span className="text-xs text-muted-foreground ml-1">vs last month</span>
              </div>
            )}
          </div>
          
          <div className={cn(
            "p-3 rounded-xl bg-primary/10 text-primary",
            iconClassName
          )}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
