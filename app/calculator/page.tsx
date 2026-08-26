'use client';

import { useState } from 'react';
import { Calculator as CalcIcon } from 'lucide-react';
import MortgageCalculator from '@/components/property/MortgageCalculator';
import { PROPERTIES } from '@/lib/data';
import { formatPrice } from '@/components/property/PropertyCard';

export default function CalculatorPage() {
  const [selectedPrice, setSelectedPrice] = useState(PROPERTIES[0].price);

  return (
    <div className="min-h-screen pt-6">
      <div className="px-5">
        <div className="mb-4 flex items-center gap-2">
          <div className="rounded-xl bg-primary/10 p-2">
            <CalcIcon className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Mortgage Calculator</h1>
            <p className="text-sm text-muted-foreground">Estimate your monthly payment</p>
          </div>
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium">Select a property price</label>
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {PROPERTIES.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPrice(p.price)}
                className={`shrink-0 rounded-xl border-2 px-4 py-2 text-sm font-medium transition-colors ${
                  selectedPrice === p.price
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border'
                }`}
              >
                {formatPrice(p.price)}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5">
          <MortgageCalculator price={selectedPrice} />
        </div>
      </div>
    </div>
  );
}
