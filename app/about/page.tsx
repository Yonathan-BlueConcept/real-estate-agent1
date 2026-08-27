"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ShieldCheck,
  Award,
  Building2,
  Phone,
  MessageSquare,
  Star,
  MapPin,
  Calendar,
  Heart,
  Share2,
  CheckCircle2,
} from 'lucide-react';
import BookingModal from '@/components/booking/BookingModal';
import { AGENT } from '@/lib/data';
import AgentAppBar from '@/components/cards/advisorcard';

// interface FeaturedAgent {
//   name: string;
//   title: string;
//   agency: string;
//   location: string;
//   phone: string;
//   avatar: string;
//   experienceYears: number;
//   activeListings: number;
//   totalVolume: string;
//   rating: number;
//   reviewsCount: number;
//   bio: string;
//   specialties: string[];
//   recentReview: {
//     clientName: string;
//     comment: string;
//     rating: number;
//   };
// }

// const AGENT: FeaturedAgent = {
//   name: 'Sophia Laurent',
//   title: 'Senior Executive Luxury Real Estate Advisor',
//   agency: 'Apex Luxury Estates',
//   location: 'Beverly Hills & Bay Area, CA',
//   phone: '+13105550100',
//   avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87774a8a2?auto=format&fit=crop&w=1200&q=80',
//   experienceYears: 12,
//   activeListings: 18,
//   totalVolume: '$420M+',
//   rating: 4.9,
//   reviewsCount: 142,
//   bio: 'Specializing in ultra-luxury waterfront properties, architectural masterpieces, and high-yield estate investments. Recognized as a Top 1% Producer in California for 6 consecutive years.',
//   specialties: ['Waterfront Mansions', 'Architectural Moderns', 'Investment Portfolios'],
//   recentReview: {
//     clientName: 'James & Maria C.',
//     comment: 'Sophia made finding our dream home in Beverly Hills entirely seamless. Her market insight and negotiation skills are unmatched.',
//     rating: 5
//   }
// };

export const AboutPage: React.FC = () => {
  const router = useRouter();
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);

  const handleCall = () => {
    window.location.href = `tel:${AGENT.phone}`;
  };

  const handleMessage = () => {
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F3F7F4] text-slate-800 pb-28 max-w-md mx-auto relative shadow-2xl overflow-hidden border border-slate-200/60 font-sans">

      {/* 1. Large Agent Hero Portrait & Floating Overlays */}
      <div className="relative h-96 w-full bg-slate-900">
        <img
          src={AGENT.secondAvatar}
          alt={AGENT.name}
          className="w-full h-full object-cover object-top"
        />

        {/* Subtle Dark Gradient Overlay for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-slate-950/40" />

        {/* Top Header Controls */}
        <div className="absolute top-6 left-5 right-5 flex items-center justify-between z-10">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-800 hover:bg-white transition-colors shadow-sm active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Share profile"
              className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-800 hover:bg-white transition-colors shadow-sm active:scale-95"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsSaved(!isSaved)}
              aria-label="Save agent"
              className={`w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-colors shadow-sm active:scale-95 ${isSaved ? 'bg-red-500 text-white' : 'bg-white/80 text-slate-800 hover:bg-white'
                }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div> */}
        </div>

        {/* Hero Title Overlay */}
        <div className="absolute bottom-5 left-5 right-5 text-white z-10">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Premier Agent
            </span>
            {/* <span className="bg-white/20 backdrop-blur-md text-emerald-300 text-[10px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {AGENT.rating} ({AGENT.reviewsCount})
            </span> */}
          </div>

          <h1 className="text-2xl font-extrabold leading-tight tracking-tight">{AGENT.name}</h1>
          <p className="text-xs text-emerald-200 font-medium">{AGENT.title}</p>

          {/* <div className="flex items-center gap-1 text-[11px] text-slate-300 mt-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>{AGENT.location}</span>
          </div> */}
        </div>
      </div>

      {/* 2. Main Content Container */}
      <div className="px-5 pt-5 flex flex-col gap-5">

        {/* Bento-Grid Metric Highlights */}
        {/* <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Track Record</h2>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-sm">
              <Award className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-base font-extrabold text-slate-900">{AGENT.experienceYears}+ Yrs</span>
              <span className="text-[10px] text-slate-400 font-medium">Experience</span>
            </div>

            <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-sm">
              <Building2 className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-base font-extrabold text-slate-900">{AGENT.activeListings}</span>
              <span className="text-[10px] text-slate-400 font-medium">Active Homes</span>
            </div>

            <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-900 mb-1" />
              <span className="text-base font-extrabold text-slate-900">{AGENT.totalVolume}</span>
              <span className="text-[10px] text-slate-400 font-medium">Closed Volume</span>
            </div>
          </div>
        </section> */}

        {/* Agent Bio & Specialties */}
        <section className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">About {AGENT.name}</h2>
          <p className="text-xs text-slate-600 leading-relaxed">{AGENT.bio}</p>

          <div className="pt-2 border-t border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Specializations</span>
            <div className="flex flex-wrap gap-1.5">
              {AGENT.specialties.map((item, idx) => (
                <span
                  key={idx}
                  className="bg-[#EBF3ED] text-[#042F2C] text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-emerald-900/10"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
        <div className="my-6"><AgentAppBar /></div>



        {/* Schedule Consultation Card */}
        {/* <section className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div className="space-y-0.5">
            <h3 className="text-xs font-bold text-slate-900">Book a Private Tour</h3>
            <p className="text-[11px] text-slate-500">In-person or live video walkthrough</p>
          </div>
          <button
            type="button"
            onClick={() => setIsBookingOpen(true)}
            className="px-3.5 py-2 bg-[#042F2C] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs hover:bg-emerald-950 transition-colors active:scale-95"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Tour</span>
          </button>
        </section> */}

        {/* Client Review Highlight */}
        {/* <section className="bg-[#042F2C] rounded-2xl p-4 text-white shadow-md">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1">
              {[...Array(AGENT.recentReview.rating)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[10px] text-emerald-300 font-medium">Verified Client</span>
          </div>

          <p className="text-xs italic text-emerald-50/90 leading-relaxed mb-2">
            "{AGENT.recentReview.comment}"
          </p>

          <p className="text-[11px] font-bold text-emerald-200 text-right">
            — {AGENT.recentReview.clientName}
          </p>
        </section> */}

      </div>

      {/* 3. Sticky Direct Contact Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 px-5 py-3.5 flex items-center gap-3 z-50">
        <button
          type="button"
          onClick={handleMessage}
          className="flex-1 bg-[#EBF3ED] hover:bg-emerald-100 text-[#042F2C] text-xs font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-colors active:scale-95"
        >
          <MessageSquare className="w-4 h-4" />
          Message Agent
        </button>

        <button
          type="button"
          onClick={handleCall}
          className="flex-1 bg-[#042F2C] hover:bg-emerald-950 text-white text-xs font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-md shadow-emerald-950/20 active:scale-95"
        >
          <Phone className="w-4 h-4" />
          Call Agent
        </button>
      </div>

      {/* Viewing & Consultation Booking Modal */}
      <BookingModal
        open={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

    </div>
  );
};

export default AboutPage;