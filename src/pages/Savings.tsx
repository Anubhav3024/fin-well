import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  TrendingUp,
  Calendar,
  DollarSign,
  Target,
  ArrowUpRight,
  History
} from 'lucide-react';
import { format, addMonths, differenceInMonths } from 'date-fns';
import { cn } from '@/lib/utils';
import { PrivacyText } from '@/components/PrivacyText';
import { PrivacyProvider } from '@/hooks/usePrivacy';
import { Sidebar } from '@/components/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { calculateProgress } from '@/data/mockData';
import { useCurrency } from '@/hooks/useCurrency';

interface SavingsPot {
  id: string;
  name: string;
  icon: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  monthlyContribution: number;
  deposits: { date: string; amount: number }[];
}

const initialPots: SavingsPot[] = [
  { 
    id: '1', 
    name: 'Emergency Fund', 
    icon: '🛡️', 
    targetAmount: 10000, 
    currentAmount: 7500, 
    targetDate: '2025-06-01',
    monthlyContribution: 500,
    deposits: [
      { date: '2024-12-01', amount: 500 },
      { date: '2024-11-01', amount: 500 },
      { date: '2024-10-01', amount: 750 },
      { date: '2024-09-01', amount: 500 },
    ]
  },
  { 
    id: '2', 
    name: 'Vacation', 
    icon: '✈️', 
    targetAmount: 3000, 
    currentAmount: 1850, 
    targetDate: '2025-08-01',
    monthlyContribution: 200,
    deposits: [
      { date: '2024-12-01', amount: 200 },
      { date: '2024-11-01', amount: 250 },
      { date: '2024-10-01', amount: 200 },
    ]
  },
  { 
    id: '3', 
    name: 'New Laptop', 
    icon: '💻', 
    targetAmount: 2000, 
    currentAmount: 1200, 
    targetDate: '2025-03-01',
    monthlyContribution: 300,
    deposits: [
      { date: '2024-12-01', amount: 300 },
      { date: '2024-11-01', amount: 300 },
    ]
  },
  { 
    id: '4', 
    name: 'Education', 
    icon: '📚', 
    targetAmount: 5000, 
    currentAmount: 4750, 
    targetDate: '2025-01-15',
    monthlyContribution: 250,
    deposits: [
      { date: '2024-12-01', amount: 250 },
      { date: '2024-11-01', amount: 500 },
    ]
  },
];

const emojiOptions = ['🛡️', '✈️', '💻', '📚', '🏠', '🚗', '💍', '🎓', '🏥', '🎉', '💰', '🎯'];

