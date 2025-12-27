import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Plus,
  PieChart as PieChartIcon,
  BarChart3,
  Wallet,
  Bitcoin,
  Building2,
  Coins,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw
} from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, AreaChart, Area } from 'recharts';
import { cn } from '@/lib/utils';
import { PrivacyText } from '@/components/PrivacyText';
import { PrivacyProvider } from '@/hooks/usePrivacy';
import { Sidebar } from '@/components/Sidebar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/data/mockData';

interface Holding {
  id: string;
  name: string;
  symbol: string;
  type: 'stock' | 'crypto' | 'etf' | 'bond';
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  change24h: number;
  value: number;
}

const holdings: Holding[] = [
  { id: '1', name: 'Apple Inc.', symbol: 'AAPL', type: 'stock', quantity: 15, avgPrice: 165, currentPrice: 193.42, change24h: 1.24, value: 2901.3 },
  { id: '2', name: 'Tesla Inc.', symbol: 'TSLA', type: 'stock', quantity: 8, avgPrice: 220, currentPrice: 248.50, change24h: -0.85, value: 1988 },
  { id: '3', name: 'Bitcoin', symbol: 'BTC', type: 'crypto', quantity: 0.15, avgPrice: 42000, currentPrice: 43250, change24h: 2.15, value: 6487.5 },
  { id: '4', name: 'Ethereum', symbol: 'ETH', type: 'crypto', quantity: 2.5, avgPrice: 2200, currentPrice: 2380, change24h: 1.8, value: 5950 },
  { id: '5', name: 'S&P 500 ETF', symbol: 'SPY', type: 'etf', quantity: 10, avgPrice: 440, currentPrice: 475.20, change24h: 0.45, value: 4752 },
  { id: '6', name: 'US Treasury Bond', symbol: 'TLT', type: 'bond', quantity: 20, avgPrice: 95, currentPrice: 92.50, change24h: -0.12, value: 1850 },
];

const portfolioHistory = [
  { date: 'Jul', value: 21500, invested: 20000 },
  { date: 'Aug', value: 22800, invested: 21000 },
  { date: 'Sep', value: 21200, invested: 21500 },
  { date: 'Oct', value: 23500, invested: 22000 },
  { date: 'Nov', value: 24100, invested: 22500 },
  { date: 'Dec', value: 23928.8, invested: 23000 },
];

const allocationData = [
  { name: 'Stocks', value: 4889.3, color: 'hsl(219, 100%, 21%)' },
  { name: 'Crypto', value: 12437.5, color: 'hsl(38, 92%, 50%)' },
  { name: 'ETFs', value: 4752, color: 'hsl(220, 85%, 75%)' },
  { name: 'Bonds', value: 1850, color: 'hsl(180, 60%, 50%)' },
];

const COLORS = ['hsl(219, 100%, 21%)', 'hsl(38, 92%, 50%)', 'hsl(220, 85%, 75%)', 'hsl(180, 60%, 50%)'];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'stock': return Building2;
    case 'crypto': return Bitcoin;
    case 'etf': return BarChart3;
    case 'bond': return Coins;
    default: return Wallet;
  }
};

