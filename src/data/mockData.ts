// Mock data types for the Financial Wellness Dashboard
export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  date: string;
  status: 'completed' | 'pending';
}

export interface SavingsPot {
  id: string;
  name: string;
  icon: string;
  targetAmount: number;
  currentAmount: number;
  color: string;
}

export interface SpendingCategory {
  name: string;
  value: number;
  color: string;
}

export interface MonthlySpending {
  month: string;
  amount: number;
  budget: number;
}

// Mock Transactions
export const mockTransactions: Transaction[] = [
  { id: '1', description: 'Salary Deposit', amount: 5200, type: 'credit', category: 'Income', date: '2024-12-26', status: 'completed' },
  { id: '2', description: 'Amazon Purchase', amount: 89.99, type: 'debit', category: 'Shopping', date: '2024-12-25', status: 'completed' },
  { id: '3', description: 'Netflix Subscription', amount: 15.99, type: 'debit', category: 'Entertainment', date: '2024-12-24', status: 'completed' },
  { id: '4', description: 'Grocery Store', amount: 156.32, type: 'debit', category: 'Food', date: '2024-12-24', status: 'completed' },
  { id: '5', description: 'Freelance Payment', amount: 750, type: 'credit', category: 'Income', date: '2024-12-23', status: 'pending' },
  { id: '6', description: 'Electric Bill', amount: 124.50, type: 'debit', category: 'Utilities', date: '2024-12-22', status: 'completed' },
  { id: '7', description: 'Coffee Shop', amount: 6.75, type: 'debit', category: 'Food', date: '2024-12-22', status: 'completed' },
  { id: '8', description: 'Gas Station', amount: 45.00, type: 'debit', category: 'Transport', date: '2024-12-21', status: 'completed' },
  { id: '9', description: 'Gym Membership', amount: 49.99, type: 'debit', category: 'Health', date: '2024-12-20', status: 'completed' },
  { id: '10', description: 'Restaurant Dinner', amount: 78.50, type: 'debit', category: 'Food', date: '2024-12-19', status: 'completed' },
];

// Mock Savings Pots
export const mockSavingsPots: SavingsPot[] = [
  { id: '1', name: 'Emergency Fund', icon: '🛡️', targetAmount: 10000, currentAmount: 7500, color: 'hsl(var(--chart-1))' },
  { id: '2', name: 'Vacation', icon: '✈️', targetAmount: 3000, currentAmount: 1850, color: 'hsl(var(--chart-4))' },
  { id: '3', name: 'New Laptop', icon: '💻', targetAmount: 2000, currentAmount: 1200, color: 'hsl(var(--chart-3))' },
  { id: '4', name: 'Education', icon: '📚', targetAmount: 5000, currentAmount: 4750, color: 'hsl(var(--chart-5))' },
];

// Mock Spending Categories
export const mockSpendingCategories: SpendingCategory[] = [
  { name: 'Food & Dining', value: 450, color: 'hsl(var(--chart-1))' },
  { name: 'Shopping', value: 320, color: 'hsl(var(--chart-2))' },
  { name: 'Transport', value: 180, color: 'hsl(var(--chart-3))' },
  { name: 'Entertainment', value: 120, color: 'hsl(var(--chart-4))' },
  { name: 'Utilities', value: 250, color: 'hsl(var(--chart-5))' },
  { name: 'Health', value: 100, color: 'hsl(var(--chart-6))' },
];

// Mock Monthly Spending Trends
export const mockMonthlySpending: MonthlySpending[] = [
  { month: 'Jul', amount: 2100, budget: 2500 },
  { month: 'Aug', amount: 2350, budget: 2500 },
  { month: 'Sep', amount: 1980, budget: 2500 },
  { month: 'Oct', amount: 2680, budget: 2500 },
  { month: 'Nov', amount: 2420, budget: 2500 },
  { month: 'Dec', amount: 1850, budget: 2500 },
];

// Financial Health Metrics
export const financialMetrics = {
  totalBalance: 24567.89,
  monthlyIncome: 5950,
  monthlyExpenses: 1850,
  savingsRate: 68.9,
  healthScore: 82,
  creditScore: 745,
};

// Utility functions
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

export const calculateProgress = (current: number, target: number): number => {
  return Math.min((current / target) * 100, 100);
};
