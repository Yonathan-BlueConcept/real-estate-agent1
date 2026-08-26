'use client';

import { useState, useMemo } from 'react';
import { DollarSign, Percent, Calendar } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { formatPrice } from '@/components/property/PropertyCard';

interface MortgageCalculatorProps {
  price: number;
  compact?: boolean;
}

export default function MortgageCalculator({
  price,
  compact = false,
}: MortgageCalculatorProps) {
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);

  const monthly = useMemo(() => {
    const principal = price * (1 - downPct / 100);
    const r = rate / 100 / 12;
    const n = term * 12;
    if (r === 0) return principal / n;
    return (principal * r) / (1 - Math.pow(1 + r, -n));
  }, [price, downPct, rate, term]);

  const downAmount = (price * downPct) / 100;
  const loanAmount = price - downAmount;

  return (
    <div className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-5 text-center text-primary-foreground">
        <p className="text-xs uppercase tracking-wide opacity-80">
          Estimated Monthly Payment
        </p>
        <p className="mt-1 text-3xl font-bold">
          {formatPrice(Math.round(monthly))}
          <span className="text-base font-normal opacity-80">/mo</span>
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-sm font-medium">
              <DollarSign className="h-4 w-4" /> Down Payment
            </label>
            <span className="text-sm font-semibold">
              {downPct}% ({formatPrice(Math.round(downAmount))})
            </span>
          </div>
          <Slider value={[downPct]} onValueChange={(v) => setDownPct(v[0])} min={0} max={50} step={1} />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-sm font-medium">
              <Percent className="h-4 w-4" /> Interest Rate
            </label>
            <span className="text-sm font-semibold">{rate.toFixed(2)}%</span>
          </div>
          <Slider value={[rate]} onValueChange={(v) => setRate(v[0])} min={2} max={10} step={0.1} />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-sm font-medium">
              <Calendar className="h-4 w-4" /> Loan Term
            </label>
            <span className="text-sm font-semibold">{term} years</span>
          </div>
          <div className="flex gap-2">
            {[15, 20, 30].map((t) => (
              <button
                key={t}
                onClick={() => setTerm(t)}
                className={`flex-1 rounded-lg border-2 py-2 text-sm font-medium transition-colors ${
                  term === t
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border'
                }`}
              >
                {t} yr
              </button>
            ))}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-2 gap-3 border-t pt-4 text-sm">
          <div>
            <p className="text-muted-foreground">Down Payment</p>
            <p className="font-semibold">{formatPrice(Math.round(downAmount))}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Loan Amount</p>
            <p className="font-semibold">{formatPrice(Math.round(loanAmount))}</p>
          </div>
        </div>
      )}
    </div>
  );
}
