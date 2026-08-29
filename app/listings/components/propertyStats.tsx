import React from 'react';
import { Bed, Bath, Maximize, Columns, UtensilsCrossed, LucideIcon } from 'lucide-react';

export interface PropertyData {
    bedrooms?: number | null;
    bathrooms?: number | null;
    meterSquare?: number | null;
    balconies?: number | null;
    kitchens?: number | null;
}

interface PropertyStatsProps {
    property?: PropertyData | null;
    className?: string;
}

interface StatConfig {
    icon: LucideIcon;
    value: number;
    sub: string;
}

// Helper: check if a numerical property is presentable (defined, not null, not NaN, and > 0)
const isValidStat = (val: unknown): val is number => {
    if (val === null || val === undefined) return false;
    const num = Number(val);
    return !isNaN(num) && num > 0;
};

export default function PropertyStats({ property, className = '' }: PropertyStatsProps) {
    if (!property) return null;

    // Build items array dynamically based on valid values
    const availableStats: StatConfig[] = [
        { icon: Bed, value: property.bedrooms!, sub: 'Beds' },
        { icon: Bath, value: property.bathrooms!, sub: 'Baths' },
        { icon: Maximize, value: property.meterSquare!, sub: 'm²' },
        { icon: Columns, value: property.balconies!, sub: 'Balcony' },
        { icon: UtensilsCrossed, value: property.kitchens!, sub: 'Kitchen' },
    ].filter((item) => isValidStat(item.value));

    // UX Optimization: If no stats are valid, return null to avoid rendering empty wrapper space
    if (availableStats.length === 0) return null;

    return (
        <div
            className={`mt-4 grid gap-1.5 grid-cols-[repeat(auto-fit,minmax(64px,1fr))] ${className}`}
        >
            {availableStats.map((s, index) => {
                const Icon = s.icon;
                return (
                    <div
                        key={`${s.sub}-${index}`}
                        className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white p-2 text-center transition-colors hover:bg-slate-50"
                    >
                        <Icon className="h-4 w-4 text-emerald-900 shrink-0" />
                        <span className="mt-1 text-xs font-bold leading-none text-slate-900">{s.value}</span>
                        <span className="mt-1 text-[10px] font-medium leading-none text-slate-400">{s.sub}</span>
                    </div>
                );
            })}
        </div>
    );
}