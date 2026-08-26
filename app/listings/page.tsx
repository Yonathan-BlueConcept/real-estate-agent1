'use client';

import { Suspense } from 'react';
import ListingsContent, { PropertyDetailPage } from './ListingsContent';

export default function ListingsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-6 px-5">Loading...</div>}>
      <PropertyDetailPage />
    </Suspense>
  );
}
