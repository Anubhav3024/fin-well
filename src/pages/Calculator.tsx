import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator as CalcIcon, 
  PiggyBank,
  Home,
  CreditCard,
  TrendingUp,
  DollarSign,
  Calendar,
  Percent,
  ArrowRight
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, AreaChart, Area } from 'recharts';
import { cn } from '@/lib/utils';
import { PrivacyProvider } from '@/hooks/usePrivacy';
import { Sidebar } from '@/components/Sidebar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatCurrency } from '@/data/mockData';

const CalculatorPage = () => {
  const [activeSection, setActiveSection] = useState('calculator');

  return (
    <PrivacyProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        
        <main className="flex-1 overflow-x-hidden">
          <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border px-8 py-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-2xl font-bold text-foreground">Financial Calculators</h1>
              <p className="text-muted-foreground mt-1">Plan your financial future with precision</p>
            </motion.div>
          </header>

          <div className="p-8">
            <Tabs defaultValue="compound" className="w-full">
              <TabsList className="mb-8 h-12 p-1 bg-muted/50">
                <TabsTrigger value="compound" className="gap-2 data-[state=active]:bg-background">
                  <TrendingUp className="w-4 h-4" />
                  Compound Interest
                </TabsTrigger>
                <TabsTrigger value="loan" className="gap-2 data-[state=active]:bg-background">
                  <CreditCard className="w-4 h-4" />
                  Loan Calculator
                </TabsTrigger>
                <TabsTrigger value="savings" className="gap-2 data-[state=active]:bg-background">
                  <PiggyBank className="w-4 h-4" />
                  Savings Goal
                </TabsTrigger>
                <TabsTrigger value="mortgage" className="gap-2 data-[state=active]:bg-background">
                  <Home className="w-4 h-4" />
                  Mortgage
                </TabsTrigger>
              </TabsList>

              <TabsContent value="compound">
                <CompoundInterestCalculator />
              </TabsContent>

              <TabsContent value="loan">
                <LoanCalculator />
              </TabsContent>

              <TabsContent value="savings">
                <SavingsGoalCalculator />
              </TabsContent>

              <TabsContent value="mortgage">
                <MortgageCalculator />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </PrivacyProvider>
  );
};

const CompoundInterestCalculator = () => {
  const [principal, setPrincipal] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(7);

  const chartData = useMemo(() => {
    const data = [];
    let balance = principal;
    let totalContributions = principal;
    
    for (let year = 0; year <= years; year++) {
      data.push({
        year: `Year ${year}`,
        balance: Math.round(balance),
        contributions: Math.round(totalContributions),
        interest: Math.round(balance - totalContributions),
      });
      
      for (let month = 0; month < 12; month++) {
        balance = balance * (1 + rate / 100 / 12) + monthlyContribution;
        totalContributions += monthlyContribution;
      }
    }
    return data;
  }, [principal, monthlyContribution, years, rate]);

  const finalBalance = chartData[chartData.length - 1]?.balance || 0;
  const totalContributed = chartData[chartData.length - 1]?.contributions || 0;
  const totalInterest = finalBalance - totalContributed;

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bento-item"
      >
        <h3 className="font-semibold text-lg text-foreground mb-6">Investment Parameters</h3>
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Initial Investment</Label>
              <span className="text-sm font-medium text-foreground">{formatCurrency(principal)}</span>
            </div>
            <Slider
              value={[principal]}
              onValueChange={([v]) => setPrincipal(v)}
              min={1000}
              max={100000}
              step={1000}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Monthly Contribution</Label>
              <span className="text-sm font-medium text-foreground">{formatCurrency(monthlyContribution)}</span>
            </div>
            <Slider
              value={[monthlyContribution]}
              onValueChange={([v]) => setMonthlyContribution(v)}
              min={0}
              max={5000}
              step={50}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Time Period</Label>
              <span className="text-sm font-medium text-foreground">{years} years</span>
            </div>
            <Slider
              value={[years]}
              onValueChange={([v]) => setYears(v)}
              min={1}
              max={40}
              step={1}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Annual Return Rate</Label>
              <span className="text-sm font-medium text-foreground">{rate}%</span>
            </div>
            <Slider
              value={[rate]}
              onValueChange={([v]) => setRate(v)}
              min={1}
              max={15}
              step={0.5}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-border">
          <div className="text-center p-4 rounded-xl bg-muted/50">
            <p className="text-xs text-muted-foreground mb-1">Final Balance</p>
            <p className="text-lg font-bold text-foreground">{formatCurrency(finalBalance)}</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-muted/50">
            <p className="text-xs text-muted-foreground mb-1">Total Contributed</p>
            <p className="text-lg font-bold text-foreground">{formatCurrency(totalContributed)}</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-success/10">
            <p className="text-xs text-muted-foreground mb-1">Interest Earned</p>
            <p className="text-lg font-bold text-success">{formatCurrency(totalInterest)}</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bento-item"
      >
        <h3 className="font-semibold text-lg text-foreground mb-6">Growth Projection</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                }}
                formatter={(value: number, name: string) => [formatCurrency(value), name === 'balance' ? 'Total Balance' : name === 'contributions' ? 'Contributions' : 'Interest']}
              />
              <Legend />
              <Area type="monotone" dataKey="balance" stroke="hsl(219, 100%, 21%)" fill="url(#colorBalance)" name="Total Balance" />
              <Line type="monotone" dataKey="contributions" stroke="hsl(220, 85%, 75%)" strokeDasharray="5 5" name="Contributions" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

const LoanCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(25000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(60);

  const monthlyPayment = useMemo(() => {
    const r = interestRate / 100 / 12;
    const n = loanTerm;
    return (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }, [loanAmount, interestRate, loanTerm]);

  const totalPayment = monthlyPayment * loanTerm;
  const totalInterest = totalPayment - loanAmount;

  const amortizationData = useMemo(() => {
    const data = [];
    let balance = loanAmount;
    const r = interestRate / 100 / 12;
    
    for (let month = 1; month <= loanTerm; month += Math.ceil(loanTerm / 12)) {
      const interestPayment = balance * r;
      const principalPayment = monthlyPayment - interestPayment;
      balance -= principalPayment;
      
      data.push({
        month: `M${month}`,
        balance: Math.max(0, balance),
        principal: principalPayment,
        interest: interestPayment,
      });
    }
    return data;
  }, [loanAmount, interestRate, loanTerm, monthlyPayment]);

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bento-item"
      >
        <h3 className="font-semibold text-lg text-foreground mb-6">Loan Details</h3>
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Loan Amount</Label>
              <span className="text-sm font-medium text-foreground">{formatCurrency(loanAmount)}</span>
            </div>
            <Slider
              value={[loanAmount]}
              onValueChange={([v]) => setLoanAmount(v)}
              min={5000}
              max={100000}
              step={1000}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Interest Rate</Label>
              <span className="text-sm font-medium text-foreground">{interestRate}%</span>
            </div>
            <Slider
              value={[interestRate]}
              onValueChange={([v]) => setInterestRate(v)}
              min={1}
              max={25}
              step={0.25}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Loan Term</Label>
              <span className="text-sm font-medium text-foreground">{loanTerm} months ({(loanTerm / 12).toFixed(1)} years)</span>
            </div>
            <Slider
              value={[loanTerm]}
              onValueChange={([v]) => setLoanTerm(v)}
              min={12}
              max={84}
              step={6}
            />
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <div className="text-center p-6 rounded-xl bg-primary/10 mb-4">
            <p className="text-sm text-muted-foreground mb-1">Monthly Payment</p>
            <p className="text-3xl font-bold text-primary">{formatCurrency(monthlyPayment)}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Total Payment</p>
              <p className="text-lg font-bold text-foreground">{formatCurrency(totalPayment)}</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-destructive/10">
              <p className="text-xs text-muted-foreground mb-1">Total Interest</p>
              <p className="text-lg font-bold text-destructive">{formatCurrency(totalInterest)}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bento-item"
      >
        <h3 className="font-semibold text-lg text-foreground mb-6">Loan Balance Over Time</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={amortizationData}>
              <defs>
                <linearGradient id="colorLoan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(219, 100%, 21%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                }}
                formatter={(value: number) => [formatCurrency(value), '']}
              />
              <Area type="monotone" dataKey="balance" stroke="hsl(219, 100%, 21%)" fill="url(#colorLoan)" name="Remaining Balance" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

const SavingsGoalCalculator = () => {
  const [goalAmount, setGoalAmount] = useState(20000);
  const [currentSavings, setCurrentSavings] = useState(5000);
  const [timeframe, setTimeframe] = useState(24);
  const [rate, setRate] = useState(4);

  const monthlyNeeded = useMemo(() => {
    const r = rate / 100 / 12;
    const futureValueOfCurrent = currentSavings * Math.pow(1 + r, timeframe);
    const remaining = goalAmount - futureValueOfCurrent;
    
    if (remaining <= 0) return 0;
    
    const payment = (remaining * r) / (Math.pow(1 + r, timeframe) - 1);
    return Math.max(0, payment);
  }, [goalAmount, currentSavings, timeframe, rate]);

  const projectionData = useMemo(() => {
    const data = [];
    let balance = currentSavings;
    const r = rate / 100 / 12;
    
    for (let month = 0; month <= timeframe; month++) {
      data.push({
        month: `M${month}`,
        balance: Math.round(balance),
        goal: goalAmount,
      });
      balance = balance * (1 + r) + monthlyNeeded;
    }
    return data;
  }, [currentSavings, timeframe, rate, monthlyNeeded, goalAmount]);

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bento-item"
      >
        <h3 className="font-semibold text-lg text-foreground mb-6">Your Savings Goal</h3>
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Goal Amount</Label>
              <span className="text-sm font-medium text-foreground">{formatCurrency(goalAmount)}</span>
            </div>
            <Slider
              value={[goalAmount]}
              onValueChange={([v]) => setGoalAmount(v)}
              min={1000}
              max={100000}
              step={1000}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Current Savings</Label>
              <span className="text-sm font-medium text-foreground">{formatCurrency(currentSavings)}</span>
            </div>
            <Slider
              value={[currentSavings]}
              onValueChange={([v]) => setCurrentSavings(v)}
              min={0}
              max={50000}
              step={500}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Timeframe</Label>
              <span className="text-sm font-medium text-foreground">{timeframe} months ({(timeframe / 12).toFixed(1)} years)</span>
            </div>
            <Slider
              value={[timeframe]}
              onValueChange={([v]) => setTimeframe(v)}
              min={6}
              max={120}
              step={6}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Expected Return</Label>
              <span className="text-sm font-medium text-foreground">{rate}%</span>
            </div>
            <Slider
              value={[rate]}
              onValueChange={([v]) => setRate(v)}
              min={0}
              max={10}
              step={0.5}
            />
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <div className="text-center p-6 rounded-xl bg-success/10">
            <p className="text-sm text-muted-foreground mb-1">Save Monthly to Reach Goal</p>
            <p className="text-3xl font-bold text-success">{formatCurrency(monthlyNeeded)}</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bento-item"
      >
        <h3 className="font-semibold text-lg text-foreground mb-6">Savings Projection</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projectionData}>
              <defs>
                <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                }}
                formatter={(value: number) => [formatCurrency(value), '']}
              />
              <Line type="monotone" dataKey="goal" stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" name="Goal" dot={false} />
              <Area type="monotone" dataKey="balance" stroke="hsl(142, 76%, 36%)" fill="url(#colorSavings)" name="Projected Savings" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