const Investments = () => {
  const [activeSection, setActiveSection] = useState('investments');
  const [activeTab, setActiveTab] = useState('overview');

  const totalValue = holdings.reduce((sum, h) => sum + h.value, 0);
  const totalInvested = holdings.reduce((sum, h) => sum + (h.avgPrice * h.quantity), 0);
  const totalGain = totalValue - totalInvested;
  const gainPercentage = (totalGain / totalInvested) * 100;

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
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">Investments</h1>
                <p className="text-sm text-muted-foreground mt-1">Track your portfolio performance</p>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <Button variant="outline" size="icon">
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button className="gap-2" size="sm">
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Add Investment</span>
                </Button>
              </div>
            </motion.div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8">
            {/* Portfolio Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bento-item sm:col-span-2"
              >
                <span className="stat-label">Total Portfolio Value</span>
                <PrivacyText className="text-2xl sm:text-4xl font-bold text-foreground block mt-2">
                  {formatCurrency(totalValue)}
                </PrivacyText>
                <div className={cn('flex items-center gap-2 mt-3 flex-wrap', totalGain >= 0 ? 'text-success' : 'text-destructive')}>
                  {totalGain >= 0 ? <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" /> : <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5" />}
                  <PrivacyText className="font-semibold text-sm sm:text-base">
                    {totalGain >= 0 ? '+' : ''}{formatCurrency(totalGain)} ({gainPercentage.toFixed(2)}%)
                  </PrivacyText>
                  <span className="text-muted-foreground text-xs sm:text-sm">all time</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bento-item"
              >
                <span className="stat-label">Total Invested</span>
                <PrivacyText className="stat-value block mt-2 text-2xl sm:text-3xl">{formatCurrency(totalInvested)}</PrivacyText>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bento-item"
              >
                <span className="stat-label">Assets</span>
                <span className="stat-value block mt-2 text-2xl sm:text-3xl">{holdings.length}</span>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">Across 4 categories</p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
              {/* Portfolio Performance Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bento-item lg:col-span-2"
              >
                <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">Portfolio Performance</h3>
                <div className="h-56 sm:h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={portfolioHistory}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '0.5rem',
                        }}
                        formatter={(value: number) => [formatCurrency(value), '']}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Area type="monotone" dataKey="value" stroke="hsl(219, 100%, 21%)" fill="url(#colorValue)" name="Portfolio Value" />
                      <Line type="monotone" dataKey="invested" stroke="hsl(220, 85%, 75%)" strokeDasharray="5 5" name="Amount Invested" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Allocation Pie */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bento-item"
              >
                <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">Asset Allocation</h3>
                <div className="h-36 sm:h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={allocationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={35}
                        outerRadius={60}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {allocationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => [formatCurrency(value), '']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {allocationData.map((item, index) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[index] }} />
                      <span className="text-xs text-muted-foreground truncate">{item.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Holdings Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bento-item"
            >
              <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">Your Holdings</h3>
              <div className="space-y-2 sm:space-y-3">
                {holdings.map((holding, index) => {
                  const Icon = getTypeIcon(holding.type);
                  const gainLoss = (holding.currentPrice - holding.avgPrice) * holding.quantity;
                  const gainLossPercent = ((holding.currentPrice - holding.avgPrice) / holding.avgPrice) * 100;

                  return (
                    <motion.div
                      key={holding.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.05 }}
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl hover:bg-muted/50 transition-colors"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                          <span className="font-medium text-foreground text-sm sm:text-base truncate">{holding.name}</span>
                          <Badge variant="outline" className="text-xs">{holding.symbol}</Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs sm:text-sm text-muted-foreground">
                            {holding.quantity} @ {formatCurrency(holding.avgPrice)}
                          </span>
                        </div>
                      </div>

                      <div className="text-right hidden sm:block">
                        <PrivacyText className="font-semibold text-foreground block text-sm sm:text-base">
                          {formatCurrency(holding.value)}
                        </PrivacyText>
                        <div className={cn('flex items-center justify-end gap-1 text-xs sm:text-sm', holding.change24h >= 0 ? 'text-success' : 'text-destructive')}>
                          {holding.change24h >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          <span>{holding.change24h >= 0 ? '+' : ''}{holding.change24h.toFixed(2)}%</span>
                        </div>
                      </div>

                      <div className="text-right min-w-[60px] sm:min-w-[100px]">
                        <PrivacyText className={cn('font-semibold block text-xs sm:text-base', gainLoss >= 0 ? 'text-success' : 'text-destructive')}>
                          {gainLoss >= 0 ? '+' : ''}{formatCurrency(gainLoss)}
                        </PrivacyText>
                        <span className={cn('text-xs sm:text-sm', gainLoss >= 0 ? 'text-success' : 'text-destructive')}>
                          {gainLossPercent >= 0 ? '+' : ''}{gainLossPercent.toFixed(2)}%
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </PrivacyProvider>
  );
};

export default Investments;