const Savings = () => {
  const { formatCurrency, getCurrencySymbol } = useCurrency();
  const [activeSection, setActiveSection] = useState('savings');
  const [pots, setPots] = useState<SavingsPot[]>(initialPots);
  const [selectedPot, setSelectedPot] = useState<SavingsPot | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDepositDialogOpen, setIsDepositDialogOpen] = useState(false);
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    icon: '💰',
    targetAmount: '',
    targetDate: '',
    monthlyContribution: '',
  });
  const [depositAmount, setDepositAmount] = useState('');

  const totalSaved = pots.reduce((sum, pot) => sum + pot.currentAmount, 0);
  const totalTarget = pots.reduce((sum, pot) => sum + pot.targetAmount, 0);

  const handleAddPot = () => {
    const newPot: SavingsPot = {
      id: Date.now().toString(),
      name: formData.name,
      icon: formData.icon,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: 0,
      targetDate: formData.targetDate,
      monthlyContribution: parseFloat(formData.monthlyContribution),
      deposits: [],
    };
    setPots([...pots, newPot]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditPot = () => {
    if (!selectedPot) return;
    setPots(pots.map(pot => 
      pot.id === selectedPot.id 
        ? { 
            ...pot, 
            name: formData.name,
            icon: formData.icon,
            targetAmount: parseFloat(formData.targetAmount),
            targetDate: formData.targetDate,
            monthlyContribution: parseFloat(formData.monthlyContribution),
          }
        : pot
    ));
    setIsEditDialogOpen(false);
    resetForm();
  };

  const handleDeposit = () => {
    if (!selectedPot) return;
    const amount = parseFloat(depositAmount);
    setPots(pots.map(pot =>
      pot.id === selectedPot.id
        ? {
            ...pot,
            currentAmount: pot.currentAmount + amount,
            deposits: [{ date: new Date().toISOString().split('T')[0], amount }, ...pot.deposits],
          }
        : pot
    ));
    setIsDepositDialogOpen(false);
    setDepositAmount('');
  };

  const handleDeletePot = (id: string) => {
    setPots(pots.filter(pot => pot.id !== id));
  };

  const resetForm = () => {
    setFormData({ name: '', icon: '💰', targetAmount: '', targetDate: '', monthlyContribution: '' });
  };

  const openEditDialog = (pot: SavingsPot) => {
    setSelectedPot(pot);
    setFormData({
      name: pot.name,
      icon: pot.icon,
      targetAmount: pot.targetAmount.toString(),
      targetDate: pot.targetDate,
      monthlyContribution: pot.monthlyContribution.toString(),
    });
    setIsEditDialogOpen(true);
  };

  const calculateProjection = (pot: SavingsPot) => {
    const remaining = pot.targetAmount - pot.currentAmount;
    const monthsToGoal = Math.ceil(remaining / pot.monthlyContribution);
    const projectedDate = addMonths(new Date(), monthsToGoal);
    return { monthsToGoal, projectedDate };
  };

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
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">Savings Goals</h1>
                <p className="text-sm text-muted-foreground mt-1">Track and manage your savings pots</p>
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 w-full sm:w-auto" size="sm">
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">New Savings Pot</span>
                    <span className="sm:hidden">New Pot</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[95vw] sm:max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Create New Savings Pot</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label className="text-sm">Icon</Label>
                      <div className="flex flex-wrap gap-2">
                        {emojiOptions.map((emoji) => (
                          <button
                            key={emoji}
                            onClick={() => setFormData({ ...formData, icon: emoji })}
                            className={cn(
                              'w-8 h-8 sm:w-10 sm:h-10 rounded-lg text-lg sm:text-xl flex items-center justify-center transition-all',
                              formData.icon === emoji ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'
                            )}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm">Goal Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Vacation Fund"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="target" className="text-sm">Target Amount</Label>
                        <Input
                          id="target"
                          type="number"
                          value={formData.targetAmount}
                          onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                          placeholder="5000"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="monthly" className="text-sm">Monthly</Label>
                        <Input
                          id="monthly"
                          type="number"
                          value={formData.monthlyContribution}
                          onChange={(e) => setFormData({ ...formData, monthlyContribution: e.target.value })}
                          placeholder="200"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-sm">Target Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.targetDate}
                        onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                      />
                    </div>
                    <Button onClick={handleAddPot} className="w-full">Create Savings Pot</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bento-item"
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <span className="stat-label text-xs sm:text-sm">Total Saved</span>
                </div>
                <PrivacyText className="stat-value text-xl sm:text-3xl">{formatCurrency(totalSaved)}</PrivacyText>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bento-item"
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <span className="stat-label text-xs sm:text-sm">Total Goals</span>
                </div>
                <PrivacyText className="stat-value text-xl sm:text-3xl">{formatCurrency(totalTarget)}</PrivacyText>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bento-item"
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <span className="stat-label text-xs sm:text-sm">Overall Progress</span>
                </div>
                <span className="stat-value text-xl sm:text-3xl">{((totalSaved / totalTarget) * 100).toFixed(1)}%</span>
              </motion.div>
            </div>

            {/* Savings Pots Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
              {pots.map((pot, index) => {
                const progress = calculateProgress(pot.currentAmount, pot.targetAmount);
                const { monthsToGoal, projectedDate } = calculateProjection(pot);
                const isOnTrack = projectedDate <= new Date(pot.targetDate);

                return (
                  <motion.div
                    key={pot.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    className="bento-item overflow-hidden"
                  >
                    <Tabs defaultValue="overview" className="w-full">
                      <div className="flex items-start justify-between gap-2 mb-3 sm:mb-4">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                          <span className="text-2xl sm:text-3xl shrink-0">{pot.icon}</span>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-sm sm:text-lg text-foreground truncate">{pot.name}</h3>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                              Target: {format(new Date(pot.targetDate), 'MMM yyyy')}
                            </p>
                          </div>
                        </div>
                        <TabsList className="h-7 sm:h-8 shrink-0">
                          <TabsTrigger value="overview" className="text-xs px-1.5 sm:px-2">Overview</TabsTrigger>
                          <TabsTrigger value="history" className="text-xs px-1.5 sm:px-2">History</TabsTrigger>
                        </TabsList>
                      </div>

                      <TabsContent value="overview" className="mt-0">
                        <div className="space-y-3 sm:space-y-4">
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <PrivacyText className="text-lg sm:text-2xl font-bold text-foreground">
                                {formatCurrency(pot.currentAmount)}
                              </PrivacyText>
                              <PrivacyText className="text-xs sm:text-sm text-muted-foreground shrink-0">
                                of {formatCurrency(pot.targetAmount)}
                              </PrivacyText>
                            </div>
                            <Progress value={progress} className="h-2 sm:h-3" />
                            <p className="text-xs sm:text-sm text-muted-foreground mt-2">
                              {progress.toFixed(0)}% • <PrivacyText>{formatCurrency(pot.targetAmount - pot.currentAmount)}</PrivacyText> left
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-2 sm:gap-4 p-3 sm:p-4 rounded-xl bg-muted/50">
                            <div className="min-w-0">
                              <p className="text-xs text-muted-foreground truncate">Monthly</p>
                              <PrivacyText className="font-semibold text-foreground text-sm sm:text-base">
                                {formatCurrency(pot.monthlyContribution)}
                              </PrivacyText>
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs text-muted-foreground truncate">Completion</p>
                              <p className={cn('font-semibold text-sm sm:text-base', isOnTrack ? 'text-success' : 'text-warning')}>
                                {monthsToGoal} months
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Dialog open={isDepositDialogOpen && selectedPot?.id === pot.id} onOpenChange={(open) => {
                              setIsDepositDialogOpen(open);
                              if (open) setSelectedPot(pot);
                            }}>
                              <DialogTrigger asChild>
                                <Button className="flex-1 gap-1 sm:gap-2 text-xs sm:text-sm" size="sm">
                                  <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" />
                                  Add Money
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-[95vw] sm:max-w-lg">
                                <DialogHeader>
                                  <DialogTitle>Add to {pot.name}</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4 pt-4">
                                  <div className="space-y-2">
                                    <Label>Amount</Label>
                                    <Input
                                      type="number"
                                      value={depositAmount}
                                      onChange={(e) => setDepositAmount(e.target.value)}
                                      placeholder="Enter amount"
                                    />
                                  </div>
                                  <Button onClick={handleDeposit} className="w-full">Deposit</Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Button variant="outline" size="icon" onClick={() => openEditDialog(pot)} className="shrink-0 w-8 h-8 sm:w-9 sm:h-9">
                              <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                            </Button>
                            <Button variant="outline" size="icon" onClick={() => handleDeletePot(pot.id)} className="shrink-0 w-8 h-8 sm:w-9 sm:h-9">
                              <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                            </Button>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="history" className="mt-0">
                        <div className="space-y-2 sm:space-y-3 max-h-[180px] sm:max-h-[200px] overflow-y-auto">
                          {pot.deposits.length > 0 ? (
                            pot.deposits.map((deposit, i) => (
                              <div key={i} className="flex items-center justify-between gap-2 p-2 sm:p-3 rounded-lg bg-muted/50">
                                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-success/10 flex items-center justify-center shrink-0">
                                    <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 text-success" />
                                  </div>
                                  <span className="text-xs sm:text-sm text-muted-foreground truncate">
                                    {format(new Date(deposit.date), 'MMM d, yyyy')}
                                  </span>
                                </div>
                                <PrivacyText className="font-semibold text-success text-xs sm:text-sm shrink-0">
                                  +{formatCurrency(deposit.amount)}
                                </PrivacyText>
                              </div>
                            ))
                          ) : (
                            <p className="text-center text-muted-foreground py-4 text-sm">No deposits yet</p>
                          )}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </main>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-[95vw] sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Edit Savings Pot</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label className="text-sm">Icon</Label>
                <div className="flex flex-wrap gap-2">
                  {emojiOptions.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => setFormData({ ...formData, icon: emoji })}
                      className={cn(
                        'w-8 h-8 sm:w-10 sm:h-10 rounded-lg text-lg sm:text-xl flex items-center justify-center transition-all',
                        formData.icon === emoji ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'
                      )}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-name" className="text-sm">Goal Name</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-target" className="text-sm">Target Amount</Label>
                  <Input
                    id="edit-target"
                    type="number"
                    value={formData.targetAmount}
                    onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-monthly" className="text-sm">Monthly</Label>
                  <Input
                    id="edit-monthly"
                    type="number"
                    value={formData.monthlyContribution}
                    onChange={(e) => setFormData({ ...formData, monthlyContribution: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-date" className="text-sm">Target Date</Label>
                <Input
                  id="edit-date"
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                />
              </div>
              <Button onClick={handleEditPot} className="w-full">Save Changes</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </PrivacyProvider>
  );
};

export default Savings;
