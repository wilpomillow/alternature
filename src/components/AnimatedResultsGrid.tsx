// src/components/AnimatedResultsGrid.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { LazyMotion, domMax, m, AnimatePresence } from 'framer-motion'
import type { SKU } from '@/types'
import FavouriteHeart from '@/components/FavouriteHeart'

type Props = { skus: SKU[]; flashKey?: number }

const containerVariants = {
  animate: { transition: { staggerChildren: 0.015 } },
}

const itemVariants = {
  initial: { opacity: 0, y: 10, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 10, scale: 0.985 },
}

export default function AnimatedResultsGrid({ skus, flashKey = 0 }: Props) {
  const items = Array.isArray(skus) ? skus.filter(Boolean) : []

  return (
    <LazyMotion features={domMax}>
      <m.div
        variants={containerVariants}
        initial={false}
        animate="animate"
        className="flex flex-wrap justify-center gap-4 md:gap-6"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((sku) => {
            const key = String((sku as any).slug ?? sku.id)
            const href = (sku as any).slug ? `/recommendations/${(sku as any).slug}` : '#'
            const desc = (sku as any).shortDescription ?? (sku.description ?? '')

            return (
              <m.div
                key={key}
                variants={itemVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ type: 'spring', stiffness: 220, damping: 65, mass: 1.0 }}
                className="group relative w-full sm:w-[286px] aspect-[5/6] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md"
              >
                <div
                  key={flashKey}
                  className="pointer-events-none absolute inset-0 z-20 opacity-0 flash-white"
                  aria-hidden="true"
                />

                <Link href={href} className="absolute inset-0 z-10" aria-label={`Open ${sku.name}`} />

                <div className="absolute top-2 left-2 z-40">
                  <FavouriteHeart id={(sku as any).id} slug={(sku as any).slug ?? sku.name} />
                </div>

                {typeof (sku as any).ecoScore === 'number' && (
                  <div
                    className="absolute top-2 right-2 z-40 grid h-9 w-9 place-items-center rounded-full bg-green-600 shadow-md transform-gpu origin-top-right transition-transform duration-300 ease-out scale-150 group-hover:scale-[1.95]"
                    aria-label={`Eco score ${(sku as any).ecoScore}`}
                    role="img"
                  >
                    <span className="text-white font-mohave text-[12px] leading-none tabular-nums translate-y-[1px]">
                      {(sku as any).ecoScore}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0">
                  <Image
                    src={(sku as any).imageUrl || '/static/placeholder.jpg'}
                    alt={sku.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 286px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/10" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 z-30 p-4">
                  <h3 className="text-white font-mohave text-lg leading-tight line-clamp-2 drop-shadow-sm">
                    {sku.name}
                  </h3>
                  {desc ? (
                    <p className="mt-2 text-white/90 text-sm leading-snug line-clamp-3">{desc}</p>
                  ) : null}
                </div>
              </m.div>
            )
          })}
        </AnimatePresence>
      </m.div>

      <style jsx global>{`
        @keyframes flashWhite {
          0% { opacity: 0; }
          25% { opacity: 0.35; }
          100% { opacity: 0; }
        }
        .flash-white {
          animation: flashWhite 800ms ease-in-out both;
        }
      `}</style>
    </LazyMotion>
  )
}
