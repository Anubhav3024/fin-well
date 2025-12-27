import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useCurrency } from '@/hooks/useCurrency';

interface WhatIfCalculatorProps {
  delay?: number;
}

export const WhatIfCalculator = ({ delay = 0 }: WhatIfCalculatorProps) => {
  const { formatCurrency, getCurrencySymbol } = useCurrency();
  const [purchaseAmount, setPurchaseAmount] = useState(1000);
  const [months, setMonths] = useState(12);
  const [interestRate, setInterestRate] = useState(5);

  // Calculate future value if invested instead
  const monthlyRate = interestRate / 100 / 12;
  const futureValue = purchaseAmount * Math.pow(1 + monthlyRate, months);
  const potentialGains = futureValue - purchaseAmount;

  // Calculate monthly payment if financed
  const monthlyPayment = purchaseAmount * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  const totalFinanceCost = monthlyPayment * months - purchaseAmount;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bento-item h-full overflow-hidden"
    >
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
          <CalcIcon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-base sm:text-lg text-foreground">"What-If" Calculator</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">See the impact of your decisions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
        {/* Inputs */}
        <div className="space-y-4 sm:space-y-6">
          <div className="space-y-2 sm:space-y-3">
            <Label htmlFor="purchase" className="text-xs sm:text-sm font-medium">
              Purchase Amount
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">{getCurrencySymbol()}</span>
              <Input
                id="purchase"
                type="number"
                value={purchaseAmount}
                onChange={(e) => setPurchaseAmount(Number(e.target.value))}
                className="pl-8 bg-muted/50 border-0 focus-visible:ring-primary text-sm"
              />
            </div>
          </div>

          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-xs sm:text-sm font-medium">Time Period</Label>
              <span className="text-xs sm:text-sm text-muted-foreground">{months} months</span>
            </div>
            <Slider
              value={[months]}
              onValueChange={([value]) => setMonths(value)}
              min={1}
              max={60}
              step={1}
              className="py-2"
            />
          </div>

          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-xs sm:text-sm font-medium">Interest Rate</Label>
              <span className="text-xs sm:text-sm text-muted-foreground">{interestRate}% APR</span>
            </div>
            <Slider
              value={[interestRate]}
              onValueChange={([value]) => setInterestRate(value)}
              min={1}
              max={25}
              step={0.5}
              className="py-2"
            />
          </div>
        </div>

        {/* Results */}
        <div className="space-y-3 sm:space-y-4">
          <motion.div
            key={`invest-${purchaseAmount}-${months}-${interestRate}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 sm:p-4 rounded-xl bg-success/10 border border-success/20"
          >
            <p className="text-xs sm:text-sm font-medium text-success mb-1">If you invested instead</p>
            <p className="text-lg sm:text-2xl font-bold text-foreground">{formatCurrency(futureValue)}</p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Potential gains: <span className="text-success font-medium">+{formatCurrency(potentialGains)}</span>
            </p>
          </motion.div>

          <motion.div
            key={`finance-${purchaseAmount}-${months}-${interestRate}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 sm:p-4 rounded-xl bg-destructive/10 border border-destructive/20"
          >
            <p className="text-xs sm:text-sm font-medium text-destructive mb-1">If you financed this purchase</p>
            <p className="text-lg sm:text-2xl font-bold text-foreground">{formatCurrency(monthlyPayment)}/mo</p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Total interest: <span className="text-destructive font-medium">+{formatCurrency(totalFinanceCost)}</span>
            </p>
          </motion.div>

          <div className="flex items-center justify-center gap-2 pt-1 sm:pt-2 text-xs sm:text-sm text-muted-foreground">
            <span>Opportunity cost</span>
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            <span className="font-semibold text-foreground">
              {formatCurrency(potentialGains + totalFinanceCost)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
