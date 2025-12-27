import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Filter,
  Download,
  ShoppingBag,
  Utensils,
  Car,
  Home,
  Gamepad2,
  Zap,
  HeartPulse,
  MoreHorizontal
} from 'lucide-react';
import { PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { format, subMonths } from 'date-fns';
import { cn } from '@/lib/utils';
import { PrivacyText } from '@/components/PrivacyText';
import { PrivacyProvider } from '@/hooks/usePrivacy';
import { Sidebar } from '@/components/Sidebar';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useCurrency } from '@/hooks/useCurrency';

const categoryData = [
  { name: 'Food & Dining', value: 450, budget: 500, icon: Utensils, color: 'hsl(219, 100%, 21%)' },
  { name: 'Shopping', value: 320, budget: 300, icon: ShoppingBag, color: 'hsl(220, 85%, 75%)' },
  { name: 'Transport', value: 180, budget: 250, icon: Car, color: 'hsl(220, 70%, 60%)' },
  { name: 'Entertainment', value: 120, budget: 150, icon: Gamepad2, color: 'hsl(180, 60%, 50%)' },
  { name: 'Utilities', value: 250, budget: 280, icon: Zap, color: 'hsl(340, 75%, 55%)' },
  { name: 'Health', value: 100, budget: 200, icon: HeartPulse, color: 'hsl(38, 92%, 50%)' },
  { name: 'Housing', value: 1200, budget: 1200, icon: Home, color: 'hsl(260, 60%, 50%)' },
];

const monthlyTrends = [
  { month: 'Jul', food: 420, shopping: 280, transport: 150, entertainment: 100, utilities: 240, health: 80, housing: 1200 },
  { month: 'Aug', food: 480, shopping: 350, transport: 180, entertainment: 130, utilities: 245, health: 90, housing: 1200 },
  { month: 'Sep', food: 390, shopping: 220, transport: 160, entertainment: 90, utilities: 250, health: 120, housing: 1200 },
  { month: 'Oct', food: 520, shopping: 400, transport: 200, entertainment: 160, utilities: 260, health: 75, housing: 1200 },
  { month: 'Nov', food: 460, shopping: 310, transport: 170, entertainment: 140, utilities: 255, health: 85, housing: 1200 },
  { month: 'Dec', food: 450, shopping: 320, transport: 180, entertainment: 120, utilities: 250, health: 100, housing: 1200 },
];

const weeklySpending = [
  { day: 'Mon', amount: 45 },
  { day: 'Tue', amount: 82 },
  { day: 'Wed', amount: 35 },
  { day: 'Thu', amount: 120 },
  { day: 'Fri', amount: 95 },
  { day: 'Sat', amount: 180 },
  { day: 'Sun', amount: 65 },
];

const COLORS = ['hsl(219, 100%, 21%)', 'hsl(220, 85%, 75%)', 'hsl(220, 70%, 60%)', 'hsl(180, 60%, 50%)', 'hsl(340, 75%, 55%)', 'hsl(38, 92%, 50%)', 'hsl(260, 60%, 50%)'];

