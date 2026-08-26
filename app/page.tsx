"use client";
import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  SlidersHorizontal,
  Bell,
  X,
  FilterX,
  ShieldCheck,
  Star,
  Phone,
  ChevronRight,
} from 'lucide-react';
import NavBar from '@/components/nav/navbar';
import FeaturedPropertyCard from '@/components/cards/homepage';
import { Property } from '@/lib/types';
import { PROPERTIES, AGENT } from '@/lib/data';
import FilterModal, { FilterState, DEFAULT_FILTERS } from '@/components/filters/FilterModal';
import SplashScreen from '@/components/splash/SplashScreen';

const CATEGORIES = ['All', 'Apartment', 'House', 'Villa', 'Duplex', 'Penthouse'];

function parseMinRooms(roomStr?: string): number {
  if (!roomStr || roomStr === 'Any') return 0;
  return parseInt(roomStr.replace('+', ''), 10) || 0;
}

export const HomePage: React.FC = () => {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Compute active modal filter count (filters modified from default)
  const isFilterActive = useMemo(() => {
    return (
      appliedFilters.minPrice > DEFAULT_FILTERS.minPrice ||
      appliedFilters.maxPrice < DEFAULT_FILTERS.maxPrice ||
      appliedFilters.propertyType !== 'All' ||
      appliedFilters.beds !== 'Any' ||
      appliedFilters.baths !== 'Any' ||
      appliedFilters.amenities.length > 0
    );
  }, [appliedFilters]);

  // Filter listings based on Search Input, Category Pills, and Modal Filters
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((property) => {
      // 1. Text Search Filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          property.title.toLowerCase().includes(q) ||
          property.address.toLowerCase().includes(q) ||
          property.city.toLowerCase().includes(q) ||
          property.neighborhood.toLowerCase().includes(q) ||
          property.type.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // 2. Home Page Category Pill Filter
      if (selectedCategory && selectedCategory !== 'All') {
        const catLower = selectedCategory.toLowerCase();
        const typeLower = property.type.toLowerCase();
        const matchesCategory =
          typeLower.includes(catLower) ||
          (catLower === 'house' && (typeLower.includes('single family') || typeLower.includes('estate')));
        if (!matchesCategory) return false;
      }

      // 3. Modal Price Filter
      if (property.price < appliedFilters.minPrice) return false;
      if (appliedFilters.maxPrice < 3000000 && property.price > appliedFilters.maxPrice) return false;

      // 4. Modal Property Type Filter
      if (appliedFilters.propertyType && appliedFilters.propertyType !== 'All') {
        const modalTypeLower = appliedFilters.propertyType.toLowerCase();
        const propTypeLower = property.type.toLowerCase();
        const matchesModalType =
          propTypeLower.includes(modalTypeLower) ||
          (modalTypeLower === 'house' && (propTypeLower.includes('single family') || propTypeLower.includes('estate')));
        if (!matchesModalType) return false;
      }

      // 5. Beds & Baths Filter
      const minBeds = parseMinRooms(appliedFilters.beds);
      if (minBeds > 0 && property.beds < minBeds) return false;

      const minBaths = parseMinRooms(appliedFilters.baths);
      if (minBaths > 0 && property.baths < minBaths) return false;

      // 6. Amenities Filter
      if (appliedFilters.amenities && appliedFilters.amenities.length > 0) {
        const propAmenitiesLower = (property.amenities || []).map((a) => a.toLowerCase().replace(/[\s_]+/g, ''));
        const propFeaturesLower = (property.features || []).map((f) => f.toLowerCase().replace(/[\s_]+/g, ''));

        for (const amenityId of appliedFilters.amenities) {
          const cleanId = amenityId.toLowerCase().replace(/[\s_]+/g, '');
          const hasAmenity =
            propAmenitiesLower.some((a) => a.includes(cleanId) || cleanId.includes(a)) ||
            propFeaturesLower.some((f) => f.includes(cleanId) || cleanId.includes(f));
          if (!hasAmenity) return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedCategory, appliedFilters]);

  const handleResetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setAppliedFilters(DEFAULT_FILTERS);
  };

  return (
    <div className="min-h-screen bg-[#F3F7F4] text-slate-800 pb-24 max-w-md mx-auto relative shadow-2xl rounded-3xl overflow-hidden border border-slate-200/60 font-sans">

      {/* Animated Flash / Splash Screen Intro */}
      {showSplash && (
        <SplashScreen onFinish={() => setShowSplash(false)} durationMs={2800} />
      )}

      {/* 1. Header: Featured Real Estate Agent Card */}
      <header className="px-5 pt-6 pb-2">
        <div className="relative bg-[#042F2C] text-white p-4 rounded-3xl shadow-xl overflow-hidden border border-emerald-900/40">
          {/* Subtle background glow effect */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Top Row: Tag & Notification */}
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1 bg-emerald-800/60 text-emerald-200 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-500/20 uppercase tracking-wider">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              Verified Advisor
            </span>

            <button
              type="button"
              aria-label="Notifications"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white backdrop-blur-xs transition-colors"
            >
              <Bell className="w-4 h-4" />
            </button>
          </div>

          {/* Middle Row: Agent Photo & Bio Details */}
          <div
            onClick={() => router.push('/about')}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            {/* Agent Photo */}
            <div className="relative shrink-0">
              <img
                src={AGENT.avatar}
                alt={AGENT.name}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-emerald-400/40 shadow-md group-hover:scale-105 transition-transform"
              />
              <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-[#042F2C] rounded-full" />
            </div>

            {/* Agent Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-base font-bold text-white truncate group-hover:text-emerald-300 transition-colors">
                  {AGENT.name}
                </h2>
                <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-xs text-emerald-200/90 font-medium truncate mb-1">
                {AGENT.title}
              </p>
              
              {/* Rating & Metric Pill */}
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/20">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  4.9
                </span>
                <span className="text-[11px] text-emerald-100/70 font-semibold">
                  100+ Happy Clients
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Action Strip */}
          <div className="mt-3.5 pt-3 border-t border-emerald-900/60 flex items-center justify-between gap-2">
            <span className="text-[11px] text-emerald-200/80 font-medium truncate">
              Need expert advice on a home?
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`tel:${AGENT.phone}`}
                className="inline-flex items-center gap-1 bg-white text-[#042F2C] hover:bg-emerald-100 text-xs font-bold px-3 py-1.5 rounded-xl transition-all shadow-xs active:scale-95"
              >
                <Phone className="w-3.5 h-3.5 text-[#042F2C]" />
                <span>Call</span>
              </a>
              <button
                type="button"
                onClick={() => router.push('/about')}
                className="inline-flex items-center gap-0.5 bg-emerald-800/80 hover:bg-emerald-800 text-white text-xs font-semibold px-2.5 py-1.5 rounded-xl transition-all border border-emerald-500/20 active:scale-95"
              >
                <span>Profile</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Search Input & Filter Button */}
      <section className="px-5 my-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search property, location..."
              className="w-full bg-white pl-11 pr-9 py-3 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-800/20 border border-slate-200/80 shadow-sm transition-all"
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

          {/* Filter Button with Dynamic Active Badge */}
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            aria-label="Filter Options"
            className={`relative w-11 h-11 border rounded-2xl flex items-center justify-center transition-all shadow-sm shrink-0 active:scale-95 ${
              isFilterActive
                ? 'bg-[#042F2C] text-white border-[#042F2C]'
                : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal className="w-5 h-5" />
            {isFilterActive && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
            )}
          </button>
        </div>
      </section>

      {/* Filter Bottom Sheet Modal */}
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        initialFilters={appliedFilters}
        totalResultsCount={filteredProperties.length}
        onApplyFilters={(filters) => setAppliedFilters(filters)}
      />

      {/* 3. Category Filter Pills */}
      <section className="px-5 my-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 ${
                  isActive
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
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0">Filters:</span>
          {appliedFilters.propertyType !== 'All' && (
            <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
              Type: {appliedFilters.propertyType}
            </span>
          )}
          {(appliedFilters.minPrice > DEFAULT_FILTERS.minPrice || appliedFilters.maxPrice < DEFAULT_FILTERS.maxPrice) && (
            <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
              ${(appliedFilters.minPrice / 1000).toFixed(0)}k - ${appliedFilters.maxPrice >= 3000000 ? '3M+' : `${(appliedFilters.maxPrice / 1000).toFixed(0)}k`}
            </span>
          )}
          {appliedFilters.beds !== 'Any' && (
            <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
              {appliedFilters.beds} Beds
            </span>
          )}
          {appliedFilters.baths !== 'Any' && (
            <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
              {appliedFilters.baths} Baths
            </span>
          )}
          {appliedFilters.amenities.length > 0 && (
            <span className="inline-flex items-center gap-1 bg-[#EBF3ED] text-[#042F2C] text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-800/10 shrink-0">
              {appliedFilters.amenities.length} Amenities
            </span>
          )}
          <button
            type="button"
            onClick={handleResetAllFilters}
            className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline underline-offset-2 shrink-0 ml-auto"
          >
            Clear All
          </button>
        </section>
      )}

      {/* 4. Filtered Listings Section */}
      <section className="px-5 my-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <h2 className="text-base font-bold text-slate-900">Properties</h2>
            <span className="text-xs font-semibold text-slate-500">
              ({filteredProperties.length} {filteredProperties.length === 1 ? 'found' : 'found'})
            </span>
          </div>
          {(isFilterActive || searchQuery || selectedCategory !== 'All') && (
            <button
              onClick={handleResetAllFilters}
              className="text-xs font-semibold text-emerald-800 hover:underline"
            >
              Reset Filters
            </button>
          )}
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
              <p className="text-xs text-slate-500 mt-1">Try broadening your search criteria or resetting filters.</p>
            </div>
            <button
              type="button"
              onClick={handleResetAllFilters}
              className="px-4 py-2 bg-[#042F2C] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-emerald-950 transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      <NavBar />
    </div>
  );
};

export default HomePage;
