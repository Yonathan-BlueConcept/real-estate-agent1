"use client"
import { Phone, ShieldCheck, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const AGENT = {
    name: 'Realtor Bisrat',
    title: 'Professional Real Estate Sales Consultant',
    username: 'https://t.me/bii_yu',
    phone: '+251998878106',
    avatar:
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/biya%20profile%20pic.jpg',
    secondAvatar: "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/second%20profile%20pic.jpg",
    bio: "As a dedicated real estate professional at Temer Real Estate, I help clients find properties that match their lifestyle, needs, and investment goals.",
    metrics: [
        { label: 'Sold Multiple Properties', icon: 'dollar' },
        { label: 'Happy Families', icon: 'home' },
        { label: 'Years of Experience', icon: 'award' },
        { label: '4.9 Rating', icon: 'star' },
    ],
    specialties: [
        "Residential Sales",
        "Property Rental",
        "Real Estate Consultancy",
        "Property Investment"
    ],
    testimonials: [],
};

export default function AgentAppBar() {
    const router = useRouter();
    const tickerText = "ስለ ቴምር ፕሮፐርቲስ ሙሉ መረጃ ከፈለጋችሁ ከታች ያለውን የስልክ ወይም የሜሴጅ በተን ይጫኑ። If you want complete information about Temer Properties, click the phone or message button below.";

    return (
        <header className="sticky top-0 z-50 px-4 py-3 bg-[#042F2C]/95 backdrop-blur-md border-b border-emerald-900/40 shadow-lg rounded-b-xl max-w-md mx-auto space-y-2.5">
            {/* 1. Header Row: Profile Info */}
            <div
                onClick={() => router.push('/about')}
                className="flex items-center gap-3 cursor-pointer group min-w-0"
            >
                <div className="relative shrink-0">
                    <img
                        src={AGENT.avatar}
                        alt={AGENT.name}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-400/50 shadow-sm group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#042F2C] rounded-full" />
                </div>

                <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1.5">
                        <h2 className="text-sm font-bold text-white truncate group-hover:text-emerald-300 transition-colors">
                            {AGENT.name}
                        </h2>
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    </div>
                    <span className="text-[11px] text-emerald-200/80 font-medium truncate">
                        {AGENT.title}
                    </span>
                </div>
            </div>

            {/* 2. TV-Style Non-Stop Auto-Scrolling Banner */}
            <div className="relative flex overflow-hidden bg-emerald-950/70 border border-emerald-800/40 rounded-lg py-2 shadow-inner group">
                {/* Visual Vignette Effect on Edges */}
                <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-[#042F2C] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-[#042F2C] to-transparent z-10 pointer-events-none" />

                {/* Duplicated track for seamless infinite looping */}
                <div className="flex shrink-0 animate-ticker min-w-full items-center justify-around gap-6 group-hover:[animation-play-state:paused]">
                    <span className="text-xs text-emerald-100 font-medium whitespace-nowrap pr-4">
                        {tickerText}
                    </span>
                </div>
                <div className="flex shrink-0 animate-ticker min-w-full items-center justify-around gap-6 group-hover:[animation-play-state:paused]" aria-hidden="true">
                    <span className="text-xs text-emerald-100 font-medium whitespace-nowrap pr-4">
                        {tickerText}
                    </span>
                </div>
            </div>

            {/* 3. Action Buttons Below Text Banner */}
            <div className="flex items-center gap-2 pt-1">
                <a
                    href={`tel:${AGENT.phone}`}
                    aria-label={`Call ${AGENT.name}`}
                    className="flex-1 py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#042F2C] font-semibold text-xs flex items-center justify-center gap-2 shadow-md hover:shadow-emerald-500/20 active:scale-95 transition-all"
                >
                    <Phone className="w-3.5 h-3.5 fill-current text-[#042F2C]" />
                    <span>Call Agent</span>
                </a>

                <a
                    href={AGENT.username}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Send message to ${AGENT.name}`}
                    className="flex-1 py-2 px-3 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 border border-emerald-500/30 font-semibold text-xs flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
                >
                    <Send className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/20" />
                    <span>Send Message</span>
                </a>
            </div>
        </header>
    );
}