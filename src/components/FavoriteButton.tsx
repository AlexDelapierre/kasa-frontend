"use client";

import { useFavorites } from "@/components/FavoritesProvider";

export default function FavoriteButton({ propertyId }: { propertyId: string }) {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const isFavorite = favoriteIds.includes(propertyId);

  return (
    <button
      type="button"
      aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
      onClick={() => toggleFavorite(propertyId)}
      className={`rounded-small absolute top-4 right-4 z-10 flex size-8 items-center justify-center ${
        isFavorite ? "bg-main-red text-white" : "bg-light-grey text-dark-grey"
      }`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="currentColor"
        opacity={isFavorite ? 1 : 0.7}
        aria-hidden="true"
      >
        <path d="M8 12.658C7.968 12.658 7.938 12.65 7.908 12.636C7.708 12.532 3 10.056 3 6.28604C3 4.66404 4.32 3.34204 5.942 3.34204C6.71 3.34204 7.448 3.65004 8 4.19604C8.552 3.65004 9.29 3.34204 10.058 3.34204C11.68 3.34204 13 4.66404 13 6.28604C13 10.058 8.292 12.532 8.092 12.636C8.062 12.65 8.032 12.658 8 12.658Z" />
      </svg>
    </button>
  );
}
