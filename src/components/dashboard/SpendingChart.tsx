import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { mockSpendingCategories } from '@/data/mockData';
import { useCurrency } from '@/hooks/useCurrency';

interface SpendingChartProps {
  delay?: number;
}

const COLORS = [
  'hsl(219, 100%, 21%)',
  'hsl(220, 85%, 75%)',
  'hsl(220, 70%, 60%)',
  'hsl(180, 60%, 50%)',
  'hsl(340, 75%, 55%)',
  'hsl(38, 92%, 50%)',
];

export const SpendingChart = ({ delay = 0 }: SpendingChartProps) => {
  const { formatCurrency, getCurrencySymbol } = useCurrency();
  const total = mockSpendingCategories.reduce((sum, cat) => sum + cat.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bento-item h-full overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 sm:mb-6">
        <div>
          <h3 className="font-semibold text-base sm:text-lg text-foreground">Spending by Category</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">This month's breakdown</p>
        </div>
        <select className="text-xs sm:text-sm bg-secondary text-secondary-foreground px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border-0 focus:ring-2 focus:ring-primary">
          <option>This Month</option>
          <option>Last Month</option>
          <option>Last 3 Months</option>
        </select>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
        <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockSpendingCategories}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={55}
                paddingAngle={2}
                dataKey="value"
                animationBegin={delay * 1000}
                animationDuration={1000}
              >
                {mockSpendingCategories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                }}
                formatter={(value: number) => [formatCurrency(value), '']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 grid grid-cols-2 gap-2 sm:gap-3 w-full">
          {mockSpendingCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: delay + 0.5 + index * 0.1 }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <div
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full shrink-0"
                style={{ backgroundColor: COLORS[index] }}
              />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-foreground truncate">{category.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatCurrency(category.value)} ({((category.value / total) * 100).toFixed(0)}%)
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
