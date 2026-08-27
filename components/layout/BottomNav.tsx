'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Compass, Heart, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useTelegram } from '@/hooks/useTelegram';
import { cn } from '@/lib/utils';

const TABS = [
  { id: 'listings', label: 'Listings', icon: Home, href: '/home' },
  // { id: 'discovery', label: 'Discover', icon: Compass, href: '/discovery' },
  { id: 'saved', label: 'Saved', icon: Heart, href: '/saved' },
  { id: 'about', label: 'About', icon: Award, href: '/about' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const favorites = useAppStore((s) => s.favorites);
  const { haptic, webApp } = useTelegram();

  useEffect(() => {
    if (!webApp) return;
    const onBack = () => router.push('/home');
    if (pathname !== '/' && pathname !== '/home') {
      webApp.BackButton.show();
      webApp.BackButton.onClick(onBack);
    } else {
      webApp.BackButton.hide();
      webApp.BackButton.offClick(onBack);
    }
    return () => {
      webApp.BackButton.offClick(onBack);
    };
  }, [pathname, router, webApp]);

  const handleTab = (href: string) => {
    haptic('light');
    router.push(href);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-lg pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
        {TABS.map((tab) => {
          const active = pathname === tab.href || (tab.href === '/home' && pathname === '/');
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => handleTab(tab.href)}
              className="relative flex flex-1 flex-col items-center gap-1 py-1.5"
            >
              <div className="relative">
                <Icon
                  className={cn(
                    'h-6 w-6 transition-colors',
                    active ? 'text-primary' : 'text-muted-foreground'
                  )}
                  strokeWidth={active ? 2.5 : 2}
                />
                {tab.id === 'saved' && favorites.length > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </div>
              <span
                className={cn(
                  'text-[10px] font-medium transition-colors',
                  active ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {tab.label}
              </span>
              {active && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute -top-0.5 h-0.5 w-8 rounded-full bg-primary"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}