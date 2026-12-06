"use client";

import { useFavorites } from "@/components/FavoritesProvider";
import PropertyCard from "@/components/PropertyCard";
import type { Property } from "@/types";

export default function FavoritesList({
  properties,
}: {
  properties: Property[];
}) {
  const { favoriteIds, isReady } = useFavorites();

  if (!isReady) {
    return null;
  }

  const favorites = properties.filter((property) =>
    favoriteIds.includes(property.id),
  );

  if (favorites.length === 0) {
    return <p className="text-center text-sm">Aucun favori pour le moment.</p>;
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {favorites.map((property, index) => (
        <li key={property.id}>
          <PropertyCard property={property} eager={index < 3} />
        </li>
      ))}
    </ul>
  );
}
