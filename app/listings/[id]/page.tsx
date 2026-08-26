'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bed,
  Bath,
  Maximize,
  Calendar,
  MapPin,
  Check,
  MessageCircle,
  CalendarCheck,
  ChevronLeft,
  Box,
  Car,
  School,
  Bus,
  TreePine,
  ShoppingBag,
  Play,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import FavoriteButton from '@/components/property/FavoriteButton';
import MortgageCalculator from '@/components/property/MortgageCalculator';
import BookingModal from '@/components/booking/BookingModal';
import { useTelegram } from '@/hooks/useTelegram';
import { getProperty, AGENT } from '@/lib/data';
import { formatPrice } from '@/components/property/PropertyCard';

const NEARBY_ICONS: Record<string, typeof School> = {
  school: School,
  transit: Bus,
  park: TreePine,
  shopping: ShoppingBag,
};

export default function PropertyDetail({
  params,
}: {
  params: Promise<{ id: string }> | { id: string };
}) {
  const resolvedParams = typeof (params as any).then === 'function' ? use(params as Promise<{ id: string }>) : (params as { id: string });
  const id = resolvedParams.id;
  const router = useRouter();
  const { haptic } = useTelegram();
  const [imgIdx, setImgIdx] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [showMortgage, setShowMortgage] = useState(false);

  const property = getProperty(id);

  if (!property) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Property not found.</p>
        <Button onClick={() => router.push('/listings')}>Back to Listings</Button>
      </div>
    );
  }

  const price = property.listingType === 'rent' ? property.rentPrice ?? 0 : property.price;

  const handleMessage = () => {
    haptic('light');
    const text = `Hi ${AGENT.name.split(' ')[0]}, I'm interested in "${property.title}" (${formatPrice(
      price,
      property.listingType
    )}). Could you share more details?`;
    window.open(`https://t.me/${AGENT.username}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Media Header */}
      <div className="relative h-72 w-full overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.img
            key={imgIdx}
            src={property.images[imgIdx]}
            alt={property.title}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

        <button
          onClick={() => {
            haptic('light');
            router.back();
          }}
          className="absolute left-4 top-4 rounded-full bg-black/40 p-2 text-white backdrop-blur"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <FavoriteButton propertyId={property.id} className="absolute right-4 top-4" size={28} />

        {property.virtualTourUrl && (
          <button className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-slate-900 backdrop-blur">
            <Play className="h-4 w-4 fill-current" /> 360° Tour
          </button>
        )}

        <div className="absolute bottom-4 right-4 rounded-full bg-black/50 px-3 py-1 text-xs text-white">
          {imgIdx + 1} / {property.images.length}
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {property.images.map((img, i) => (
          <button
            key={i}
            onClick={() => {
              haptic('light');
              setImgIdx(i);
            }}
            className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
              i === imgIdx ? 'border-primary' : 'border-transparent'
            }`}
          >
            <img src={img} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* Overview */}
      <div className="px-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold leading-tight">{property.title}</h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> {property.address}, {property.city}
            </p>
          </div>
          <span className="text-2xl font-bold text-primary">
            {formatPrice(price, property.listingType)}
          </span>
        </div>

        {/* Key Specs */}
        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            { icon: Bed, label: `${property.beds}`, sub: 'Beds' },
            { icon: Bath, label: `${property.baths}`, sub: 'Baths' },
            { icon: Maximize, label: `${property.sqft.toLocaleString()}`, sub: 'ft²' },
            { icon: Calendar, label: `${property.yearBuilt}`, sub: 'Built' },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="flex flex-col items-center rounded-xl border bg-card p-3">
                <Icon className="h-5 w-5 text-primary" />
                <span className="mt-1 text-sm font-bold">{s.label}</span>
                <span className="text-[10px] text-muted-foreground">{s.sub}</span>
              </div>
            );
          })}
        </div>

        {/* Property Info Grid */}
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border bg-card p-4 text-sm">
          <div>
            <p className="text-muted-foreground">Type</p>
            <p className="font-medium">{property.type}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Neighborhood</p>
            <p className="font-medium">{property.neighborhood}</p>
          </div>
          {property.lotSize && (
            <div>
              <p className="text-muted-foreground">Lot Size</p>
              <p className="font-medium">{property.lotSize}</p>
            </div>
          )}
          {property.hoaFee !== undefined && (
            <div>
              <p className="text-muted-foreground">HOA Fee</p>
              <p className="font-medium">
                {property.hoaFee === 0 ? 'None' : `$${property.hoaFee}/mo`}
              </p>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="mt-5">
          <h2 className="mb-2 text-lg font-bold">About this home</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{property.description}</p>
        </div>

        {/* Features */}
        <div className="mt-5">
          <h2 className="mb-3 text-lg font-bold">Key Features</h2>
          <div className="grid grid-cols-2 gap-2">
            {property.features.map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div className="mt-5">
          <h2 className="mb-3 text-lg font-bold">Amenities</h2>
          <div className="flex flex-wrap gap-2">
            {property.amenities.map((a) => (
              <Badge key={a} variant="secondary">{a}</Badge>
            ))}
          </div>
        </div>

        {/* Mortgage Estimator */}
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Mortgage Estimator</h2>
            <Button variant="ghost" size="sm" onClick={() => setShowMortgage((v) => !v)}>
              {showMortgage ? 'Hide' : 'Show'}
            </Button>
          </div>
          {showMortgage && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-3"
            >
              <MortgageCalculator price={property.price} />
            </motion.div>
          )}
          {!showMortgage && (
            <div className="mt-2 rounded-xl bg-gradient-to-br from-primary to-primary/80 p-4 text-center text-primary-foreground">
              <p className="text-xs opacity-80">Estimated from</p>
              <p className="text-2xl font-bold">
                {formatPrice(
                  Math.round(
                    (property.price * 0.8 * (0.065 / 12)) /
                      (1 - Math.pow(1 + 0.065 / 12, -360))
                  )
                )}
                <span className="text-base font-normal opacity-80">/mo</span>
              </p>
              <p className="mt-1 text-xs opacity-80">20% down · 6.5% · 30 yr</p>
            </div>
          )}
        </div>

        {/* Neighborhood Map */}
        {property.nearby && (
          <div className="mt-5">
            <h2 className="mb-3 text-lg font-bold">What's Nearby</h2>
            <div className="relative h-48 overflow-hidden rounded-2xl border bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-slate-800 dark:to-slate-900">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <MapPin className="h-8 w-8 text-primary" fill="currentColor" />
                  <span className="mt-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">
                    {property.neighborhood}
                  </span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 space-y-1.5 bg-background/90 p-3 backdrop-blur">
                {property.nearby.map((n) => {
                  const Icon = NEARBY_ICONS[n.type] ?? MapPin;
                  return (
                    <div key={n.name} className="flex items-center gap-2 text-xs">
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      <span className="font-medium">{n.name}</span>
                      <span className="ml-auto text-muted-foreground">{n.distance}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-md items-center gap-3 px-4 py-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleMessage}
          >
            <MessageCircle className="mr-1.5 h-4 w-4" /> Message
          </Button>
          <Button className="flex-1" onClick={() => setBookingOpen(true)}>
            <CalendarCheck className="mr-1.5 h-4 w-4" /> Schedule Viewing
          </Button>
        </div>
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} propertyId={property.id} />
    </div>
  );
}