const MortgageCalculator = () => {
  const [homePrice, setHomePrice] = useState(350000);
  const [downPayment, setDownPayment] = useState(70000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const loanAmount = homePrice - downPayment;
  
  const monthlyPayment = useMemo(() => {
    const r = interestRate / 100 / 12;
    const n = loanTerm * 12;
    return (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }, [loanAmount, interestRate, loanTerm]);

  const totalPayment = monthlyPayment * loanTerm * 12;
  const totalInterest = totalPayment - loanAmount;

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bento-item"
      >
        <h3 className="font-semibold text-lg text-foreground mb-6">Mortgage Details</h3>
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Home Price</Label>
              <span className="text-sm font-medium text-foreground">{formatCurrency(homePrice)}</span>
            </div>
            <Slider
              value={[homePrice]}
              onValueChange={([v]) => setHomePrice(v)}
              min={100000}
              max={1000000}
              step={10000}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Down Payment ({((downPayment / homePrice) * 100).toFixed(0)}%)</Label>
              <span className="text-sm font-medium text-foreground">{formatCurrency(downPayment)}</span>
            </div>
            <Slider
              value={[downPayment]}
              onValueChange={([v]) => setDownPayment(v)}
              min={0}
              max={homePrice * 0.5}
              step={5000}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Interest Rate</Label>
              <span className="text-sm font-medium text-foreground">{interestRate}%</span>
            </div>
            <Slider
              value={[interestRate]}
              onValueChange={([v]) => setInterestRate(v)}
              min={2}
              max={10}
              step={0.125}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Loan Term</Label>
              <span className="text-sm font-medium text-foreground">{loanTerm} years</span>
            </div>
            <Slider
              value={[loanTerm]}
              onValueChange={([v]) => setLoanTerm(v)}
              min={10}
              max={30}
              step={5}
            />
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <div className="text-center p-6 rounded-xl bg-primary/10 mb-4">
            <p className="text-sm text-muted-foreground mb-1">Monthly Payment</p>
            <p className="text-3xl font-bold text-primary">{formatCurrency(monthlyPayment)}</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Loan Amount</p>
              <p className="text-sm font-bold text-foreground">{formatCurrency(loanAmount)}</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Total Payment</p>
              <p className="text-sm font-bold text-foreground">{formatCurrency(totalPayment)}</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-destructive/10">
              <p className="text-xs text-muted-foreground mb-1">Total Interest</p>
              <p className="text-sm font-bold text-destructive">{formatCurrency(totalInterest)}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bento-item"
      >
        <h3 className="font-semibold text-lg text-foreground mb-6">Payment Breakdown</h3>
        <div className="space-y-6">
          <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between">
              <span className="text-sm font-medium text-foreground">Principal vs Interest</span>
            </div>
            <div className="overflow-hidden h-4 mb-4 flex rounded-full bg-muted">
              <div
                style={{ width: `${(loanAmount / totalPayment) * 100}%` }}
                className="bg-primary rounded-l-full"
              />
              <div
                style={{ width: `${(totalInterest / totalPayment) * 100}%` }}
                className="bg-destructive rounded-r-full"
              />
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-primary font-medium">
                Principal: {((loanAmount / totalPayment) * 100).toFixed(0)}%
              </span>
              <span className="text-destructive font-medium">
                Interest: {((totalInterest / totalPayment) * 100).toFixed(0)}%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 rounded-xl bg-muted/50">
              <Home className="w-8 h-8 text-primary mb-3" />
              <p className="text-sm text-muted-foreground">Home Value</p>
              <p className="text-xl font-bold text-foreground">{formatCurrency(homePrice)}</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50">
              <DollarSign className="w-8 h-8 text-success mb-3" />
              <p className="text-sm text-muted-foreground">Down Payment</p>
              <p className="text-xl font-bold text-foreground">{formatCurrency(downPayment)}</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50">
              <Calendar className="w-8 h-8 text-warning mb-3" />
              <p className="text-sm text-muted-foreground">Loan Term</p>
              <p className="text-xl font-bold text-foreground">{loanTerm} years</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50">
              <Percent className="w-8 h-8 text-chart-4 mb-3" />
              <p className="text-sm text-muted-foreground">Interest Rate</p>
              <p className="text-xl font-bold text-foreground">{interestRate}%</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CalculatorPage;
