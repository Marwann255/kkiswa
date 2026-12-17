import { useCallback, useEffect, useState } from 'react';

/**
 * Client-side "favorites" cache for the mock catalog.
 *
 * The save/heart toggle on garment cards and item pages was per-visit
 * visual state only. This hook persists it to the browser `localStorage`
 * so a favorite survives reloads and later visits. Storage is keyed by
 * item `name` (item names are globally unique in the mock catalog — see
 * `findItemByName` in `brand-data.ts`), so the same item shows the same
 * favorite state across the explore screen, brand profiles, and item
 * detail pages.
 *
 * HONESTY NOTE: this is a device-local cache only — there is no account or
 * wardrobe backend yet (Phase 2). It clears when the browser's site data
 * is cleared, and it does not sync across devices or browser profiles.
 * On platforms without `localStorage` (native today) it degrades to
 * in-memory state, i.e. exactly the previous behavior.
 */

const STORAGE_KEY = 'kkiswa.saved-items.v1';

export type SavedMap = Record<string, boolean>;

function readStored(): SavedMap {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return {};
    const out: SavedMap = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'boolean') out[k] = v;
    }
    return out;
  } catch {
    // Corrupt/unreadable storage — start fresh rather than crash.
    return {};
  }
}

function writeStored(map: SavedMap) {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Storage full/blocked (private browsing etc.) — favorites stay
    // in-memory for the visit.
  }
}

export function useSavedItems() {
  const [saved, setSaved] = useState<SavedMap>(() => readStored());

  useEffect(() => {
    writeStored(saved);
  }, [saved]);

  // Keep in sync if another tab changes the favorites.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setSaved(readStored());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  /**
   * Toggle favorite for `name`. Pass the value the UI is *currently showing*
   * (`current`) so a toggle starting from a design-mock "initially saved"
   * state (which is not yet in storage) records the correct new value.
   */
  const toggle = useCallback((name: string, current: boolean) => {
    const nextValue = !current;
    setSaved((prev) => ({ ...prev, [name]: nextValue }));
  }, []);

  return { saved, toggle };
}
