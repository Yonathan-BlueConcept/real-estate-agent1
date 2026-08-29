"use client";

import React, { useState, useMemo } from 'react';
import {
    Search,
    SlidersHorizontal,
    X,
    RotateCcw,
    Check,
    Car,
    Waves,
    Building2,
    Dog,
    Dumbbell,
    Wind,
    FilterX,
    ChevronDown,
    ChevronUp,
    Star,
    Wallet,
    Landmark,
} from 'lucide-react';
import FeaturedPropertyCard from '@/components/cards/homepage';
import { PROPERTIES } from '@/lib/data';
import AgentAppBar from '@/components/cards/advisorcard';
import BottomNav from '@/components/layout/BottomNav';
import { FilterState, DEFAULT_FILTERS } from '@/lib/types';

// Static Data Options
const CATEGORIES = ['All', 'Apartment', 'Shop', 'Office'];
const PROPERTY_TYPES = ['All', 'Apartment', 'Shop', 'Office'] as const;
const ROOM_OPTIONS = ['Any', '1', '2', '3', '4'] as const;

const FLOOR_OPTIONS = ['Any', 'Ground', '1st', '2nd', '3rd', '4th', '5th', 'Semi-Basement'] as const;

const PAYMENT_PLAN_OPTIONS = [
    { label: 'Any', value: 'Any' },
    { label: '20/80', value: '20/80' },
    { label: '40/60', value: '40/60' },
    { label: '65/35', value: '65/35' },
    { label: 'Full Payment', value: '100%' },
] as const;

const AMENITIES_LIST = [
    { id: 'parking', label: 'Parking', icon: Car },
    { id: 'pool', label: 'Pool', icon: Waves },
    { id: 'balcony', label: 'Balcony', icon: Building2 },
    { id: 'pet_friendly', label: 'Pet Friendly', icon: Dog },
    { id: 'gym', label: 'Gym', icon: Dumbbell },
    { id: 'air_conditioning', label: 'Air Conditioning', icon: Wind },
] as const;

const PRICE_PRESETS = [
    { label: 'All Prices', min: 0, max: Number.MAX_SAFE_INTEGER },
    { label: 'Under 5M ETB', min: 0, max: 5000000 },
    { label: 'Under 10M ETB', min: 0, max: 10000000 },
    { label: 'Under 25M ETB', min: 0, max: 25000000 },
    { label: 'Under 50M ETB', min: 0, max: 50000000 },
    { label: '50M+ ETB', min: 50000000, max: Number.MAX_SAFE_INTEGER },
];

const ADVANCE_PRESETS = [
    { label: 'Any', value: Number.MAX_SAFE_INTEGER },
    { label: 'Under 1M', value: 1000000 },
    { label: 'Under 2M', value: 2000000 },
    { label: 'Under 3M', value: 3000000 },
    { label: 'Under 5M', value: 5000000 },
    { label: 'Under 10M', value: 10000000 },
];

function parseRoomCount(roomStr?: string): number {
    if (!roomStr || roomStr === 'Any') return 0;
    return parseInt(roomStr, 10) || 0;
}

