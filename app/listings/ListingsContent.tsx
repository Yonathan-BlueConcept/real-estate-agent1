"use client"
import React, { useState } from 'react';
import {
  ArrowLeft,
  Heart,
  Share2,
  BedDouble,
  Bath,
  Maximize2,
  Car,
  MapPin,
  Phone,
  MessageSquare,
  ChevronRight,
  ShieldCheck,
  Calculator
} from 'lucide-react';

interface Agent {
  name: string;
  role: string;
  avatar: string;
  phone: string;
}

interface PropertyDetails {
  id: string;
  title: string;
  address: string;
  city: string;
  price: number;
  rentOrSale: 'Rent' | 'Sale';
  images: string[];
  beds: number;
  baths: number;
  sqft: number;
  garage: number;
  description: string;
  agent: Agent;
  estimatedMortgage: number;
}

const PROPERTY_DATA: PropertyDetails = {
  id: '1',
  title: 'Sunrise Bay Ridge',
  address: '1240 Bayview Avenue',
  city: 'San Francisco, CA 94107',
  price: 875700,
  rentOrSale: 'Sale',
  images: [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
  ],
  beds: 4,
  baths: 3,
  sqft: 2450,
  garage: 2,
  description: 'A stunning modern architectural home featuring open-concept living spaces, panoramic ocean views, premium hardwood finishes, and an energy-efficient solar roof system.',
  agent: {
    name: 'Michael Johnson',
    role: 'Senior Real Estate Agent',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    phone: '+1 (555) 019-2834'
  },
  estimatedMortgage: 3810
};

export const PropertyDetailPage: React.FC = () => {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#F3F7F4] text-slate-800 pb-28 max-w-md mx-auto relative shadow-2xl rounded-3xl overflow-hidden border border-slate-200/60 font-sans">

      {/* 1. Top Image Gallery & Floating Action Overlay */}
      <div className="relative h-80 w-full bg-slate-900">
        <img
          src={PROPERTY_DATA.images[activeImageIndex]}
          alt={PROPERTY_DATA.title}
          className="w-full h-full object-cover transition-all duration-300"
        />

        {/* Header Actions */}
        <div className="absolute top-6 left-5 right-5 flex items-center justify-between z-10">
          <button
            aria-label="Go back"
            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-800 hover:bg-white transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              aria-label="Share property"
              className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-800 hover:bg-white transition-colors shadow-sm"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsSaved(!isSaved)}
              aria-label="Save property"
              className={`w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-colors shadow-sm ${isSaved ? 'bg-red-500 text-white' : 'bg-white/80 text-slate-800 hover:bg-white'
                }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-4 right-5 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
          {activeImageIndex + 1} / {PROPERTY_DATA.images.length} Photos
        </div>
      </div>

      {/* Main Content Area */}
      <div className="px-5 pt-5 flex flex-col gap-5">

        {/* 2. Property Overview Header */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="bg-[#E3EFE7] text-[#042F2C] text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-emerald-800/10 uppercase tracking-wider">
              For {PROPERTY_DATA.rentOrSale}
            </span>
            <div className="flex items-center gap-1 text-slate-500 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-800" />
              <span>Verified Listing</span>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 leading-tight">{PROPERTY_DATA.title}</h1>
          <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-1">
            <MapPin className="w-4 h-4 text-emerald-800 shrink-0" />
            <span>{PROPERTY_DATA.address}, {PROPERTY_DATA.city}</span>
          </div>
        </div>

        {/* 3. Design 4 Bento-Grid Metric Highlights */}
        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Key Features</h2>
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-sm">
              <BedDouble className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-xs font-bold text-slate-900">{PROPERTY_DATA.beds}</span>
              <span className="text-[10px] text-slate-400">Beds</span>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-sm">
              <Bath className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-xs font-bold text-slate-900">{PROPERTY_DATA.baths}</span>
              <span className="text-[10px] text-slate-400">Baths</span>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-sm">
              <Maximize2 className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-xs font-bold text-slate-900">{PROPERTY_DATA.sqft}</span>
              <span className="text-[10px] text-slate-400">Sqft</span>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-sm">
              <Car className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-xs font-bold text-slate-900">{PROPERTY_DATA.garage}</span>
              <span className="text-[10px] text-slate-400">Garage</span>
            </div>
          </div>
        </section>

        {/* 4. Description */}
        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">About Property</h2>
          <p className="text-xs text-slate-600 leading-relaxed">{PROPERTY_DATA.description}</p>
        </section>

        {/* 5. Financial & Mortgage Estimates Card */}
        <section className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF3ED] flex items-center justify-center text-emerald-900">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Est. Mortgage Payment</p>
              <p className="text-sm font-bold text-slate-900">${PROPERTY_DATA.estimatedMortgage.toLocaleString()} <span className="text-xs font-normal text-slate-500">/ mo</span></p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400" />
        </section>

        {/* 6. Agent Contact Card (Incorporated from Design 2) */}
        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Listed By</h2>
          <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={PROPERTY_DATA.agent.avatar}
                alt={PROPERTY_DATA.agent.name}
                className="w-11 h-11 rounded-full object-cover border border-slate-100"
              />
              <div>
                <h3 className="text-xs font-bold text-slate-900">{PROPERTY_DATA.agent.name}</h3>
                <p className="text-[10px] text-slate-500">{PROPERTY_DATA.agent.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                aria-label="Message agent"
                className="w-9 h-9 rounded-full bg-[#EBF3ED] text-emerald-900 flex items-center justify-center hover:bg-emerald-100 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
              <button
                aria-label="Call agent"
                className="w-9 h-9 rounded-full bg-[#042F2C] text-white flex items-center justify-center hover:bg-emerald-950 transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* 7. Sticky High-Conversion Bottom Bar (Incorporated from Design 1) */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 px-5 py-3.5 flex items-center justify-between z-50">
        <div>
          <span className="text-[10px] font-medium text-slate-400 block uppercase">Total Price</span>
          <span className="text-lg font-extrabold text-slate-900">${PROPERTY_DATA.price.toLocaleString()}</span>
        </div>

        <button className="bg-[#042F2C] hover:bg-emerald-950 text-white font-semibold text-xs px-6 py-3 rounded-2xl transition-all shadow-md shadow-emerald-950/20 active:scale-[0.98]">
          Book Tour Now
        </button>
      </div>

    </div>
  );
};

export default PropertyDetailPage;