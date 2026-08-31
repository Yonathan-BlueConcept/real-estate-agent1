"use client"
import { Phone, ShieldCheck, Send } from 'lucide-react';

import { useRouter } from 'next/navigation';
export const AGENT = {
    name: 'Realtor Bisrat',
    title: 'Professional Realestate sales consultant',
    username: 'https://t.me/bii_yu',
    phone: '+251998878106',
    avatar:
        'https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/biya%20profile%20pic.jpg',
    secondAvatar: "https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/second%20profile%20pic.jpg",
    bio: "As a dedicated real estate professional at Temer Real Estate, I help clients find properties that match their lifestyle, needs, and investment goals. Whether you're looking to buy, sell, rent, or invest, I provide reliable guidance and personalized support throughout the process.My focus is simple: understand what you need and help you find the right property with confidence.",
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
    testimonials: [
        // {
        //   name: 'James & Maria C.',
        //   text: 'Sophia found us our dream home in two weeks. Her negotiation saved us $40k.',
        //   avatar:
        //     'https://images.unsplash.com/photo-1507003211169-0a65dd1ce1f1?q=80&w=200&auto=format&fit=crop',
        // },
        // {
        //   name: 'David L.',
        //   text: 'Best real estate experience we have ever had. Professional, responsive, and genuinely caring.',
        //   avatar:
        //     'https://images.unsplash.com/photo-1500648767791-00d996f8c8e2?q=80&w=200&auto=format&fit=crop',
        // },
        // {
        //   name: 'Priya & Anand S.',
        //   text: 'She understood exactly what we wanted and delivered. Highly recommend.',
        //   avatar:
        //     'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
        // },
    ],
};




export default function AgentAppBar() {
    const router = useRouter();
    return (
        <header className="sticky top-0 z-50 px-4 py-3 bg-[#042F2C]/95 backdrop-blur-md border-b border-emerald-900/40 shadow-lg rounded-b-lg">
            <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
                {/* Agent Profile & Info */}
                <div
                    onClick={() => router.push('/about')}
                    className="flex items-center gap-3 cursor-pointer group min-w-0"
                >
                    {/* Avatar with Online Badge */}
                    <div className="relative shrink-0">
                        <img
                            src={AGENT.avatar}
                            alt={AGENT.name}
                            className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-400/50 shadow-sm group-hover:scale-105 transition-transform"
                        />
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#042F2C] rounded-full" />
                    </div>

                    {/* Name & Badge */}
                    <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1.5">
                            <h2 className="text-sm font-bold text-white truncate group-hover:text-emerald-300 transition-colors">
                                {AGENT.name}
                            </h2>
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        </div>
                        <span className="text-[11px] text-emerald-200/80 font-medium truncate">
                            {AGENT.title || 'Real Estate Advisor'}
                        </span>
                    </div>
                </div>

                {/* Action: Call Button */}
                <a
                    href={`tel:${AGENT.phone}`}
                    aria-label={`Call ${AGENT.name}`}
                    className="shrink-0 w-9 h-9 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#042F2C] flex items-center justify-center shadow-md hover:shadow-emerald-500/20 active:scale-90 transition-all"
                >
                    <Phone className="w-4 h-4 fill-current text-[#042F2C]" />
                </a>

                <a
                    href={`${AGENT.username}`}
                    aria-label={`Call ${AGENT.name}`}
                    className="shrink-0 w-9 h-9 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#042F2C] flex items-center justify-center shadow-md hover:shadow-emerald-500/20 active:scale-90 transition-all"
                >
                    <Send className="w-4 h-4 fill-current text-[#042F2C]" />
                </a>
            </div>
        </header>
    );
}