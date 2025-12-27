import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Clock, 
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
  Calendar,
  X
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { PrivacyText } from '@/components/PrivacyText';
import { PrivacyProvider } from '@/hooks/usePrivacy';
import { Sidebar } from '@/components/Sidebar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { mockTransactions, Transaction } from '@/data/mockData';
import { useCurrency } from '@/hooks/useCurrency';

const ITEMS_PER_PAGE = 8;

const categories = ['All', 'Income', 'Shopping', 'Entertainment', 'Food', 'Utilities', 'Transport', 'Health'];

const Transactions = () => {
  const { formatCurrency } = useCurrency();
  const [activeSection, setActiveSection] = useState('transactions');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [amountRange, setAmountRange] = useState([0, 6000]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    return mockTransactions.filter((tx) => {
      // Search filter
      const matchesSearch = 
        tx.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchesCategory = selectedCategory === 'All' || tx.category === selectedCategory;

      // Date range filter
      const txDate = new Date(tx.date);
      const matchesDateFrom = !dateRange.from || txDate >= dateRange.from;
      const matchesDateTo = !dateRange.to || txDate <= dateRange.to;

      // Amount filter
      const matchesAmount = tx.amount >= amountRange[0] && tx.amount <= amountRange[1];

      return matchesSearch && matchesCategory && matchesDateFrom && matchesDateTo && matchesAmount;
    });
  }, [searchQuery, selectedCategory, dateRange, amountRange]);

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset to page 1 when filters change
  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount', 'Status'];
    const csvContent = [
      headers.join(','),
      ...filteredTransactions.map((tx) =>
        [
          tx.date,
          `"${tx.description}"`,
          tx.category,
          tx.type,
          tx.amount.toFixed(2),
          tx.status,
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `transactions_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setDateRange({ from: undefined, to: undefined });
    setAmountRange([0, 6000]);
    setCurrentPage(1);
  };

  const hasActiveFilters = 
    searchQuery || 
    selectedCategory !== 'All' || 
    dateRange.from || 
    dateRange.to || 
    amountRange[0] > 0 || 
    amountRange[1] < 6000;

  return (
    <PrivacyProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        
        <main className="flex-1 overflow-x-hidden min-w-0">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div className="pl-12 md:pl-0">
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">Transactions</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  View and manage all your financial transactions
                </p>
              </div>
              <Button onClick={exportToCSV} className="gap-2 w-full sm:w-auto" size="sm">
                <Download className="w-4 h-4" />
                Export CSV
              </Button>
            </motion.div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8">
            {/* Filters Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bento-item mb-4 sm:mb-6"
            >
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                {/* Search */}
                <div className="relative flex-1 min-w-0 sm:min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      handleFilterChange();
                    }}
                    className="pl-9 bg-muted/50 border-0 focus-visible:ring-primary"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {/* Category Filter */}
                  <Select
                    value={selectedCategory}
                    onValueChange={(value) => {
                      setSelectedCategory(value);
                      handleFilterChange();
                    }}
                  >
                    <SelectTrigger className="w-[130px] sm:w-[160px] bg-muted/50 border-0">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Date Range */}
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="gap-2 bg-muted/50 border-0" size="sm">
                        <Calendar className="w-4 h-4" />
                        <span className="hidden sm:inline">
                          {dateRange.from ? (
                            dateRange.to ? (
                              <>
                                {format(dateRange.from, 'MMM d')} - {format(dateRange.to, 'MMM d')}
                              </>
                            ) : (
                              format(dateRange.from, 'MMM d, yyyy')
                            )
                          ) : (
                            'Date Range'
                          )}
                        </span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        initialFocus
                        mode="range"
                        selected={{ from: dateRange.from, to: dateRange.to }}
                        onSelect={(range) => {
                          setDateRange({ from: range?.from, to: range?.to });
                          handleFilterChange();
                        }}
                        numberOfMonths={1}
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>

                  {/* Toggle More Filters */}
                  <Button
                    variant="outline"
                    className="gap-2 bg-muted/50 border-0"
                    onClick={() => setShowFilters(!showFilters)}
                    size="sm"
                  >
                    <Filter className="w-4 h-4" />
                    <span className="hidden sm:inline">Filters</span>
                  </Button>

                  {/* Clear Filters */}
                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearFilters}
                      className="gap-1 text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-4 h-4" />
                      <span className="hidden sm:inline">Clear</span>
                    </Button>
                  )}
                </div>
              </div>

              {/* Extended Filters */}
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Amount Range</label>
                        <span className="text-sm text-muted-foreground">
                          {formatCurrency(amountRange[0])} - {formatCurrency(amountRange[1])}
                        </span>
                      </div>
                      <Slider
                        value={amountRange}
                        onValueChange={(value) => {
                          setAmountRange(value);
                          handleFilterChange();
                        }}
                        min={0}
                        max={6000}
                        step={50}
                        className="py-2"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Results Summary */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs sm:text-sm text-muted-foreground">
                Showing {paginatedTransactions.length} of {filteredTransactions.length} transactions
              </p>
            </div>

            {/* Transactions List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bento-item"
            >
              <div className="space-y-2">
                {paginatedTransactions.map((tx, index) => (
                  <TransactionRow key={tx.id} transaction={tx} index={index} />
                ))}

                {paginatedTransactions.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No transactions found</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Try adjusting your filters
                    </p>
                  </div>
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="gap-1 w-full sm:w-auto"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Button>

                  <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className="w-8 h-8 p-0"
                      >
                        {page}
                      </Button>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="gap-1 w-full sm:w-auto"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </main>
      </div>
    </PrivacyProvider>
  );
};

interface TransactionRowProps {
  transaction: Transaction;
  index: number;
}

const TransactionRow = ({ transaction, index }: TransactionRowProps) => {
  const { formatCurrency } = useCurrency();
  const isCredit = transaction.type === 'credit';
  const isPending = transaction.status === 'pending';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl hover:bg-muted/50 transition-colors"
    >
      <div
        className={cn(
          'w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0',
          isCredit ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
        )}
      >
        {isCredit ? (
          <ArrowDownLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        ) : (
          <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
          <p className="font-medium text-foreground text-sm sm:text-base truncate">{transaction.description}</p>
          {isPending && (
            <Badge variant="outline" className="text-xs border-warning text-warning w-fit">
              <Clock className="w-3 h-3 mr-1" />
              Pending
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="secondary" className="text-xs">
            {transaction.category}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {format(new Date(transaction.date), 'MMM d, yyyy')}
          </span>
        </div>
      </div>

      <PrivacyText
        className={cn(
          'text-sm sm:text-lg font-semibold tabular-nums shrink-0',
          isCredit ? 'text-success' : 'text-foreground'
        )}
      >
        {isCredit ? '+' : '-'}{formatCurrency(transaction.amount)}
      </PrivacyText>
    </motion.div>
  );
};

export default Transactions;
