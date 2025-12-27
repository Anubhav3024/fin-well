import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { mockMonthlySpending } from '@/data/mockData';
import { useCurrency } from '@/hooks/useCurrency';

interface SpendingTrendProps {
  delay?: number;
}

export const SpendingTrend = ({ delay = 0 }: SpendingTrendProps) => {
  const { formatCurrency, getCurrencySymbol } = useCurrency();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bento-item h-full overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 sm:mb-6">
        <div className="min-w-0">
          <h3 className="font-semibold text-base sm:text-lg text-foreground">Monthly Spending Trend</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">6-month overview with budget line</p>
        </div>
      </div>

      <div className="h-48 sm:h-56 md:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockMonthlySpending} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
              tickFormatter={(value) => `${getCurrencySymbol()}${value}`}
              width={50}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                fontSize: '12px',
              }}
              formatter={(value: number, name: string) => [
                formatCurrency(value),
                name === 'amount' ? 'Spent' : 'Budget',
              ]}
            />
            <Area
              type="monotone"
              dataKey="amount"
              stroke="hsl(219, 100%, 21%)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorAmount)"
              animationBegin={delay * 1000}
              animationDuration={1500}
            />
            <Area
              type="monotone"
              dataKey="budget"
              stroke="hsl(220, 85%, 75%)"
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="transparent"
              animationBegin={delay * 1000}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-4 sm:gap-6 mt-3 sm:mt-4">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-primary shrink-0" />
          <span className="text-xs sm:text-sm text-muted-foreground">Actual</span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="w-2.5 h-0.5 sm:w-3 bg-secondary border-dashed border-2 border-secondary shrink-0" />
          <span className="text-xs sm:text-sm text-muted-foreground">Budget</span>
        </div>
      </div>
    </motion.div>
  );
};
