"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ShieldCheck,
  Phone,
  MessageSquare,

} from 'lucide-react';
import BookingModal from '@/components/booking/BookingModal';
import { AGENT } from '@/lib/data';
import AgentAppBar from '@/components/cards/advisorcard';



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


        </div>

        {/* Hero Title Overlay */}
        <div className="absolute bottom-5 left-5 right-5 text-white z-10">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Premier Agent
            </span>

          </div>

          <h1 className="text-2xl font-extrabold leading-tight tracking-tight">{AGENT.name}</h1>
          <p className="text-xs text-emerald-200 font-medium">{AGENT.title}</p>


        </div>
      </div>

      {/* 2. Main Content Container */}
      <div className="px-5 pt-5 flex flex-col gap-5">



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