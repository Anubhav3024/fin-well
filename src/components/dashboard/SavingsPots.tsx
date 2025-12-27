import { motion } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { PrivacyText } from '@/components/PrivacyText';
import { Button } from '@/components/ui/button';
import { mockSavingsPots, calculateProgress } from '@/data/mockData';
import { useCurrency } from '@/hooks/useCurrency';

interface SavingsPotsProps {
  delay?: number;
}

export const SavingsPots = ({ delay = 0 }: SavingsPotsProps) => {
  const { formatCurrency } = useCurrency();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bento-item overflow-hidden flex flex-col h-full"
    >
      <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5 md:mb-6 shrink-0">
        <div className="min-w-0">
          <h3 className="font-semibold text-base sm:text-lg text-foreground">Savings Pots</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">Track your goals</p>
        </div>
        <Button asChild size="sm" variant="ghost" className="gap-1 shrink-0 text-xs sm:text-sm text-primary hover:text-primary">
          <Link to="/savings">
            View All
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </Link>
        </Button>
      </div>

      <div className="space-y-3 sm:space-y-4 flex-1 overflow-y-auto pr-1 sm:pr-2">
        {mockSavingsPots.map((pot, index) => {
          const progress = calculateProgress(pot.currentAmount, pot.targetAmount);
          const isNearComplete = progress >= 90;
          const remaining = pot.targetAmount - pot.currentAmount;

          return (
            <motion.div
              key={pot.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: delay + 0.3 + index * 0.1 }}
              className="p-3 sm:p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <span className="text-xl sm:text-2xl shrink-0">{pot.icon}</span>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground text-sm sm:text-base truncate">{pot.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      <PrivacyText>{formatCurrency(remaining)}</PrivacyText> left
                    </p>
                  </div>
                </div>
                <PrivacyText className="text-xs sm:text-sm font-semibold text-foreground shrink-0">
                  {formatCurrency(pot.currentAmount)}
                </PrivacyText>
              </div>

              <div className="relative h-1.5 sm:h-2 bg-border rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, delay: delay + 0.5 + index * 0.1, ease: 'easeOut' }}
                  className={cn(
                    'absolute inset-y-0 left-0 rounded-full',
                    isNearComplete ? 'bg-success' : 'bg-primary'
                  )}
                />
              </div>

              <div className="flex items-center justify-between mt-1.5 sm:mt-2">
                <span className="text-xs text-muted-foreground">{progress.toFixed(0)}%</span>
                <PrivacyText className="text-xs text-muted-foreground">
                  {formatCurrency(pot.targetAmount)} goal
                </PrivacyText>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
