"use client"
import React, { useState } from 'react';
import {
    Search,

    Home,
    Calendar,
    User,

} from 'lucide-react';


function NavBar() {
    const [activeTab, setActiveTab] = useState<'home' | 'search' | 'saved' | 'profile'>('home');

    return (
        <div>
            {/* 6. Solid Anchored Bottom Navigation Bar (Accessibility Fix) */}
            <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between z-50">
                <button
                    onClick={() => setActiveTab('home')}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-[#042F2C]' : 'text-slate-400 hover:text-slate-600'}`}
                >
                    <Home className="w-5 h-5" />
                    <span className="text-[10px] font-semibold">Home</span>
                </button>

                <button
                    onClick={() => setActiveTab('search')}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'search' ? 'text-[#042F2C]' : 'text-slate-400 hover:text-slate-600'}`}
                >
                    <Search className="w-5 h-5" />
                    <span className="text-[10px] font-semibold">Explore</span>
                </button>

                <button
                    onClick={() => setActiveTab('saved')}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'saved' ? 'text-[#042F2C]' : 'text-slate-400 hover:text-slate-600'}`}
                >
                    <Calendar className="w-5 h-5" />
                    <span className="text-[10px] font-semibold">Bookings</span>
                </button>

                <button
                    onClick={() => setActiveTab('profile')}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-[#042F2C]' : 'text-slate-400 hover:text-slate-600'}`}
                >
                    <User className="w-5 h-5" />
                    <span className="text-[10px] font-semibold">Profile</span>
                </button>
            </nav>
        </div>
    )
}

export default NavBar