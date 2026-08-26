'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { QuizAnswers, ListingType } from '@/lib/types';

interface AppState {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;

  listingType: ListingType;
  setListingType: (t: ListingType) => void;

  activeFilter: string;
  setActiveFilter: (f: string) => void;

  view: 'grid' | 'list' | 'map';
  setView: (v: 'grid' | 'list' | 'map') => void;

  quiz: QuizAnswers;
  setQuiz: (q: Partial<QuizAnswers>) => void;
  resetQuiz: () => void;

  quizResults: string[];
  setQuizResults: (ids: string[]) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      favorites: [],
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),
      isFavorite: (id) => get().favorites.includes(id),

      listingType: 'buy',
      setListingType: (t) => set({ listingType: t }),

      activeFilter: 'All',
      setActiveFilter: (f) => set({ activeFilter: f }),

      view: 'grid',
      setView: (v) => set({ view: v }),

      quiz: { amenities: [] },
      setQuiz: (q) => set((s) => ({ quiz: { ...s.quiz, ...q } })),
      resetQuiz: () => set({ quiz: { amenities: [] }, quizResults: [] }),

      quizResults: [],
      setQuizResults: (ids) => set({ quizResults: ids }),
    }),
    { name: 'estate-store' }
  )
);
