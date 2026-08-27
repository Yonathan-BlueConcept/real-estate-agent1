"use client"
import { Phone, ShieldCheck } from 'lucide-react';
import { AGENT } from '@/lib/data';
import { useRouter } from 'next/navigation';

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
            </div>
        </header>
    );
}