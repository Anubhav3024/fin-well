import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { mockMonthlySpending, financialMetrics } from '@/data/mockData';
import { useCurrency } from '@/hooks/useCurrency';

interface BudgetTrackerProps {
  delay?: number;
}

export const BudgetTracker = ({ delay = 0 }: BudgetTrackerProps) => {
  const { formatCurrency } = useCurrency();
  
  // Get current month data
  const currentMonth = mockMonthlySpending[mockMonthlySpending.length - 1];
  const spent = financialMetrics.monthlyExpenses;
  const budget = currentMonth.budget;
  const remaining = budget - spent;
  const percentUsed = (spent / budget) * 100;
  
  const isOverBudget = spent > budget;
  const isNearLimit = percentUsed >= 80 && !isOverBudget;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bento-item flex flex-col h-full overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 mb-4 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
            <Target className="w-4 h-4 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground text-sm sm:text-base truncate">Monthly Budget</h3>
        </div>
        <span className="text-xs text-muted-foreground shrink-0">{currentMonth.month} 2025</span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-3 sm:gap-4">
        {/* Budget Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs sm:text-sm gap-2">
            <span className="text-muted-foreground">Spent</span>
            <span className={`font-medium truncate ${isOverBudget ? 'text-destructive' : 'text-foreground'}`}>
              {formatCurrency(spent)}
            </span>
          </div>
          <Progress 
            value={Math.min(percentUsed, 100)} 
            className={`h-2 sm:h-3 ${isOverBudget ? '[&>div]:bg-destructive' : isNearLimit ? '[&>div]:bg-chart-4' : ''}`}
          />
          <div className="flex justify-between text-xs sm:text-sm gap-2">
            <span className="text-muted-foreground">Budget</span>
            <span className="font-medium text-foreground truncate">{formatCurrency(budget)}</span>
          </div>
        </div>

        {/* Remaining Amount */}
        <div className={`p-2 sm:p-2.5 md:p-3 rounded-lg ${isOverBudget ? 'bg-destructive/10' : 'bg-primary/5'}`}>
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs sm:text-xs md:text-sm text-muted-foreground shrink-0">
              {isOverBudget ? 'Over budget' : 'Remaining'}
            </span>
            <span className={`text-sm sm:text-base md:text-lg font-bold truncate ${isOverBudget ? 'text-destructive' : 'text-primary'}`}>
              {isOverBudget ? '-' : ''}{formatCurrency(Math.abs(remaining))}
            </span>
          </div>
        </div>

        {/* Status Message */}
        <p className={`text-xs text-center line-clamp-2 ${isOverBudget ? 'text-destructive' : isNearLimit ? 'text-chart-4' : 'text-muted-foreground'}`}>
          {isOverBudget 
            ? "You've exceeded your monthly budget"
            : isNearLimit 
              ? `${(100 - percentUsed).toFixed(0)}% of budget remaining`
              : `You're on track! ${(100 - percentUsed).toFixed(0)}% of budget remaining`
          }
        </p>
      </div>
    </motion.div>
  );
};
