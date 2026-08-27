"use client";

import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Heart,
  Share2,
  BedDouble,
  Bath,
  Maximize2,
  MapPin,
  ChevronRight,
  ShieldCheck,
  Calculator,
  CheckCircle2,
  Home,
  Wind,
  UtensilsCrossed
} from 'lucide-react';
import { PROPERTIES } from '@/lib/data';
import { Property } from '@/lib/types';

interface PropertyDetailPageProps {
  property?: Property;
  onBack?: () => void;
}

export const PropertyDetailPage: React.FC<PropertyDetailPageProps> = ({
  property: propOverride,
  onBack,
}) => {
  const router = useRouter();
  const params = useParams();

  // 1. Resolve property by URL id, prop override, or fallback
  const propertyId = params?.id as string;
  const property: Property =
    propOverride ||
    PROPERTIES.find((p) => p.id === propertyId) ||
    PROPERTIES[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  // Safe gallery — images is string[], never nest it
  const gallery = property.images?.length ? property.images : [];

  const locationString = [
    property.firstSpecificPlace,
    property.secondSpecificPlace,
    property.city
  ].filter(Boolean).join(', ');

  const estimatedMortgage = Math.round(property.price * 0.0045);

  const handleBack = () => {
    if (onBack) onBack();
    else router.back();
  };

  const listingTypeLabel = property.listingType === 'buy' ? 'For Sale' : 'For Rent';
  const priceLabel = property.listingType === 'buy' ? 'Total Price' : 'Monthly Rent';

  return (
    <div className="min-h-screen bg-[#F3F7F4] text-slate-800 pb-28 max-w-md mx-auto relative shadow-2xl rounded-3xl overflow-hidden border border-slate-200/60 font-sans">

      {/* Top Image Gallery & Action Overlay */}
      <div className="relative h-80 w-full bg-slate-900">
        {gallery.length > 0 ? (
          <img
            src={gallery[activeImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover transition-all duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
            <Home className="w-12 h-12" />
          </div>
        )}

        {/* Navigation Header Actions */}
        <div className="absolute top-6 left-5 right-5 flex items-center justify-between z-10">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-800 hover:bg-white transition-colors shadow-sm active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Share property"
              className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-800 hover:bg-white transition-colors shadow-sm active:scale-95"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsSaved(!isSaved)}
              aria-label="Save property"
              className={`w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-colors shadow-sm active:scale-95 ${isSaved
                  ? 'bg-red-500 text-white'
                  : 'bg-white/80 text-slate-800 hover:bg-white'
                }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Gallery Thumbnail Strip & Image Counter */}
        {gallery.length > 0 && (
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-[70%] no-scrollbar">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-10 h-10 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${activeImageIndex === idx
                      ? 'border-white scale-105'
                      : 'border-transparent opacity-60'
                    }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div className="bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-full shrink-0">
              {activeImageIndex + 1} / {gallery.length} Photos
            </div>
          </div>
        )}
      </div>

      {/* Main Details Body */}
      <div className="px-5 pt-5 flex flex-col gap-5">

        {/* Title & Tag Section */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <span className="bg-[#E3EFE7] text-[#042F2C] text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-emerald-800/10 uppercase tracking-wider">
                {listingTypeLabel}
              </span>
              {property.badge && (
                <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-amber-200 uppercase tracking-wider">
                  {property.badge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-slate-500 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-800" />
              <span className="font-medium">Verified Listing</span>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 leading-tight">{property.title}</h1>

          <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-1.5">
            <MapPin className="w-4 h-4 text-emerald-800 shrink-0" />
            <span className="truncate">{locationString}</span>
          </div>

          {property.type && (
            <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-1">
              <Home className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
              <span className="font-medium">{property.type}</span>
            </div>
          )}
        </div>

        {/* Metric Overview Grid */}
        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
            Key Features
          </h2>
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-xs">
              <BedDouble className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-xs font-bold text-slate-900">{property.beds}</span>
              <span className="text-[10px] text-slate-400 font-medium">Beds</span>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-xs">
              <Bath className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-xs font-bold text-slate-900">{property.baths}</span>
              <span className="text-[10px] text-slate-400 font-medium">Baths</span>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-xs">
              <Maximize2 className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-xs font-bold text-slate-900">{property.meterSquare}</span>
              <span className="text-[10px] text-slate-400 font-medium">m²</span>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-xs">
              <Wind className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-xs font-bold text-slate-900">{property.balconies}</span>
              <span className="text-[10px] text-slate-400 font-medium">Balconies</span>
            </div>
          </div>

          {property.kitchen > 0 && (
            <div className="mt-2 flex items-center gap-2 bg-white p-2.5 rounded-2xl border border-slate-200/80 shadow-xs w-fit">
              <UtensilsCrossed className="w-4 h-4 text-emerald-900" />
              <span className="text-xs font-bold text-slate-900">{property.kitchen}</span>
              <span className="text-[10px] text-slate-400 font-medium">
                Kitchen{property.kitchen > 1 ? 's' : ''}
              </span>
            </div>
          )}
        </section>

        {/* Property Description */}
        {property.description && (
          <section>
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              About Property
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {property.description}
            </p>
          </section>
        )}

        {/* Amenities and Features */}
        {((property.amenities?.length ?? 0) > 0 || (property.features?.length ?? 0) > 0) && (
          <section>
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Amenities
            </h2>
            <div className="flex flex-wrap gap-2">
              {[...(property.amenities || []), ...(property.features || [])].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 bg-white border border-slate-200/80 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-700 shadow-2xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Mortgage Estimation — only for buy listings */}
        {property.listingType === 'buy' && (
          <section className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center justify-between cursor-pointer hover:border-slate-300 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EBF3ED] flex items-center justify-center text-emerald-900 shrink-0">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-medium">Est. Mortgage Payment</p>
                <p className="text-sm font-bold text-slate-900">
                  ${estimatedMortgage.toLocaleString()}{' '}
                  <span className="text-xs font-normal text-slate-500">/ mo</span>
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </section>
        )}
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 px-5 py-3.5 flex items-center justify-between z-50 shadow-lg">
        <div>
          <span className="text-[10px] font-medium text-slate-400 block uppercase">
            {priceLabel}
          </span>
          <span className="text-lg font-extrabold text-slate-900">
            ${property.price.toLocaleString()}
          </span>
        </div>

        <button
          type="button"
          className="bg-[#042F2C] hover:bg-emerald-950 text-white font-semibold text-xs px-6 py-3 rounded-2xl transition-all shadow-md shadow-emerald-950/20 active:scale-[0.98]"
        >
          Book Tour Now
        </button>
      </div>
    </div>
  );
};

export default PropertyDetailPage;