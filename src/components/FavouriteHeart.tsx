// src/components/FavouriteHeart.tsx
'use client'

import { Heart } from 'lucide-react'
import { useFavourites } from '@/hooks/useFavourites'
import { MouseEvent, useMemo } from 'react'
import { faveKeyFrom } from '@/lib/faveKey'

type Props = {
  id?: number | string | null
  slug?: string | null
  className?: string
}

export default function FavouriteHeart({ id, slug, className }: Props) {
  const { isFavourite, toggleFavourite } = useFavourites()

  // Normalise to a stable numeric key (slug preferred)
  const favKey = useMemo(() => faveKeyFrom(id, slug), [id, slug])
  if (favKey == null) return null

  const selected = isFavourite(favKey)

  function onClick(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault()
    e.stopPropagation()
    toggleFavourite(favKey)
  }

  return (
    <button
      type="button"
      aria-label={selected ? 'Remove from favourites' : 'Add to favourites'}
      aria-pressed={selected}
      onClick={onClick}
      className={
        `inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/10
         backdrop-blur hover:bg-black/20 transition ` + (className ?? '')
      }
    >
      <Heart
        className="h-5 w-5 drop-shadow"
        stroke="#ffffff"                          // ✅ white outline always
        fill={selected ? '#16a34a' : 'none'}      // ✅ green-600 fill when selected
        strokeWidth={2.5}
      />
    </button>
  )
}
