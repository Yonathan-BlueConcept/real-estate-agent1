'use client';

import BottomNav from '@/components/layout/BottomNav';
import { useTelegram } from '@/hooks/useTelegram';
import { useEffect } from 'react';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { webApp } = useTelegram();

  useEffect(() => {
    if (webApp?.themeParams) {
      const bg = webApp.themeParams.bg_color || '#ffffff';
      if (webApp.setBackgroundColor) webApp.setBackgroundColor(bg);
      if (webApp.setHeaderColor) webApp.setHeaderColor(bg);
    }
  }, [webApp]);

  return (
    <div className="mx-auto min-h-screen max-w-md bg-background pb-20">
      {children}
      <BottomNav />
    </div>
  );
}
