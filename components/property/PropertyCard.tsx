'use client';

import { useState } from 'react';
import { Property } from '@/lib/types';
import FavoriteButton from './FavoriteButton';

const BADGE_STYLES: Record<string, string> = {
  Exclusive: 'bg-amber-500/90 text-white',
  'Hot Deal': 'bg-rose-500/90 text-white',
  'Just Listed': 'bg-emerald-500/90 text-white',
};

export function formatPrice(p: number, listingType?: string) {
  if (listingType === 'rent') return `$${p.toLocaleString()}/mo`;
  if (p >= 1000000) return `$${(p / 1000000).toFixed(p % 1000000 === 0 ? 0 : 2)}M`;
  return `$${(p / 1000).toFixed(0)}k`;
}

export default function PropertyCard({
  property,
  onClick,
  layout = 'grid',
}: {
  property: Property;
  onClick: () => void;
  layout?: 'grid' | 'list';
}) {
  const [imgIdx, setImgIdx] = useState(0);

  const handleImgNav = (e: React.MouseEvent, dir: number) => {
    e.stopPropagation();
    setImgIdx((i) => (i + dir + property.images.length) % property.images.length);
  };

  const price = property.price;

  const locationText = [
    property.firstSpecificPlace,
    property.secondSpecificPlace,
    property.city,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <div
      onClick={onClick}
      className={
        layout === 'grid'
          ? 'group cursor-pointer overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md'
          : 'group flex cursor-pointer overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md'
      }
    >
      <div
        className={
          layout === 'grid'
            ? 'relative aspect-[4/3] overflow-hidden'
            : 'relative h-32 w-36 shrink-0 overflow-hidden'
        }
      >
        <img
          src={property.images[imgIdx] || '/placeholder.jpg'}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {property.images.length > 1 && (
          <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1 pb-2">
            {property.images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${i === imgIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                  }`}
              />
            ))}
          </div>
        )}
        {property.images.length > 1 && (
          <>
            <button
              onClick={(e) => handleImgNav(e, -1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
            >
              ‹
            </button>
            <button
              onClick={(e) => handleImgNav(e, 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
            >
              ›
            </button>
          </>
        )}
        {property.badge && BADGE_STYLES[property.badge] && (
          <span
            className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[10px] font-bold ${BADGE_STYLES[property.badge]
              }`}
          >
            {property.badge}
          </span>
        )}
        <FavoriteButton
          propertyId={property.id}
          className="absolute right-2 top-2"
        />
      </div>
      <div
        className={
          layout === 'grid'
            ? 'p-3'
            : 'flex flex-1 flex-col justify-between p-3'
        }
      >
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-lg font-bold text-foreground">
              {formatPrice(price, property.listingType)}
            </span>
            <span className="text-xs text-muted-foreground">{property.type}</span>
          </div>
          <p className="mt-1 line-clamp-1 text-sm font-medium text-foreground">
            {property.title}
          </p>
          <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
            {locationText}
          </p>
        </div>
        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{property.bedrooms} bed room</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
          <span>{property.bathrooms} bath room</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
          <span>{property.meterSquare.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}