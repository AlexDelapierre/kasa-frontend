"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  useTransition,
} from "react";
import { toggleFavoriteAction, transferFavoritesAction } from "@/actions";

const storageKey = "kasa_guest_favorites";

const FavoritesContext = createContext<{
  favoriteIds: string[];
  isReady: boolean;
  toggleFavorite: (id: string) => void;
}>({ favoriteIds: [], isReady: false, toggleFavorite: () => {} });

export function useFavorites() {
  return useContext(FavoritesContext);
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function parseIds(stored: string | null): string[] {
  try {
    return JSON.parse(stored ?? "[]");
  } catch {
    return [];
  }
}

export default function FavoritesProvider({
  accountIds,
  children,
}: {
  accountIds?: string[];
  children: React.ReactNode;
}) {
  const [isPending, startTransition] = useTransition();
  const stored = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(storageKey) ?? "[]",
    () => null,
  );
  const isLoggedIn = accountIds !== undefined;
  const favoriteIds = accountIds ?? parseIds(stored);

  useEffect(() => {
    const guestIds = parseIds(stored);

    if (isLoggedIn && guestIds.length > 0) {
      transferFavoritesAction(guestIds).then(() => {
        localStorage.removeItem(storageKey);
        window.dispatchEvent(new Event("storage"));
      });
    }
  }, [isLoggedIn, stored]);

  function toggleFavorite(id: string) {
    if (isLoggedIn) {
      if (!isPending) {
        startTransition(() =>
          toggleFavoriteAction(id, favoriteIds.includes(id)),
        );
      }
      return;
    }

    const nextIds = favoriteIds.includes(id)
      ? favoriteIds.filter((currentId) => currentId !== id)
      : [...favoriteIds, id];

    localStorage.setItem(storageKey, JSON.stringify(nextIds));
    window.dispatchEvent(new Event("storage"));
  }

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        isReady: isLoggedIn || stored !== null,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
