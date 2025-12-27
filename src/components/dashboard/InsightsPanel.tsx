import { motion } from 'framer-motion';
import { Lightbulb, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCurrency } from '@/hooks/useCurrency';

interface InsightsPanelProps {
  delay?: number;
}

export const InsightsPanel = ({ delay = 0 }: InsightsPanelProps) => {
  const { formatCurrency } = useCurrency();
  
  const insights = [
    {
      type: 'warning',
      icon: TrendingUp,
      title: 'Spending Alert',
      message: 'You spent 12% more on food this month compared to last month.',
      color: 'warning',
    },
    {
      type: 'success',
      icon: TrendingDown,
      title: 'Great Savings!',
      message: 'Your transport costs dropped by 23%. Keep it up!',
      color: 'success',
    },
    {
      type: 'info',
      icon: Lightbulb,
      title: 'Tip',
      message: `Automating ${formatCurrency(200)}/month to savings could grow to ${formatCurrency(12800)} in 5 years.`,
      color: 'primary',
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'success':
        return 'bg-success/10 text-success border-success/20';
      case 'primary':
      default:
        return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bento-item h-full overflow-hidden"
    >
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
          <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-base sm:text-lg text-foreground">Smart Insights</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">AI-powered recommendations</p>
        </div>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: delay + 0.3 + index * 0.1 }}
            className={cn(
              'p-3 sm:p-4 rounded-xl border',
              getColorClasses(insight.color)
            )}
          >
            <div className="flex items-start gap-2 sm:gap-3">
              <insight.icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-medium text-foreground text-sm sm:text-base">{insight.title}</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">{insight.message}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
