'use client';

import { useRouter } from 'next/navigation';
import { Heart } from 'lucide-react';
import PropertyCard from '@/components/property/PropertyCard';
import { useAppStore } from '@/store/useAppStore';
import { PROPERTIES } from '@/lib/data';
import AgentAppBar from '@/components/cards/advisorcard';

export default function SavedPage() {
  const router = useRouter();
  const favorites = useAppStore((s) => s.favorites);

  const saved = PROPERTIES.filter((p) => favorites.includes(p.id));

  return (
    <div className="min-h-screen pt-6">
      <AgentAppBar />
      <div className="px-5 py-5">
        <h1 className="text-2xl font-bold">Saved</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {saved.length} {saved.length === 1 ? 'property' : 'properties'} saved
        </p>
      </div>

      {saved.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="mb-4 rounded-full bg-muted p-6">
            <Heart className="h-10 w-10 text-muted-foreground" />
          </div>
          <p className="font-medium">No saved properties yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Tap the heart icon on any listing to save it here.
          </p>
          <button
            onClick={() => router.push('/listings')}
            className="mt-4 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground"
          >
            Browse Listings
          </button>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-4 px-5">
          {saved.map((p) => (
            <PropertyCard key={p.id} property={p} onClick={() => router.push(`/listings/${p.id}`)} />
          ))}
        </div>
      )}
    </div>
  );
}