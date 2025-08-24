// src/hooks/useFavourites.tsx
'use client'

/**
 * A tiny client-only favourites store using React Context + localStorage.
 * - Persists a set of numeric SKU IDs
 * - Exposes helpers to toggle, set, and clear favourites
 * - SSR-safe: only touches localStorage in effects (i.e., on the client)
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react'

/** Shape exposed by the context for consumers */
type FavouritesContextValue = {
  /** The set of favourited IDs (kept as a Set for O(1) lookup) */
  ids: Set<number>
  /** Convenience count, derived from `ids.size` */
  count: number
  /** Returns true if `id` is in the favourites set */
  isFavourite: (id: number | undefined | null) => boolean
  /** Adds/removes `id` from the favourites set */
  toggleFavourite: (id: number | undefined | null) => void
  /** Explicitly turn a favourite on/off for `id` */
  setFavourite: (id: number | undefined | null, on: boolean) => void
  /** Remove all favourites */
  clearAll: () => void
}

const FavouritesContext = createContext<FavouritesContextValue | null>(null)

/** LocalStorage key (bump the version if the shape changes) */
const STORAGE_KEY = 'alternature:favourites:v1'

/**
 * Load IDs from localStorage (client-only).
 * Returns an empty set on server or on any parse error.
 */
function loadFromStorage(): Set<number> {
  if (typeof window === 'undefined') return new Set()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const arr = JSON.parse(raw) as unknown
    // Defensive: ensure we only keep finite numbers
    const cleaned =
      Array.isArray(arr) ? arr.filter((x) => Number.isFinite(x as number)) : []
    return new Set<number>(cleaned as number[])
  } catch {
    return new Set()
  }
}

/** Persist the set of IDs to localStorage (client-only). */
function saveToStorage(ids: Set<number>) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)))
  } catch {
    // Silently ignore quota/serialisation issues — UX > strictness here
  }
}

/** Provider that makes favourites available to the whole app. */
export function FavouritesProvider({ children }: { children: ReactNode }) {
  // Keep favourites as a Set for fast membership checks and stable operations
  const [ids, setIds] = useState<Set<number>>(new Set())

  // Hydrate once on mount from localStorage
  useEffect(() => {
    setIds(loadFromStorage())
  }, [])

  // Persist whenever the set changes
  useEffect(() => {
    saveToStorage(ids)
  }, [ids])

  // Stable API exposed to consumers
  const value: FavouritesContextValue = useMemo(() => {
    const isFavourite = (id: number | undefined | null) =>
      id == null ? false : ids.has(id)

    const toggleFavourite = (id: number | undefined | null) => {
      if (id == null) return
      setIds((prev) => {
        // Clone the Set to ensure state identity changes (so React re-renders)
        const next = new Set(prev)
        next.has(id) ? next.delete(id) : next.add(id)
        return next
      })
    }

    const setFavourite = (id: number | undefined | null, on: boolean) => {
      if (id == null) return
      setIds((prev) => {
        const next = new Set(prev)
        on ? next.add(id) : next.delete(id)
        return next
      })
    }

    const clearAll = () => setIds(new Set())

    return {
      ids,
      count: ids.size,
      isFavourite,
      toggleFavourite,
      setFavourite,
      clearAll,
    }
  }, [ids])

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  )
}

/**
 * Hook for consuming the favourites context.
 * Must be called beneath <FavouritesProvider>.
 */
export function useFavourites() {
  const ctx = useContext(FavouritesContext)
  if (!ctx) {
    throw new Error('useFavourites must be used within a FavouritesProvider')
  }
  return ctx
}
