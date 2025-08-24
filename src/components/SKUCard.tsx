// src/components/SKUCard.tsx
'use client'

/**
 * Single product/solution card with:
 * - Clickable card linking to its slug page
 * - Top-right heart toggle:
 *    • Unselected: white outline, no fill
 *    • Selected: green outline + green fill (#16a34a ~ Tailwind green-600)
 * - Persists favourites via useFavourites (localStorage under the hood)
 */

import Image from 'next/image'
import Link from 'next/link'
import { MouseEvent, useMemo, useState } from 'react'
import { Heart } from 'lucide-react'
import { useFavourites } from '@/hooks/useFavourites'

interface SKUCardProps {
  id: number
  name: string
  description: string
  ecoScore: number
  why: string
}

/** Local, safe slugify (avoids depending on a specific lib path). */
function slugify(input?: string): string {
  return (input ?? '')
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Split a text into two reasonably balanced lines (for neat layout in small cards).
 * Returns [line1, line2].
 */
function splitIntoTwoBalancedLines(
  rawText: string,
  maxCharsPerLine = 60,
  overrunPenalty = 1.5
): [string, string] {
  const text = (rawText ?? '').trim()
  if (!text) return ['', '']

  const words = text.split(/\s+/)
  if (words.length <= 1) return [text, '']

  let bestIdx = 1
  let bestScore = Number.POSITIVE_INFINITY

  const wordLens = words.map((w) => w.length)
  const totalChars = wordLens.reduce((a, b) => a + b, 0) + (words.length - 1)
  const prefixLens: number[] = []
  let acc = 0
  for (let i = 0; i < words.length; i++) {
    acc += wordLens[i]
    if (i > 0) acc += 1 // space
    prefixLens[i] = acc
  }

  for (let i = 1; i < words.length; i++) {
    const line1Chars = prefixLens[i - 1]
    const line2Chars = totalChars - line1Chars - 1 // -1 for the split space

    let score = Math.abs(line1Chars - line2Chars)
    if (line1Chars > maxCharsPerLine) score += (line1Chars - maxCharsPerLine) * overrunPenalty
    if (line2Chars > maxCharsPerLine) score += (line2Chars - maxCharsPerLine) * overrunPenalty

    if (score < bestScore) {
      bestScore = score
      bestIdx = i
    }
  }

  return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')]
}

export function SKUCard(props: Partial<SKUCardProps>) {
  // Defensive defaults so partial data won't crash the UI
  const id = (props as any)?.id as number | undefined
  const name = typeof props.name === 'string' && props.name.trim() ? props.name : 'Untitled'
  const description = typeof props.description === 'string' ? props.description : ''
  const ecoScore = typeof props.ecoScore === 'number' ? props.ecoScore : undefined
  const why = typeof props.why === 'string' ? props.why : ''

  // Derive image path from name; fallback to placeholder if it 404s
  const initialImg = name
    ? `/images/skus/${name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-_]/g, '')}.jpg`
    : '/images/placeholder.jpg'
  const [imgSrc, setImgSrc] = useState<string>(initialImg)

  // Nice two-line rendering for the "why" field
  const [whyLine1, whyLine2] = useMemo(() => splitIntoTwoBalancedLines(why, 60), [why])

  // Route: send users to your recommendations detail page
  const slug = slugify(name)
  const href = `/recommendations/${slug}`

  // Favourites API: read current selection and toggler
  const { isFavourite, toggleFavourite } = useFavourites()
  const selected = isFavourite(id ?? null)

  /**
   * Intercept the card click for the heart button:
   * - preventDefault(): avoid following the <Link> href
   * - stopPropagation(): avoid triggering the Link click handler on parents
   */
  function onToggle(e: MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    toggleFavourite(id ?? null)
  }

  return (
    <Link
      href={href}
      className="group relative h-full cursor-pointer overflow-hidden rounded-lg bg-transparent transition"
      aria-label={`${name} — view details`}
    >
      {/* Image layer */}
      <Image
        src={imgSrc}
        alt={name}
        fill
        priority={false}
        className="rounded-lg object-cover"
        onError={() => {
          if (imgSrc !== '/images/placeholder.jpg') setImgSrc('/images/placeholder.jpg')
        }}
      />

      {/* Light overlay to keep text legible on bright images */}
      <div className="pointer-events-none absolute inset-0 rounded-lg bg-white/50" />

      {/* Subtle hover overlay for depth */}
      <div className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-10" />

      {/* Top-right controls */}
      <div className="absolute top-2 right-2 z-10 flex items-center gap-2">
        {/* Heart toggle:
            - Unselected: white outline (stroke = white), no fill
            - Selected: green outline + green fill (#16a34a ~ green-600)
         */}
        <button
          type="button"
          aria-label={selected ? 'Remove from favourites' : 'Add to favourites'}
          aria-pressed={selected}
          onClick={onToggle}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/10 backdrop-blur hover:bg-black/20 transition"
        >
          <Heart
            className="h-5 w-5 drop-shadow"
            stroke={selected ? '#16a34a' : '#ffffff'}
            fill={selected ? '#16a34a' : 'none'}
            strokeWidth={2.5}
          />
        </button>
      </div>

      {/* Content */}
      <div className="relative z-0 p-3 sm:p-3.5">
        {/* Title */}
        <h3 className="mb-1 line-clamp-2 text-base font-semibold text-gray-900 drop-shadow-sm">
          {name}
        </h3>

        {/* Short description */}
        <p className="mb-3 line-clamp-3 text-sm text-gray-700">{description}</p>

        {/* Bottom row: WHY (two lines) + eco score pill */}
        <div className="flex items-end justify-between gap-3">
          <p
            className="text-[13px] leading-tight text-gray-800"
            style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '2px' }}
          >
            <span>{whyLine1}</span>
            <span>{whyLine2}</span>
          </p>

          {/* Eco score circle (green-600). If unavailable, show an em dash. */}
          <div
            className="grid h-9 w-9 place-items-center rounded-full shadow-md"
            style={{ backgroundColor: '#16a34a' }}
            aria-label={
              typeof ecoScore === 'number' ? `Eco score ${ecoScore}` : 'Eco score unavailable'
            }
            role="img"
          >
            <span className="translate-y-[1px] font-mohave text-[12px] leading-none tabular-nums text-white">
              {typeof ecoScore === 'number' ? ecoScore : '—'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
