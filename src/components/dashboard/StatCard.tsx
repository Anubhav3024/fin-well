import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PrivacyText } from '@/components/PrivacyText';
import { formatPercentage } from '@/data/mockData';
import { useCurrency } from '@/hooks/useCurrency';

interface StatCardProps {
  title: string;
  value: number;
  change?: number;
  prefix?: string;
  suffix?: string;
  icon?: React.ReactNode;
  isCurrency?: boolean;
  isPercentage?: boolean;
  delay?: number;
}

export const StatCard = ({
  title,
  value,
  change,
  icon,
  isCurrency = false,
  isPercentage = false,
  delay = 0,
}: StatCardProps) => {
  const { formatCurrency } = useCurrency();
  
  const formattedValue = isCurrency
    ? formatCurrency(value)
    : isPercentage
    ? formatPercentage(value)
    : value.toLocaleString();

  const getTrendIcon = () => {
    if (change === undefined) return null;
    if (change > 0) return <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />;
    if (change < 0) return <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" />;
    return <Minus className="w-3 h-3 sm:w-4 sm:h-4" />;
  };

  const getTrendColor = () => {
    if (change === undefined) return '';
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-destructive';
    return 'text-muted-foreground';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bento-item overflow-hidden"
    >
      <div className="flex items-start justify-between gap-2 mb-3 sm:mb-4">
        <span className="stat-label text-xs sm:text-sm">{title}</span>
        {icon && (
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-secondary flex items-center justify-center text-primary shrink-0">
            {icon}
          </div>
        )}
      </div>
      <div className="space-y-1 sm:space-y-2 min-w-0">
        <PrivacyText className="stat-value block text-2xl md:text-3xl truncate">{formattedValue}</PrivacyText>
        {change !== undefined && (
          <div className={cn('flex items-center gap-1 text-xs sm:text-sm font-medium min-w-0', getTrendColor())}>
            {getTrendIcon()}
            <span className="truncate">{Math.abs(change)}% from last month</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
