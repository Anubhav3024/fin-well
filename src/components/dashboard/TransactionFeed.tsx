import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowUpRight, ArrowDownLeft, ArrowRight, Clock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { PrivacyText } from '@/components/PrivacyText';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockTransactions, Transaction } from '@/data/mockData';
import { useCurrency } from '@/hooks/useCurrency';

interface TransactionFeedProps {
  delay?: number;
}

export const TransactionFeed = ({ delay = 0 }: TransactionFeedProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = mockTransactions.filter((tx) =>
    tx.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bento-item overflow-hidden flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-4 sm:mb-5 md:mb-6 shrink-0">
        <div className="min-w-0">
          <h3 className="font-semibold text-base sm:text-lg text-foreground">Recent Transactions</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">Your latest activity</p>
        </div>
        <Button asChild size="sm" variant="ghost" className="gap-1 shrink-0 text-xs sm:text-sm text-primary hover:text-primary">
          <Link to="/transactions">
            View All
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </Link>
        </Button>
      </div>

      <div className="relative mb-3 sm:mb-4 shrink-0">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 bg-muted/50 border-0 focus-visible:ring-primary text-sm"
        />
      </div>

      <div className="space-y-2 sm:space-y-3 flex-1 overflow-y-auto pr-1 sm:pr-2">
        {filteredTransactions.map((tx, index) => (
          <TransactionItem key={tx.id} transaction={tx} index={index} delay={delay} />
        ))}

        {filteredTransactions.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground text-sm">No transactions found</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

interface TransactionItemProps {
  transaction: Transaction;
  index: number;
  delay: number;
}

const TransactionItem = ({ transaction, index, delay }: TransactionItemProps) => {
  const { formatCurrency } = useCurrency();
  const isCredit = transaction.type === 'credit';
  const isPending = transaction.status === 'pending';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: delay + 0.3 + index * 0.05 }}
      className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
    >
      <div
        className={cn(
          'w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0',
          isCredit ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
        )}
      >
        {isCredit ? (
          <ArrowDownLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        ) : (
          <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
        )}
      </div>

      <div className="flex-1 min-w-0 overflow-hidden">
        <p className="font-medium text-foreground text-xs sm:text-sm truncate">{transaction.description}</p>
        <div className="flex items-center gap-1 sm:gap-2 mt-0.5">
          <span className="text-xs text-muted-foreground truncate">{transaction.category}</span>
          <span className="text-xs text-muted-foreground shrink-0">•</span>
          <span className="text-xs text-muted-foreground shrink-0">
            {new Date(transaction.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            })}
          </span>
        </div>
      </div>

      <PrivacyText
        className={cn(
          'text-xs sm:text-sm font-semibold tabular-nums shrink-0',
          isCredit ? 'text-success' : 'text-foreground'
        )}
      >
        {isCredit ? '+' : '-'}
        {formatCurrency(transaction.amount)}
      </PrivacyText>
    </motion.div>
  );
};
