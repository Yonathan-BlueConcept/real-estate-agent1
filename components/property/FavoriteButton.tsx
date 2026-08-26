'use client';

import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useTelegram } from '@/hooks/useTelegram';
import { cn } from '@/lib/utils';

export default function FavoriteButton({
  propertyId,
  className,
  size = 24,
}: {
  propertyId: string;
  className?: string;
  size?: number;
}) {
  const isFav = useAppStore((s) => s.favorites.includes(propertyId));
  const toggle = useAppStore((s) => s.toggleFavorite);
  const { haptic } = useTelegram();

  const handle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    haptic('medium');
    toggle(propertyId);
  };

  return (
    <button onClick={handle} className={cn('relative', className)} aria-label="Save">
      <motion.div whileTap={{ scale: 0.8 }} transition={{ duration: 0.15 }}>
        <Heart
          className={cn(
            'transition-colors',
            isFav ? 'fill-rose-500 text-rose-500' : 'text-white drop-shadow-lg'
          )}
          style={{ width: size, height: size }}
        />
      </motion.div>
    </button>
  );
}
