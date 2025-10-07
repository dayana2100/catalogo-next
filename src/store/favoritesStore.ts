"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  favorites: string[];
  toggleFavorite: (slug: string) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      toggleFavorite: (slug) => {
        const current = get().favorites;
        if (current.includes(slug)) {
          set({ favorites: current.filter((item) => item !== slug) });
        } else {
          set({ favorites: [...current, slug] });
        }
      },
    }),
    { name: "favorites-storage" } // Guarda en localStorage
  )
);
