import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HealthScoreProps {
  score: number;
  delay?: number;
}

export const HealthScore = ({ score, delay = 0 }: HealthScoreProps) => {
  const getScoreColor = () => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreLabel = () => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Work';
  };

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bento-item flex flex-col items-center justify-center overflow-hidden"
    >
      <span className="stat-label mb-2 sm:mb-4 text-xs sm:text-sm">Financial Health Score</span>
      
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32">
        {/* Background circle */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
          <circle
            cx="64"
            cy="64"
            r="45"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
            fill="none"
          />
          <motion.circle
            cx="64"
            cy="64"
            r="45"
            stroke="hsl(var(--primary))"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, delay: delay + 0.3, ease: 'easeOut' }}
          />
        </svg>
        
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: delay + 0.8 }}
            className={cn('text-2xl sm:text-2xl md:text-3xl font-bold', getScoreColor())}
          >
            {score}
          </motion.span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: delay + 1 }}
        className="mt-2 sm:mt-4 text-center"
      >
        <span className={cn('font-semibold text-sm sm:text-base', getScoreColor())}>{getScoreLabel()}</span>
        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">
          Based on savings, spending & debt
        </p>
      </motion.div>
    </motion.div>
  );
};
