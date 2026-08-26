'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Heart,
  BedDouble,
  Bath,
  Maximize2
} from 'lucide-react';

import { Property } from '@/lib/types';
import { useAppStore } from '@/store/useAppStore';

export default function FeaturedPropertyCard({ property }: { property: Property }): React.JSX.Element {
    const router = useRouter();
    const favorites = useAppStore((s) => s.favorites);
    const toggleFavorite = useAppStore((s) => s.toggleFavorite);

    const isFav = favorites.includes(property.id);

    const imageUrl = property.images?.[0] || '';
    const locationText = property.address ? `${property.address}, ${property.city}` : (property.city || '');
    const titleText = property.title;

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
                    alt={titleText}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <button
                    type="button"
                    onClick={handleHeartClick}
                    aria-label={isFav ? "Remove from saved" : "Save to favorites"}
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all shadow-sm active:scale-90 z-10 ${
                        isFav
                            ? 'bg-rose-500 text-white'
                            : 'bg-white/80 text-slate-700 hover:text-rose-500 hover:bg-white'
                    }`}
                >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                </button>
                <div className="absolute bottom-3 left-3 bg-[#042F2C]/90 backdrop-blur-md text-emerald-300 text-xs font-semibold px-3 py-1.5 rounded-full border border-emerald-500/20">
                    ${property.price.toLocaleString()}
                </div>
            </div>

            {/* Title & Location */}
            <div className="px-1 mb-3">
                <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-[#042F2C] transition-colors">
                    {titleText}
                </h3>
                <p className="text-xs text-slate-500">{locationText}</p>
            </div>

            {/* Bento-Grid Metric Badges */}
            <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#EBF3ED] p-2.5 rounded-xl flex flex-col items-center justify-center text-center">
                    <BedDouble className="w-4 h-4 text-emerald-900 mb-1" />
                    <span className="text-xs font-bold text-slate-900">{property.beds} Beds</span>
                </div>
                <div className="bg-[#EBF3ED] p-2.5 rounded-xl flex flex-col items-center justify-center text-center">
                    <Bath className="w-4 h-4 text-emerald-900 mb-1" />
                    <span className="text-xs font-bold text-slate-900">{property.baths} Baths</span>
                </div>
                <div className="bg-[#EBF3ED] p-2.5 rounded-xl flex flex-col items-center justify-center text-center">
                    <Maximize2 className="w-4 h-4 text-emerald-900 mb-1" />
                    <span className="text-xs font-bold text-slate-900">{property.sqft} sqft</span>
                </div>
            </div>
        </div>
    );
}

