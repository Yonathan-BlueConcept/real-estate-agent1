'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  X,
  RotateCcw,
  Check,
  Car,
  Waves,
  Building2,
  Dog,
  Dumbbell,
  Wind,
  SlidersHorizontal,
} from 'lucide-react';

export interface FilterState {
  maxPrice: number;
  propertyType: string;
  beds: string;
  baths: string;
  amenities: string[];
}

export interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters?: (filters: FilterState) => void;
  totalResultsCount?: number;
  initialFilters?: Partial<FilterState>;
  resultsPath?: string;
}

export const PROPERTY_TYPES = ['All', 'Apartment', 'Shop'] as const;
// Clean room options without '+'
export const ROOM_OPTIONS = ['Any', '1', '2', '3', '4'] as const;

export const AMENITIES_LIST = [
  { id: 'parking', label: 'Parking', icon: Car },
  { id: 'pool', label: 'Pool', icon: Waves },
  { id: 'balcony', label: 'Balcony', icon: Building2 },
  { id: 'pet_friendly', label: 'Pet Friendly', icon: Dog },
  { id: 'gym', label: 'Gym', icon: Dumbbell },
  { id: 'air_conditioning', label: 'Air Conditioning', icon: Wind },
] as const;

// Explicit, distinct price thresholds
export const PRICE_PRESETS = [
  { label: 'All Prices', value: Number.MAX_SAFE_INTEGER, min: 0 },
  { label: 'Under 5M ETB', value: 5000000, min: 0 },
  { label: 'Under 10M ETB', value: 10000000, min: 0 },
  { label: 'Under 25M ETB', value: 25000000, min: 0 },
  { label: 'Under 50M ETB', value: 50000000, min: 0 },
  { label: '50M+ ETB', value: Number.MAX_SAFE_INTEGER, min: 50000000 },
];

export const DEFAULT_FILTERS: FilterState = {
  maxPrice: Number.MAX_SAFE_INTEGER,
  propertyType: 'All',
  beds: 'Any',
  baths: 'Any',
  amenities: [],
};

export const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  onApplyFilters,
  totalResultsCount = 0,
  initialFilters,
  resultsPath = '/home',
}) => {
  const router = useRouter();

  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });

  const [selectedMinPrice, setSelectedMinPrice] = useState<number>(0);

  useEffect(() => {
    if (isOpen && initialFilters) {
      setFilters({
        ...DEFAULT_FILTERS,
        ...initialFilters,
      });
    }
  }, [isOpen, initialFilters]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalStyle;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setSelectedMinPrice(0);
  };

  const toggleAmenity = (id: string) => {
    setFilters((prev) => {
      const exists = prev.amenities.includes(id);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((item) => item !== id)
          : [...prev.amenities, id],
      };
    });
  };

  const handleApplyAndRedirect = () => {
    if (onApplyFilters) {
      onApplyFilters(filters);
    }
    onClose();
    router.push(resultsPath);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="filter-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md bg-[#F3F7F4] rounded-t-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border-t border-slate-200/80 transform transition-transform duration-300 ease-out animate-in slide-in-from-bottom">

        {/* Top Drag Bar */}
        <div className="w-full pt-3 pb-1 flex justify-center items-center cursor-grab active:cursor-grabbing">
          <div className="w-12 h-1.5 bg-slate-300/80 rounded-full" />
        </div>

        {/* Header */}
        <header className="px-5 py-3 bg-[#F3F7F4] flex items-center justify-between border-b border-slate-200/60 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#042F2C]" />
            <h2 id="filter-modal-title" className="text-base font-bold text-slate-900 tracking-tight">
              Filter Properties
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950 transition-colors py-1.5 px-2.5 rounded-lg hover:bg-emerald-800/10 active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shadow-xs border border-slate-200/60 active:scale-95"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Content Body */}
        <div className="px-5 py-4 overflow-y-auto space-y-6 flex-1">

          {/* Price Range Presets */}
          <section className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">Price Range (ETB)</span>
            <div className="grid grid-cols-2 gap-2">
              {PRICE_PRESETS.map((preset) => {
                const isActive =
                  filters.maxPrice === preset.value && selectedMinPrice === preset.min;

                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setFilters({ ...filters, maxPrice: preset.value });
                      setSelectedMinPrice(preset.min);
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border text-center transition-all active:scale-95 ${isActive
                        ? 'bg-[#042F2C] text-white border-[#042F2C] shadow-xs'
                        : 'bg-[#F3F7F4] text-slate-700 border-slate-200/80 hover:bg-slate-100'
                      }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Property Type */}
          <section className="space-y-2.5">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">Property Type</span>
            <div className="grid grid-cols-3 gap-2">
              {PROPERTY_TYPES.map((type) => {
                const isActive = filters.propertyType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFilters({ ...filters, propertyType: type })}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all duration-200 border text-center active:scale-95 ${isActive
                        ? 'bg-[#042F2C] text-white border-[#042F2C] shadow-md shadow-emerald-950/20'
                        : 'bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50'
                      }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Bedrooms & Bathrooms (Cleaned to Any, 1, 2, 3, 4) */}
          <section className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Bedrooms</span>
                <span className="text-xs font-semibold text-slate-500">{filters.beds}</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {ROOM_OPTIONS.map((option) => {
                  const isActive = filters.beds === option;
                  return (
                    <button
                      key={`bed-${option}`}
                      type="button"
                      onClick={() => setFilters({ ...filters, beds: option })}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border active:scale-95 ${isActive
                          ? 'bg-[#042F2C] text-white border-[#042F2C]'
                          : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                        }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-slate-100" />

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Bathrooms</span>
                <span className="text-xs font-semibold text-slate-500">{filters.baths}</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {ROOM_OPTIONS.map((option) => {
                  const isActive = filters.baths === option;
                  return (
                    <button
                      key={`bath-${option}`}
                      type="button"
                      onClick={() => setFilters({ ...filters, baths: option })}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border active:scale-95 ${isActive
                          ? 'bg-[#042F2C] text-white border-[#042F2C]'
                          : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                        }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Amenities</span>
              {filters.amenities.length > 0 && (
                <span className="text-[11px] font-bold text-emerald-800 bg-[#EBF3ED] px-2 py-0.5 rounded-full">
                  {filters.amenities.length} selected
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {AMENITIES_LIST.map((item) => {
                const isSelected = filters.amenities.includes(item.id);
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleAmenity(item.id)}
                    className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left transition-all duration-200 active:scale-98 ${isSelected
                        ? 'bg-[#EBF3ED] border-emerald-800/40 text-emerald-950 shadow-xs'
                        : 'bg-white border-slate-200/80 text-slate-700 hover:bg-slate-50'
                      }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-colors ${isSelected
                          ? 'bg-[#042F2C] text-white'
                          : 'bg-slate-100 text-slate-500'
                        }`}
                    >
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-semibold flex-1 truncate">{item.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-800 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </section>

        </div>

        {/* Footer */}
        <footer className="p-4 bg-white border-t border-slate-200/80 sticky bottom-0 z-20 flex items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="w-1/3 py-3 rounded-2xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 active:scale-[0.98] transition-all"
          >
            Clear All
          </button>
          <button
            type="button"
            onClick={handleApplyAndRedirect}
            className="w-2/3 py-3 rounded-2xl bg-[#042F2C] hover:bg-emerald-950 text-white text-xs font-bold shadow-md shadow-emerald-950/20 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
          >
            <span>Show Results ({totalResultsCount})</span>
          </button>
        </footer>

      </div>
    </div>
  );
};

export default FilterModal;