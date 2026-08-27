'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
    Heart,
    BedDouble,
    Bath,
    Maximize2,
    MapPin,
    Utensils,
    Wind
} from 'lucide-react';

import { Property } from '@/lib/types';
import { useAppStore } from '@/store/useAppStore';

export default function FeaturedPropertyCard({ property }: { property: Property }): React.JSX.Element {
    const router = useRouter();
    const favorites = useAppStore((s) => s.favorites);
    const toggleFavorite = useAppStore((s) => s.toggleFavorite);

    const isFav = favorites.includes(property.id);

    const imageUrl = property.images?.[0] || '';

    // Format location using the updated data structure fields
    const locationParts = [
        property.firstSpecificPlace,
        property.secondSpecificPlace,
        property.city
    ].filter(Boolean);
    const locationText = locationParts.join(', ');

    const handleCardClick = () => {
        router.push(`/listings/${property.id}`);
    };

    const handleHeartClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(property.id);
    };

    return (
        <div
            onClick={handleCardClick}
            className="bg-white rounded-3xl p-3 border border-slate-200/80 shadow-sm cursor-pointer hover:shadow-md transition-shadow group mb-4"
        >
            {/* Main Image Container */}
            <div className="relative h-56 rounded-2xl overflow-hidden mb-3">
                <img
                    src={imageUrl}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Favorite Button */}
                <button
                    type="button"
                    onClick={handleHeartClick}
                    aria-label={isFav ? "Remove from saved" : "Save to favorites"}
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all shadow-sm active:scale-90 z-10 ${isFav
                        ? 'bg-rose-500 text-white'
                        : 'bg-white/80 text-slate-700 hover:text-rose-500 hover:bg-white'
                        }`}
                >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                </button>

                {/* Dynamic Property Badges (Top Left) */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start z-10">
                    {property.badge && (
                        <span className="bg-amber-500/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                            {property.badge}
                        </span>
                    )}
                    <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold capitalize px-2.5 py-1 rounded-full border border-white/10">
                        For {property.listingType}
                    </span>
                </div>

                {/* Price Badge (Bottom Left) */}
                <div className="absolute bottom-3 left-3 bg-[#042F2C]/90 backdrop-blur-md text-emerald-300 text-xs font-semibold px-3 py-1.5 rounded-full border border-emerald-500/20">
                    ${property.price.toLocaleString()}
                    {property.listingType === 'rent' && <span className="text-[10px] text-emerald-200/80"> / mo</span>}
                </div>
            </div>

            {/* Title & Location */}
            <div className="px-1 mb-3">
                <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-[#042F2C] transition-colors line-clamp-1">
                    {property.title}
                </h3>
                {locationText && (
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1 truncate">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{locationText}</span>
                    </p>
                )}
            </div>

            {/* Grid Metrics Badges */}
            <div className="grid grid-cols-4 gap-1.5">
                <div className="bg-[#EBF3ED] p-2 rounded-xl flex flex-col items-center justify-center text-center">
                    <BedDouble className="w-3.5 h-3.5 text-emerald-900 mb-0.5" />
                    <span className="text-[11px] font-bold text-slate-900">{property.beds} Beds</span>
                </div>
                <div className="bg-[#EBF3ED] p-2 rounded-xl flex flex-col items-center justify-center text-center">
                    <Bath className="w-3.5 h-3.5 text-emerald-900 mb-0.5" />
                    <span className="text-[11px] font-bold text-slate-900">{property.baths} Baths</span>
                </div>
                <div className="bg-[#EBF3ED] p-2 rounded-xl flex flex-col items-center justify-center text-center">
                    <Maximize2 className="w-3.5 h-3.5 text-emerald-900 mb-0.5" />
                    <span className="text-[11px] font-bold text-slate-900">{property.meterSquare} sqmt</span>
                </div>
                <div className="bg-[#EBF3ED] p-2 rounded-xl flex flex-col items-center justify-center text-center">
                    {property.balconies > 0 ? (
                        <>
                            <Wind className="w-3.5 h-3.5 text-emerald-900 mb-0.5" />
                            <span className="text-[11px] font-bold text-slate-900">{property.balconies} Balc.</span>
                        </>
                    ) : (
                        <>
                            <Utensils className="w-3.5 h-3.5 text-emerald-900 mb-0.5" />
                            <span className="text-[11px] font-bold text-slate-900">{property.kitchen} Kitch.</span>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}