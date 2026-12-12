'use client';

import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'luxenlo:demo-favorites:v1';
const FAVORITES_EVENT = 'luxenlo:favorites-updated';
const EMPTY_FAVORITES: readonly string[] = [];

let cachedRaw: string | null = null;
let cachedParsed: readonly string[] = EMPTY_FAVORITES;

function getFavoritesSnapshot(): readonly string[] {
  if (typeof window === 'undefined') {
    return EMPTY_FAVORITES;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }

    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_FAVORITES;
      return cachedParsed;
    }

    const parsed: unknown = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed)
      ? parsed.filter((entry): entry is string => typeof entry === 'string')
      : EMPTY_FAVORITES;
    return cachedParsed;
  } catch {
    return EMPTY_FAVORITES;
  }
}

function getServerSnapshot(): readonly string[] {
  return EMPTY_FAVORITES;
}

function subscribeToFavorites(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleChange = () => {
    onStoreChange();
  };

  window.addEventListener(FAVORITES_EVENT, handleChange);
  window.addEventListener('storage', handleChange);

  return () => {
    window.removeEventListener(FAVORITES_EVENT, handleChange);
    window.removeEventListener('storage', handleChange);
  };
}

export function useFavorites() {
  const favoriteIds = useSyncExternalStore(
    subscribeToFavorites,
    getFavoritesSnapshot,
    getServerSnapshot,
  );

  const toggleFavorite = useCallback((propertyId: string) => {
    const current = getFavoritesSnapshot();
    const exists = current.includes(propertyId);
    const next = exists ? current.filter((id) => id !== propertyId) : [...current, propertyId];

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(FAVORITES_EVENT));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, []);

  const isFavorite = useCallback(
    (propertyId: string) => favoriteIds.includes(propertyId),
    [favoriteIds],
  );

  return {
    favoriteIds,
    favoritesCount: favoriteIds.length,
    isFavorite,
    toggleFavorite,
  };
}