const Spending = () => {
  const { formatCurrency, getCurrencySymbol } = useCurrency();
  const [activeSection, setActiveSection] = useState('spending');
  const [timeRange, setTimeRange] = useState('month');

  const totalSpent = categoryData.reduce((sum, cat) => sum + cat.value, 0);
  const totalBudget = categoryData.reduce((sum, cat) => sum + cat.budget, 0);
  const overBudgetCategories = categoryData.filter(cat => cat.value > cat.budget);

  return (
    <PrivacyProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        
        <main className="flex-1 overflow-x-hidden min-w-0">
          <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div className="pl-12 md:pl-0">
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">Spending Analysis</h1>
                <p className="text-sm text-muted-foreground mt-1">Track where your money goes</p>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-[120px] sm:w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="quarter">This Quarter</SelectItem>
                    <SelectItem value="year">This Year</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="gap-2" size="sm">
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Export</span>
                </Button>
              </div>
            </motion.div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bento-item"
              >
                <span className="stat-label">Total Spent</span>
                <PrivacyText className="stat-value block mt-2 text-2xl sm:text-3xl">{formatCurrency(totalSpent)}</PrivacyText>
                <div className="flex items-center gap-1 mt-2 text-xs sm:text-sm">
                  <TrendingDown className="w-4 h-4 text-success" />
                  <span className="text-success">8% less than last month</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bento-item"
              >
                <span className="stat-label">Budget Used</span>
                <span className="stat-value block mt-2 text-2xl sm:text-3xl">{((totalSpent / totalBudget) * 100).toFixed(0)}%</span>
                <Progress value={(totalSpent / totalBudget) * 100} className="mt-3 h-2" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bento-item"
              >
                <span className="stat-label">Daily Average</span>
                <PrivacyText className="stat-value block mt-2 text-2xl sm:text-3xl">{formatCurrency(totalSpent / 26)}</PrivacyText>
                <p className="text-xs sm:text-sm text-muted-foreground mt-2">26 days tracked</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bento-item"
              >
                <span className="stat-label">Over Budget</span>
                <span className={cn('stat-value block mt-2 text-2xl sm:text-3xl', overBudgetCategories.length > 0 ? 'text-destructive' : 'text-success')}>
                  {overBudgetCategories.length} categories
                </span>
                <p className="text-xs sm:text-sm text-muted-foreground mt-2 line-clamp-1">
                  {overBudgetCategories.length > 0 ? overBudgetCategories.map(c => c.name).join(', ') : 'All on track!'}
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
              {/* Pie Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bento-item"
              >
                <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">Spending by Category</h3>
                <div className="h-48 sm:h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '0.5rem',
                        }}
                        formatter={(value: number) => [formatCurrency(value), '']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Weekly Bar Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="bento-item lg:col-span-2"
              >
                <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">This Week's Spending</h3>
                <div className="h-48 sm:h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklySpending}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '0.5rem',
                        }}
                        formatter={(value: number) => [formatCurrency(value), 'Spent']}
                      />
                      <Bar dataKey="amount" fill="hsl(219, 100%, 21%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>

            {/* Category Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bento-item"
            >
              <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">Category Breakdown</h3>
              <div className="space-y-3 sm:space-y-4">
                {categoryData.map((category, index) => {
                  const percentage = (category.value / category.budget) * 100;
                  const isOverBudget = percentage > 100;
                  const Icon = category.icon;

                  return (
                    <motion.div
                      key={category.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl hover:bg-muted/50 transition-colors"
                    >
                      <div
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: category.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2 mb-2">
                          <span className="font-medium text-foreground text-sm sm:text-base truncate">{category.name}</span>
                          <div className="flex items-center gap-2">
                            <PrivacyText className="font-semibold text-foreground text-sm sm:text-base">
                              {formatCurrency(category.value)}
                            </PrivacyText>
                            <span className="text-xs sm:text-sm text-muted-foreground">
                              / {formatCurrency(category.budget)}
                            </span>
                          </div>
                        </div>
                        <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={cn(
                              'absolute inset-y-0 left-0 rounded-full transition-all',
                              isOverBudget ? 'bg-destructive' : 'bg-primary'
                            )}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className={cn('text-xs', isOverBudget ? 'text-destructive' : 'text-muted-foreground')}>
                            {percentage.toFixed(0)}% of budget
                          </span>
                          {isOverBudget && (
                            <span className="text-xs text-destructive font-medium">
                              +{formatCurrency(category.value - category.budget)} over
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Trend Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bento-item mt-4 lg:mt-6"
            >
              <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">6-Month Spending Trends</h3>
              <div className="h-64 sm:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyTrends}>
                    <defs>
                      <linearGradient id="colorFood" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.5rem',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Area type="monotone" dataKey="food" stackId="1" stroke="hsl(219, 100%, 21%)" fill="url(#colorFood)" name="Food" />
                    <Area type="monotone" dataKey="shopping" stackId="1" stroke="hsl(220, 85%, 75%)" fill="hsl(220, 85%, 75%)" fillOpacity={0.6} name="Shopping" />
                    <Area type="monotone" dataKey="transport" stackId="1" stroke="hsl(220, 70%, 60%)" fill="hsl(220, 70%, 60%)" fillOpacity={0.6} name="Transport" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </PrivacyProvider>
  );
};

export default Spending;
