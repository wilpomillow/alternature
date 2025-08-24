// src/components/RecommendationGrid.tsx
'use client'

import { SKU } from '@/types'
import { SKUCard } from '@/components/SKUCard'
import Image from 'next/image'

interface Props { skus?: SKU[] }

export default function RecommendationGrid({ skus = [] }: Props) {
  const visible: SKU[] = (Array.isArray(skus) ? skus : [])
    .filter((x): x is SKU => Boolean(x && x.name))

  return (
    <section className="relative pt-0 pb-0 -mb-px">
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-screen z-0 pointer-events-none"
      >
        <Image
          src="/pexels-834934396-20899958.jpg"
          alt=""
          fill
          priority
          className="object-cover"
          style={{ filter: 'contrast(0.2) brightness(1.7)' }}
        />
        <div className="absolute inset-0 bg-neutral-100/70 mix-blend-multiply" />
      </div>

      <div
        className="relative z-10 py-8 sm:py-10 lg:py-14
                   px-4 sm:px-6 lg:px-8
                   grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
                   lg:grid-cols-4 xl:grid-cols-5 gap-4"
      >
        {visible.map((sku) => (
          <SKUCard key={sku.id ?? sku.slug ?? sku.name} {...sku} />
        ))}
      </div>
    </section>
  )
}
