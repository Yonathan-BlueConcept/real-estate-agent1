'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Star, Sparkles, Building2, ArrowRight } from 'lucide-react';
import { AGENT } from '@/lib/data';
// import { AGENT } from '@/lib/data';


export interface SplashScreenProps {
  onFinish?: () => void;
  durationMs?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onFinish,
  durationMs = 3000,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, durationMs);

    return () => clearTimeout(timer);
  }, [durationMs]);

  const handleDismiss = () => {
    setIsVisible(false);
  };

  const handleExitComplete = () => {
    if (onFinish) {
      onFinish();
    }
    router.push('/home');
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {isVisible && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#042F2C] text-white max-w-md mx-auto overflow-hidden font-sans select-none"
        >
          {/* Ambient Glowing Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.15, 0.3, 0.15],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -top-20 -left-20 w-80 h-80 bg-emerald-500 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.1, 0.25, 0.1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1,
              }}
              className="absolute -bottom-20 -right-20 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"
            />
          </div>

          {/* Top Header: Brand Tag & Skip Action */}
          <div className="relative z-10 p-6 flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="flex items-center gap-1.5"
            >
              <Building2 className="w-5 h-5 text-emerald-400" />
              <span className="text-sm font-extrabold tracking-wider uppercase text-emerald-100">
                TEMER PROPERTIES
              </span>
            </motion.div>

            <motion.button
              type="button"
              onClick={handleDismiss}
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-xs font-semibold text-emerald-200/80 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10 transition-all flex items-center gap-1 active:scale-95"
            >
              <span>Skip</span>
              <ArrowRight className="w-3 h-3 text-emerald-400" />
            </motion.button>
          </div>

          {/* STEP 1: Temer Logo Entrance */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative w-40 h-40 overflow-hidden shadow-2xl mx-auto my-2"
          >
            <img
              src="https://qtbglyvbozgynuwlflaw.supabase.co/storage/v1/object/public/Bisrat%20Temer%20Properties/temer_properties_logo-removebg-preview.png"
              alt="temer real estate logo"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Main Hero Content: Agent Showcase */}
          <div className="relative z-10 px-6 flex flex-col items-center text-center my-auto">

            {/* STEP 2: Agent Avatar Portrait */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.7 }}
              className="relative mb-6"
            >
              {/* Outer pulsing ring */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 3.0,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -inset-3 rounded-full bg-emerald-400/20 blur-md"
              />

              {/* Agent Image */}
              <div className="relative w-44 h-44 rounded-full overflow-hidden border-4 border-emerald-400/60 shadow-2xl">
                <img
                  src={AGENT.avatar}
                  alt={AGENT.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Verified Shield Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, delay: 1.0 }}
                className="absolute bottom-0 right-0 bg-emerald-500 text-white p-1.5 rounded-full border-2 border-[#042F2C] shadow-lg"
              >
                <ShieldCheck className="w-4 h-4" />
              </motion.div>
            </motion.div>

            {/* STEP 3: Details & Copy Elements */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.4 }}
              className="inline-flex items-center gap-1.5 bg-emerald-800/60 text-emerald-200 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-wider mb-3 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Premier Real Estate Advisor</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25, duration: 0.4 }}
              className="text-2xl font-black text-white tracking-tight leading-tight mb-1"
            >
              {AGENT.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.35, duration: 0.4 }}
              className="text-xs text-emerald-200/90 max-w-xs font-medium leading-relaxed mb-6"
            >
              Guiding you to your luxury dream home with unmatched market expertise.
            </motion.p>

            {/* STEP 4: Metric Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.4 }}
              className="grid grid-cols-3 gap-2 w-full max-w-xs"
            >
              <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10 text-center">
                <div className="flex items-center justify-center gap-0.5 text-amber-300 text-xs font-bold mb-0.5">
                  <Star className="w-3 h-3 fill-amber-300" />
                  <span>4.9</span>
                </div>
                <span className="text-[10px] text-emerald-200/80 font-medium block">Rating</span>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10 text-center">
                <span className="text-xs font-extrabold text-white block mb-0.5">100+</span>
                <span className="text-[10px] text-emerald-200/80 font-medium block">Families</span>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10 text-center">
                <span className="text-xs font-extrabold text-white block mb-0.5">$15M+</span>
                <span className="text-[10px] text-emerald-200/80 font-medium block">Sold</span>
              </div>
            </motion.div>
          </div>

          {/* STEP 5: Loading Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.3 }}
            className="relative z-10 p-6 space-y-2"
          >
            <div className="w-full h-1.5 bg-emerald-950/80 rounded-full overflow-hidden border border-emerald-800/40">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: durationMs / 1000, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-emerald-400 to-amber-300 rounded-full"
              />
            </div>
            <p className="text-[10px] text-center text-emerald-300/70 font-semibold uppercase tracking-widest">
              Loading Properties...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;