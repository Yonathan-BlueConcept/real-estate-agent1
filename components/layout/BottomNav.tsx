'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Heart, Award, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useTelegram } from '@/hooks/useTelegram';
import { cn } from '@/lib/utils';

const TABS = [
  { id: 'listings', label: 'Listings', icon: Home, href: '/home' },
  { id: 'saved', label: 'Saved', icon: Heart, href: '/saved' },
  { id: 'about', label: 'About', icon: Award, href: '/about' },
];

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  const favorites = useAppStore((s) => s.favorites);
  const { haptic, webApp } = useTelegram();

  // Strict route check: /listings/some-slug-or-id
  const isListingDetailPage = /^\/listings\/[^\/]+$/.test(pathname);

  // Sync Telegram WebApp Native BackButton
  useEffect(() => {
    if (!webApp?.BackButton) return;

    const onBack = () => {
      haptic('light');
      router.back();
    };

    if (isListingDetailPage) {
      webApp.BackButton.show();
      webApp.BackButton.onClick(onBack);
    } else {
      webApp.BackButton.hide();
      webApp.BackButton.offClick(onBack);
    }

    return () => {
      webApp.BackButton.offClick(onBack);
    };
  }, [isListingDetailPage, router, webApp, haptic]);

  const handleTab = (href: string) => {
    haptic('light');
    router.push(href);
  };

  const handleBack = () => {
    haptic('light');
    router.back();
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/60 bg-background/80 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-md items-center justify-around px-3 py-1.5">
        {/* Navigation Tabs */}
        {TABS.map((tab) => {
          const active =
            pathname === tab.href ||
            (tab.href === '/home' && (pathname === '/' || isListingDetailPage));
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => handleTab(tab.href)}
              className="relative flex flex-1 flex-col items-center gap-1 py-1 transition-transform active:scale-95"
            >
              <div className="relative">
                <Icon
                  className={cn(
                    'h-5 w-5 transition-all duration-200',
                    active ? 'scale-105 text-primary' : 'text-muted-foreground'
                  )}
                  strokeWidth={active ? 2.5 : 2}
                />

                {/* Saved Badge Indicator */}
                {tab.id === 'saved' && favorites.length > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold leading-none text-white shadow-xs">
                    {favorites.length}
                  </span>
                )}
              </div>

              <span
                className={cn(
                  'text-[10px] font-medium tracking-tight transition-colors',
                  active ? 'font-semibold text-primary' : 'text-muted-foreground'
                )}
              >
                {tab.label}
              </span>

              {/* Active Tab Indicator Pill */}
              {active && (
                <motion.div
                  layoutId="active-tab-indicator"
                  className="absolute -top-1.5 h-1 w-6 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          );
        })}

        {/* Right-aligned Android-style Back Button with Label */}
        <AnimatePresence>
          {isListingDetailPage && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              onClick={handleBack}
              aria-label="Go Back"
              className="relative flex flex-1 flex-col items-center gap-1 py-1 text-muted-foreground hover:text-foreground transition-transform active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2} />
              <span className="text-[10px] font-medium tracking-tight">
                Back
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}