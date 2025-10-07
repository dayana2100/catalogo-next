"use client";

import { useFavoritesStore } from "@/store/favoritesStore";
import clsx from "clsx";

export default function FavoriteButton({ slug }: { slug: string }) {
  const { favorites, toggleFavorite } = useFavoritesStore();
  const isFavorite = favorites.includes(slug);

  return (
    <button
      onClick={() => toggleFavorite(slug)}
      className={clsx(
        "px-3 py-1 rounded font-semibold transition",
        isFavorite
          ? "bg-red-500 text-white hover:bg-red-600"
          : "bg-gray-200 text-gray-800 hover:bg-gray-300"
      )}
    >
      {isFavorite ? "❤️ Favorito" : "🤍 Agregar"}
    </button>
  );
}