function formatPrice(num: number): string {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K`;
    return num.toLocaleString();
}

export const HomePage: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [showFilters, setShowFilters] = useState<boolean>(false);
    const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

    // Check if any filter is active
    const isFilterActive = useMemo(() => {
        return (
            filters.minPrice !== DEFAULT_FILTERS.minPrice ||
            filters.maxPrice !== DEFAULT_FILTERS.maxPrice ||
            filters.propertyType !== 'All' ||
            filters.beds !== 'Any' ||
            filters.baths !== 'Any' ||
            filters.amenities.length > 0 ||
            filters.floor !== 'Any' ||
            filters.paymentPlan !== 'Any' ||
            filters.maxAdvance !== DEFAULT_FILTERS.maxAdvance ||
            filters.projectName !== ''
        );
    }, [filters]);

    // Real-time Property Filtering Logic
    const filteredProperties = useMemo(() => {
        return PROPERTIES.filter((property) => {
            // 1. Text Search
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                const matches =
                    property.title?.toLowerCase().includes(q) ||
                    property.city?.toLowerCase().includes(q) ||
                    property.firstSpecificPlace?.toLowerCase().includes(q) ||
                    property.secondSpecificPlace?.toLowerCase().includes(q) ||
                    property.type?.toLowerCase().includes(q) ||
                    property.projectName?.toLowerCase().includes(q) ||
                    property.floor?.toLowerCase().includes(q);

                if (!matches) return false;
            }

            // 2. Category Pill Filter
            if (selectedCategory && selectedCategory !== 'All') {
                const catLower = selectedCategory.toLowerCase();
                const typeLower = property.type?.toLowerCase() || '';
                if (!typeLower.includes(catLower)) return false;
            }

            // 3. Inline Price Range — handle both fixed and range pricing
            const propMinPrice = property.price;
            const propMaxPrice = property.priceMax ?? property.price;
            if (propMaxPrice < filters.minPrice || propMinPrice > filters.maxPrice) {
                return false;
            }

            // 4. Inline Property Type
            if (filters.propertyType && filters.propertyType !== 'All') {
                const typeLower = filters.propertyType.toLowerCase();
                const propTypeLower = property.type?.toLowerCase() || '';
                if (!propTypeLower.includes(typeLower)) return false;
            }

            // 5. Bedrooms & Bathrooms
            const reqBeds = parseRoomCount(filters.beds);
            if (reqBeds > 0 && property.bedrooms !== reqBeds) return false;

            const reqBaths = parseRoomCount(filters.baths);
            if (reqBaths > 0 && property.bathrooms !== reqBaths) return false;

            // 6. Floor filter
            if (filters.floor !== 'Any' && property.floor !== filters.floor) return false;

            // 7. Payment plan filter
            if (filters.paymentPlan !== 'Any') {
                const hasPlan = property.paymentPlans.some(
                    (p) => p.code === filters.paymentPlan
                );
                if (!hasPlan) return false;
            }

            // 8. Advance payment budget filter
            if (
                filters.maxAdvance !== Number.MAX_SAFE_INTEGER &&
                property.advancePayment !== undefined &&
                property.advancePayment > filters.maxAdvance
            ) {
                return false;
            }

            // 9. Project name filter
            if (filters.projectName.trim()) {
                const q = filters.projectName.toLowerCase();
                const matchesProject =
                    property.projectName?.toLowerCase().includes(q) ||
                    property.secondSpecificPlace?.toLowerCase().includes(q);
                if (!matchesProject) return false;
            }

            // 10. Amenities
            if (filters.amenities && filters.amenities.length > 0) {
                const propAmenitiesLower = (property.amenities || []).map((a) =>
                    a.toLowerCase().replace(/[\s_]+/g, '')
                );
                const propFeaturesLower = (property.features || []).map((f) =>
                    f.toLowerCase().replace(/[\s_]+/g, '')
                );

                for (const amenityId of filters.amenities) {
                    const cleanId = amenityId.toLowerCase().replace(/[\s_]+/g, '');
                    const hasAmenity =
                        propAmenitiesLower.some((a) => a.includes(cleanId) || cleanId.includes(a)) ||
                        propFeaturesLower.some((f) => f.includes(cleanId) || cleanId.includes(f));

                    if (!hasAmenity) return false;
                }
            }

            return true;
        });
    }, [searchQuery, selectedCategory, filters]);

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

    const handleResetAllFilters = () => {
        setSearchQuery('');
        setSelectedCategory('All');
        setFilters(DEFAULT_FILTERS);
    };

    return (
        <div className="min-h-screen bg-[#F3F7F4] text-slate-800 pb-24 max-w-md mx-auto relative shadow-2xl overflow-hidden border border-slate-200/60 font-sans">
            <AgentAppBar />

            {/* Search Bar & Toggle Filter Button */}
            <section className="px-5 my-3">
                <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                        <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search property, location, project..."
                            className="w-full bg-white pl-11 pr-9 py-3 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-800/20 border border-slate-200/80 shadow-xs transition-all"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                aria-label="Clear search query"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowFilters(!showFilters)}
                        aria-label="Toggle Filter Options"
                        className={`relative px-3.5 h-11 border rounded-2xl flex items-center gap-1.5 text-xs font-bold transition-all shadow-xs shrink-0 active:scale-95 cursor-pointer ${showFilters || isFilterActive
                            ? 'bg-[#042F2C] text-white border-[#042F2C]'
                            : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50'
                            }`}
                    >
                        <SlidersHorizontal className="w-4 h-4" />
                        <span>Filter</span>
                        {showFilters ? (
                            <ChevronUp className="w-3.5 h-3.5 ml-0.5" />
                        ) : (
                            <ChevronDown className="w-3.5 h-3.5 ml-0.5" />
                        )}
                        {isFilterActive && !showFilters && (
                            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
                        )}
                    </button>
                </div>
            </section>

            {/* Expandable Homepage Filter Control Panel */}
            {showFilters && (
                <section className="px-5 mb-4 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-md space-y-5">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                                Filter Controls
                            </span>
                            <button
                                type="button"
                                onClick={handleResetAllFilters}
                                className="flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
                            >
                                <RotateCcw className="w-3 h-3" />
                                <span>Reset</span>
                            </button>
                        </div>

                        {/* Project Name */}
                        <div className="space-y-2">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                                Project Name
                            </span>
                            <div className="relative">
                                <Landmark className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={filters.projectName}
                                    onChange={(e) => setFilters({ ...filters, projectName: e.target.value })}
                                    placeholder="e.g. City Plus, Ajwa..."
                                    className="w-full bg-[#F3F7F4] pl-9 pr-3 py-2.5 rounded-xl text-xs font-semibold placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-800/20 border border-slate-200/60"
                                />
                            </div>
                        </div>

                        {/* Price Presets */}
                        <div className="space-y-2">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                                Price Range (ETB)
                            </span>
                            <div className="grid grid-cols-2 gap-1.5">
                                {PRICE_PRESETS.map((preset) => {
                                    const isActive =
                                        filters.minPrice === preset.min && filters.maxPrice === preset.max;
                                    return (
                                        <button
                                            key={preset.label}
                                            type="button"
                                            onClick={() =>
                                                setFilters({ ...filters, minPrice: preset.min, maxPrice: preset.max })
                                            }
                                            className={`py-2 px-2.5 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C]'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {preset.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Advance Payment Budget */}
                        <div className="space-y-2">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block flex items-center gap-1">
                                <Wallet className="w-3 h-3" />
                                Advance Payment Budget
                            </span>
                            <div className="grid grid-cols-3 gap-1.5">
                                {ADVANCE_PRESETS.map((preset) => {
                                    const isActive = filters.maxAdvance === preset.value;
                                    return (
                                        <button
                                            key={preset.label}
                                            type="button"
                                            onClick={() =>
                                                setFilters({ ...filters, maxAdvance: preset.value })
                                            }
                                            className={`py-2 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C]'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {preset.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Property Type */}
                        <div className="space-y-2">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                                Property Type
                            </span>
                            <div className="grid grid-cols-4 gap-1.5">
                                {PROPERTY_TYPES.map((type) => {
                                    const isActive = filters.propertyType === type;
                                    return (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => setFilters({ ...filters, propertyType: type })}
                                            className={`py-2 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C]'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {type}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Floor Filter */}
                        <div className="space-y-2">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block flex items-center gap-1">
                                <Star className="w-3 h-3" />
                                Floor
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                                {FLOOR_OPTIONS.map((floor) => {
                                    const isActive = filters.floor === floor;
                                    return (
                                        <button
                                            key={floor}
                                            type="button"
                                            onClick={() => setFilters({ ...filters, floor })}
                                            className={`py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C]'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {floor}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Payment Plan Filter */}
                        <div className="space-y-2">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                                Payment Plan
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                                {PAYMENT_PLAN_OPTIONS.map((plan) => {
                                    const isActive = filters.paymentPlan === plan.value;
                                    return (
                                        <button
                                            key={plan.value}
                                            type="button"
                                            onClick={() => setFilters({ ...filters, paymentPlan: plan.value })}
                                            className={`py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C]'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {plan.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Bedrooms & Bathrooms */}
                        <div className="space-y-3 pt-1">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                                    Bedrooms
                                </span>
                                <div className="grid grid-cols-5 gap-1.5">
                                    {ROOM_OPTIONS.map((option) => {
                                        const isActive = filters.beds === option;
                                        return (
                                            <button
                                                key={`bed-${option}`}
                                                type="button"
                                                onClick={() => setFilters({ ...filters, beds: option })}
                                                className={`py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${isActive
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

                            <div>
                                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                                    Bathrooms
                                </span>
                                <div className="grid grid-cols-5 gap-1.5">
                                    {ROOM_OPTIONS.map((option) => {
                                        const isActive = filters.baths === option;
                                        return (
                                            <button
                                                key={`bath-${option}`}
                                                type="button"
                                                onClick={() => setFilters({ ...filters, baths: option })}
                                                className={`py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${isActive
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
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowFilters(false)}
                            className="w-full py-2.5 bg-[#042F2C] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-emerald-950 transition-all cursor-pointer"
                        >
                            Hide Filter Panel
                        </button>
                    </div>
                </section>
            )}

            {/* Category Pills */}
            <section className="px-5 my-3">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                    {CATEGORIES.map((cat) => {
                        const isActive = selectedCategory === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 cursor-pointer ${isActive
                                    ? 'bg-[#042F2C] text-white shadow-md shadow-emerald-950/20 scale-[1.02]'
                                    : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
                                    }`}
                            >
                                {cat}
                            </button>
                        );
                    })}
                </div>
            </section>

            {/* Active Filter Badges Bar */}
            {(isFilterActive || searchQuery) && (
                <section className="px-5 mb-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0">
                        Active:
                    </span>

                    {filters.propertyType !== 'All' && (
                        <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                            Type: {filters.propertyType}
                        </span>
                    )}

                    {filters.floor !== 'Any' && (
                        <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                            <Star className="w-3 h-3" />
                            {filters.floor}
                        </span>
                    )}

                    {filters.paymentPlan !== 'Any' && (
                        <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                            Plan: {filters.paymentPlan}
                        </span>
                    )}

                    {filters.maxAdvance !== Number.MAX_SAFE_INTEGER && (
                        <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                            <Wallet className="w-3 h-3" />
                            Advance &lt; {formatPrice(filters.maxAdvance)}
                        </span>
                    )}

                    {filters.minPrice === 50000000 ? (
                        <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                            50M+ ETB
                        </span>
                    ) : (
                        filters.maxPrice !== Number.MAX_SAFE_INTEGER && (
                            <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                                Under {(filters.maxPrice / 1000000).toFixed(0)}M ETB
                            </span>
                        )
                    )}

                    {filters.beds !== 'Any' && (
                        <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                            {filters.beds} Beds
                        </span>
                    )}

                    {filters.baths !== 'Any' && (
                        <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                            {filters.baths} Baths
                        </span>
                    )}

                    {filters.projectName && (
                        <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                            <Landmark className="w-3 h-3" />
                            {filters.projectName}
                        </span>
                    )}

                    <button
                        type="button"
                        onClick={handleResetAllFilters}
                        className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline underline-offset-2 shrink-0 ml-auto cursor-pointer"
                    >
                        Clear All
                    </button>
                </section>
            )}

            {/* Filtered Property Listings Section */}
            <section className="px-5 my-4 space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                        <h2 className="text-base font-bold text-slate-900">Properties</h2>
                        <span className="text-xs font-semibold text-slate-500">
                            ({filteredProperties.length} found)
                        </span>
                    </div>
                </div>

                {filteredProperties.length > 0 ? (
                    filteredProperties.map((property) => (
                        <FeaturedPropertyCard key={property.id} property={property} />
                    ))
                ) : (
                    <div className="bg-white rounded-3xl p-8 border border-slate-200/80 text-center space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#EBF3ED] text-[#042F2C] flex items-center justify-center mx-auto">
                            <FilterX className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">No properties match your filter</h3>
                            <p className="text-xs text-slate-500 mt-1">
                                Try broadening your search criteria or resetting filters.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleResetAllFilters}
                            className="px-4 py-2 bg-[#042F2C] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-emerald-950 transition-all cursor-pointer"
                        >
                            Reset Filters
                        </button>
                    </div>
                )}
            </section>

            <BottomNav />
        </div>
    );
};

export default HomePage;