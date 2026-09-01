"use client";

import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
    Search,
    SlidersHorizontal,
    X,
    Star,
    Wallet,
    Landmark,
    FilterX,
    Loader2,
    MapPin,
    Home
} from 'lucide-react';
import FeaturedPropertyCard from '@/components/cards/homepage';
import { FIRST_SPECIFIC_PLACES, PROPERTIES } from '@/lib/data';
import AgentAppBar from '@/components/cards/advisorcard';
import BottomNav from '@/components/layout/BottomNav';
import { FilterState, DEFAULT_FILTERS } from '@/lib/types';
import FilterModal from '@/components/modals/FilterModal';


// Static Data Options
const CATEGORIES = ['Delivered', 'Apartment', 'Shop', 'Office', 'All'];
const BATCH_SIZE = 5;

function parseRoomCount(roomStr?: string): number {
    if (!roomStr || roomStr === 'Any') return 0;
    return parseInt(roomStr, 10) || 0;
}

function formatPriceShort(num: number): string {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(0)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K`;
    return num.toLocaleString();
}

export const HomePage: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedCategory, setSelectedCategory] = useState<string>('Delivered');
    const [quickLocation, setQuickLocation] = useState<string>("");
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

    // Pagination State
    const [visibleCount, setVisibleCount] = useState<number>(BATCH_SIZE);
    const loadMoreRef = useRef<HTMLDivElement | null>(null);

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
            filters.projectName !== '' ||
            quickLocation !== '' ||
            searchQuery !== ''
        );
    }, [filters, quickLocation, searchQuery]);

    // Count active filters for the badge
    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (filters.propertyType !== 'All') count++;
        if (filters.beds !== 'Any') count++;
        if (filters.baths !== 'Any') count++;
        if (filters.floor !== 'Any') count++;
        if (filters.paymentPlan !== 'Any') count++;
        if (filters.projectName.trim()) count++;
        if (filters.minPrice !== 0 || filters.maxPrice !== Number.MAX_SAFE_INTEGER) count++;
        if (filters.maxAdvance !== Number.MAX_SAFE_INTEGER) count++;
        if (filters.amenities.length > 0) count++;
        if (quickLocation) count++;
        return count;
    }, [filters, quickLocation]);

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

            // 3. Quick Location Filter (filters by firstSpecificPlace)
            if (quickLocation) {
                const locLower = quickLocation.toLowerCase();
                const firstPlace = property.firstSpecificPlace?.toLowerCase() || '';
                if (!firstPlace.includes(locLower)) return false;
            }

            // 4. Inline Price Range — handle both fixed and range pricing
            const propMinPrice = property.price;
            const propMaxPrice = property.priceMax ?? property.price;
            if (propMaxPrice < filters.minPrice || propMinPrice > filters.maxPrice) {
                return false;
            }

            // 5. Inline Property Type
            if (filters.propertyType && filters.propertyType !== 'All') {
                const typeLower = filters.propertyType.toLowerCase();
                const propTypeLower = property.type?.toLowerCase() || '';
                if (!propTypeLower.includes(typeLower)) return false;
            }

            // 6. Bedrooms & Bathrooms
            if (filters.beds !== 'Any') {
                const reqBeds = parseRoomCount(filters.beds);
                if (reqBeds > 0 && property.bedrooms !== reqBeds) return false;
            }

            if (filters.baths !== 'Any') {
                const reqBaths = parseRoomCount(filters.baths);
                if (reqBaths > 0 && property.bathrooms !== reqBaths) return false;
            }

            // 7. Floor filter
            if (filters.floor !== 'Any' && property.floor !== filters.floor) return false;

            // 8. Payment plan filter
            if (filters.paymentPlan !== 'Any') {
                const hasPlan = property.paymentPlans?.some(
                    (p) => p.code === filters.paymentPlan
                );
                if (!hasPlan) return false;
            }

            // 9. Advance payment budget filter
            if (
                filters.maxAdvance !== Number.MAX_SAFE_INTEGER &&
                property.advancePayment !== undefined &&
                property.advancePayment > filters.maxAdvance
            ) {
                return false;
            }

            // 10. Project name filter
            if (filters.projectName.trim()) {
                const q = filters.projectName.toLowerCase();
                const matchesProject =
                    property.projectName?.toLowerCase().includes(q) ||
                    property.secondSpecificPlace?.toLowerCase().includes(q);
                if (!matchesProject) return false;
            }

            // 11. Amenities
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
    }, [searchQuery, selectedCategory, quickLocation, filters]);

    // Reset visible item count back to 5 whenever search or filters change
    useEffect(() => {
        setVisibleCount(BATCH_SIZE);
    }, [searchQuery, selectedCategory, quickLocation, filters]);

    // Slice properties for rendering based on visible count
    const visibleProperties = useMemo(() => {
        return filteredProperties.slice(0, visibleCount);
    }, [filteredProperties, visibleCount]);

    const hasMore = visibleCount < filteredProperties.length;

    // Intersection Observer to trigger loading more items when bottom sentinel enters viewport
    useEffect(() => {
        if (!hasMore) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setVisibleCount((prev) => prev + BATCH_SIZE);
                }
            },
            { threshold: 0.1, rootMargin: '100px' }
        );

        const currentTarget = loadMoreRef.current;
        if (currentTarget) {
            observer.observe(currentTarget);
        }

        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    }, [hasMore]);

    // Handle category change — clear quick location if switching away from Apartment
    const handleCategoryChange = (cat: string) => {
        setSelectedCategory(cat);
        if (cat !== 'Apartment') {
            setQuickLocation('');
        }
    };

    // Handle quick location toggle
    const handleQuickLocationClick = (loc: string) => {
        setQuickLocation((prev) => (prev === loc ? '' : loc));
    };

    const handleResetAllFilters = () => {
        setSearchQuery('');
        setSelectedCategory('All');
        setQuickLocation('');
        setFilters(DEFAULT_FILTERS);
    };

    return (
        <div className="min-h-screen bg-[#F3F7F4] text-slate-800 pb-24 max-w-md mx-auto relative shadow-2xl overflow-hidden border border-slate-200/60 font-sans">
            <AgentAppBar />

            {/* Search Bar & Filter Button */}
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
                        onClick={() => setIsModalOpen(true)}
                        aria-label="Open Filters"
                        className={`relative px-3.5 h-11 border rounded-2xl flex items-center gap-1.5 text-xs font-bold transition-all shadow-xs shrink-0 active:scale-95 cursor-pointer ${isFilterActive
                            ? 'bg-[#042F2C] text-white border-[#042F2C]'
                            : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50'
                            }`}
                    >
                        <SlidersHorizontal className="w-4 h-4" />
                        <span>Filter</span>
                        {activeFilterCount > 0 && (
                            <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                                {activeFilterCount}
                            </span>
                        )}
                    </button>
                </div>
            </section>

            {/* Category Pills */}
            <section className="px-5 my-3">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                    {CATEGORIES.map((cat) => {
                        const isActive = selectedCategory === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => handleCategoryChange(cat)}
                                className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 cursor-pointer ${isActive
                                    ? 'bg-[#042F2C] text-white shadow-md shadow-emerald-950/20 scale-[1.02]'
                                    : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
                                    }`}
                            >
                                {cat === "Delivered" ? "Delivered | ያስረከብናቸው" : cat}
                            </button>
                        );
                    })}
                </div>
            </section>

            {/* Quick Location Links */}
            {(selectedCategory === "Shop" || selectedCategory === "Office" || selectedCategory === "Apartment") && (
                <section className="px-5 mb-3">
                    <h2 className="text-sm font-bold text-slate-700 mb-2">Quick Locations</h2>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {FIRST_SPECIFIC_PLACES.map((loc) => {
                            const isActive = quickLocation === loc;
                            return (
                                <button
                                    key={loc}
                                    onClick={() => handleQuickLocationClick(loc)}
                                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all active:scale-95 cursor-pointer ${isActive
                                        ? 'bg-emerald-700 text-white shadow-md'
                                        : 'bg-white text-slate-700 border border-slate-200'
                                        }`}
                                >
                                    {loc}
                                </button>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Active Filter Badges Bar */}
            {(isFilterActive) && (
                <section className="px-5 mb-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0">
                        Active:
                    </span>

                    {quickLocation && (
                        <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
                            <MapPin className="w-3 h-3" />
                            {quickLocation}
                        </span>
                    )}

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
                            Advance &lt; {formatPriceShort(filters.maxAdvance)}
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
                        className="text-xs font-bold text-emerald-800 hover:text-emerald-950 shrink-0 ml-auto cursor-pointer"
                    >
                        <span className='flex items-center gap-1'><Home className='w-3 h-3' />  Reset Filter  </span>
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

                {visibleProperties.length > 0 ? (
                    <>
                        {visibleProperties.map((property) => (
                            <FeaturedPropertyCard key={property.id} property={property} />
                        ))}

                        {/* Infinite Scroll Trigger Target */}
                        {hasMore && (
                            <div
                                ref={loadMoreRef}
                                className="flex items-center justify-center py-6 text-emerald-800"
                            >
                                <Loader2 className="w-6 h-6 animate-spin" />
                            </div>
                        )}
                    </>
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

            {/* Filter Modal */}
            <FilterModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                filters={filters}
                onApply={setFilters}
                onReset={handleResetAllFilters}
            />
        </div>
    );
};

export default HomePage;