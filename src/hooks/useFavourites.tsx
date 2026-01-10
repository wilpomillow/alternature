// src/hooks/useFavourites.tsx
'use client'

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react'

type FavouritesContextValue = {
  ids: Set<number>
  count: number
  isFavourite: (id: number | undefined | null) => boolean
  toggleFavourite: (id: number | undefined | null) => void
  setFavourite: (id: number | undefined | null, on: boolean) => void
  clearAll: () => void
}

const FavouritesContext = createContext<FavouritesContextValue | null>(null)

const STORAGE_KEY = 'alternature:favourites:v1'

function loadFromStorage(): Set<number> {
  if (typeof window === 'undefined') return new Set()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const arr = JSON.parse(raw) as unknown
    const cleaned =
      Array.isArray(arr) ? arr.filter((x) => Number.isFinite(x as number)) : []
    return new Set<number>(cleaned as number[])
  } catch {
    return new Set()
  }
}

function saveToStorage(ids: Set<number>) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)))
  } catch {
  }
}

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<Set<number>>(new Set())

  useEffect(() => {
    setIds(loadFromStorage())
  }, [])

  useEffect(() => {
    saveToStorage(ids)
  }, [ids])

  const value: FavouritesContextValue = useMemo(() => {
    const isFavourite = (id: number | undefined | null) =>
      id == null ? false : ids.has(id)

    const toggleFavourite = (id: number | undefined | null) => {
      if (id == null) return
      setIds((prev) => {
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

export function useFavourites() {
  const ctx = useContext(FavouritesContext)
  if (!ctx) {
    throw new Error('useFavourites must be used within a FavouritesProvider')
  }
  return ctx
}