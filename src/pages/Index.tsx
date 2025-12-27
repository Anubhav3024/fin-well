import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, PiggyBank, CreditCard } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { PrivacyProvider } from '@/hooks/usePrivacy';
import { StatCard } from '@/components/dashboard/StatCard';
import { HealthScore } from '@/components/dashboard/HealthScore';
import { SpendingChart } from '@/components/dashboard/SpendingChart';
import { SpendingTrend } from '@/components/dashboard/SpendingTrend';
import { SavingsPots } from '@/components/dashboard/SavingsPots';
import { TransactionFeed } from '@/components/dashboard/TransactionFeed';
import { WhatIfCalculator } from '@/components/dashboard/WhatIfCalculator';
import { InsightsPanel } from '@/components/dashboard/InsightsPanel';
import { BudgetTracker } from '@/components/dashboard/BudgetTracker';
import { financialMetrics } from '@/data/mockData';

const Index = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <PrivacyProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        
        <main className="flex-1 overflow-x-hidden min-w-0">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border px-4 sm:px-5 md:px-6 lg:px-8 py-4 md:py-5 lg:py-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="pl-12 md:pl-0"
            >
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">Financial Dashboard</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Welcome back! Here's your financial overview for December 2025.
              </p>
            </motion.div>
          </header>

          {/* Dashboard Content */}
          <div className="p-4 sm:p-5 md:p-6 lg:p-8">
            {/* Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
              {/* Row 1: Key Stats */}
              <StatCard
                title="Total Balance"
                value={financialMetrics.totalBalance}
                change={4.2}
                isCurrency
                icon={<Wallet className="w-5 h-5" />}
                delay={0.1}
              />
              <StatCard
                title="Monthly Income"
                value={financialMetrics.monthlyIncome}
                change={2.5}
                isCurrency
                icon={<TrendingUp className="w-5 h-5" />}
                delay={0.15}
              />
              <StatCard
                title="Monthly Expenses"
                value={financialMetrics.monthlyExpenses}
                change={-8.3}
                isCurrency
                icon={<CreditCard className="w-5 h-5" />}
                delay={0.2}
              />
              <StatCard
                title="Savings Rate"
                value={financialMetrics.savingsRate}
                change={5.1}
                isPercentage
                icon={<PiggyBank className="w-5 h-5" />}
                delay={0.25}
              />

            {/* Row 2: Health Score + Budget Tracker + Spending Chart */}
              <HealthScore score={financialMetrics.healthScore} delay={0.3} />
              <BudgetTracker delay={0.35} />
              <div className="sm:col-span-2 md:col-span-2 lg:col-span-2">
                <SpendingChart delay={0.4} />
              </div>

              {/* Row 3: Spending Trend + Savings Pots + Transactions */}
              <div className="sm:col-span-2 md:col-span-2 lg:col-span-2">
                <SpendingTrend delay={0.45} />
              </div>
              <div className="h-[350px] sm:h-[380px] md:h-[400px] lg:h-[420px]">
                <SavingsPots delay={0.5} />
              </div>
              <div className="h-[350px] sm:h-[380px] md:h-[400px] lg:h-[420px]">
                <TransactionFeed delay={0.55} />
              </div>

              {/* Row 4: Calculator + Insights */}
              <div className="sm:col-span-2 md:col-span-2 lg:col-span-2">
                <WhatIfCalculator delay={0.6} />
              </div>
              <div className="sm:col-span-2 md:col-span-2 lg:col-span-2">
                <InsightsPanel delay={0.4} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </PrivacyProvider>
  );
};

export default Index;
