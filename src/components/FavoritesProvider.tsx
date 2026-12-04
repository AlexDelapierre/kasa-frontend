"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const storageKey = "kasa_guest_favorites";

const FavoritesContext = createContext<{
  ids: string[];
  isReady: boolean;
  toggle: (id: string) => void;
}>({ ids: [], isReady: false, toggle: () => {} });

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
  children,
}: {
  children: React.ReactNode;
}) {
  const stored = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(storageKey) ?? "[]",
    () => null,
  );
  const ids = parseIds(stored);

  function toggle(id: string) {
    const nextIds = ids.includes(id)
      ? ids.filter((currentId) => currentId !== id)
      : [...ids, id];

    localStorage.setItem(storageKey, JSON.stringify(nextIds));
    window.dispatchEvent(new Event("storage"));
  }

  return (
    <FavoritesContext.Provider
      value={{ ids, isReady: stored !== null, toggle }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
