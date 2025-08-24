// src/components/AnimatedResultsGrid.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { LazyMotion, domMax, m, AnimatePresence } from 'framer-motion'
import type { SKU } from '@/types'
import FavouriteHeart from '@/components/FavouriteHeart'

type Props = { skus: SKU[] }

const containerVariants = {
  animate: { transition: { staggerChildren: 0.015 } },
}

const itemVariants = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 6 },
}

export default function AnimatedResultsGrid({ skus = [] }: Props) {
  const items = (Array.isArray(skus) ? skus : []).filter(Boolean)

  return (
    <LazyMotion features={domMax}>
      {/* ✅ Robust “grid” via flex-wrap (no overlaps; responsive columns) */}
      <m.div
        variants={containerVariants}
        initial={false}
        animate="animate"
        className="flex flex-wrap justify-center gap-4 md:gap-6"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((sku) => {
            const key = String(sku.slug ?? sku.id)
            const href = sku.slug ? `/recommendations/${sku.slug}` : '#'
            const desc = (sku as any).shortDescription ?? (sku.description ?? '')

            return (
              <m.div
                key={key}
                variants={itemVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ type: 'spring', stiffness: 220, damping: 65, mass: 1.0 }}
                /* ⬇️ Full width on mobile; fixed 286px from sm: up; never overlaps */
                className="group relative w-full sm:w-[286px] basis-full sm:basis-[286px] max-w-full sm:max-w-[286px] rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-md"
              >
                {/* Full-card link overlay */}
                <Link
                  href={href}
                  className="absolute inset-0 z-10"
                  aria-label={`Open ${sku.name}`}
                  prefetch
                >
                  <span className="sr-only">{sku.name}</span>
                </Link>

                {/* ⭐ Favourite heart — top-left */}
                <div className="absolute top-2 left-2 z-40">
                  <FavouriteHeart id={sku.id as any} slug={(sku as any).slug ?? sku.name} />
                </div>

                {/* ✅ Eco score — top-right, base 1.5x then +30% on hover */}
                {typeof sku.ecoScore === 'number' && (
                  <div
                    className="
                      absolute top-2 right-2 z-40 grid h-9 w-9 place-items-center rounded-full bg-green-600 shadow-md
                      transform-gpu origin-top-right transition-transform duration-300 ease-out
                      scale-150 group-hover:scale-[1.95]
                    "
                    aria-label={`Eco score ${sku.ecoScore}`}
                    role="img"
                  >
                    <span className="text-white font-mohave text-[12px] leading-none tabular-nums translate-y-[1px]">
                      {sku.ecoScore}
                    </span>
                  </div>
                )}

                {/* Fixed-height media area */}
                <div className="relative w-full h-[192px] bg-gray-100">
                  {sku.imageUrl ? (
                    <Image
                      src={sku.imageUrl}
                      alt={sku.name}
                      fill
                      /* Full width on mobile; fixed track width on larger screens */
                      sizes="(max-width: 640px) 100vw, 286px"
                      className="object-cover"
                      priority={false}
                    />
                  ) : null}

                  {/* Bottom gradient for legibility (behind text) */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/2 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                  {/* Text overlay (above gradient) */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 p-3">
                    <h3
                      className="text-white text-sm font-medium leading-tight drop-shadow"
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {sku.name}
                    </h3>
                    {!!desc && (
                      <p
                        className="mt-1 text-white/90 text-[12px] leading-snug drop-shadow"
                        style={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {desc}
                      </p>
                    )}
                  </div>
                </div>
              </m.div>
            )
          })}
        </AnimatePresence>
      </m.div>
    </LazyMotion>
  )
}
