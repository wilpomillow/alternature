// src/components/FavouritesClient.tsx
'use client'

import RecommendationGrid from '@/components/RecommendationGrid'
import AnimatedResultsGrid from '@/components/AnimatedResultsGrid'
import { useFavourites } from '@/hooks/useFavourites'
import type { SKU } from '@/types'
import { faveKeyForSKU } from '@/lib/faveKey'

type Mode = 'animated' | 'grid'

export default function FavouritesClient({
  all,
  render = 'animated',
}: {
  all: SKU[]
  render?: Mode
}) {
  const { ids, clearAll } = useFavourites()
  const favIds = new Set(ids)

  // Use the SAME normalisation rule used by FavouriteHeart (slug-first)
  const chosen = (all ?? []).filter((sku) => {
    const k = faveKeyForSKU(sku)
    return k != null && favIds.has(k)
  })

  if (chosen.length === 0) {
    return (
      <section className="px-4 py-12">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">No favourites yet</h1>
          <p className="text-gray-600">Tap the heart on any card to save it here.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-[60vh]">
      {/* Grid */}
      <div className="mx-auto max-w-7xl px-4">
        {render === 'animated' ? (
          <AnimatedResultsGrid skus={chosen} />
        ) : (
          <RecommendationGrid skus={chosen} />
        )}
      </div>

      {/* Clear all — its own block, no overlap */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="py-6 flex justify-center">
          <button
            onClick={clearAll}
            className="text-sm text-gray-600 hover:text-red-600 underline underline-offset-4"
          >
            Clear all
          </button>
        </div>
      </div>
    </section>
  )
}
