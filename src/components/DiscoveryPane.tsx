// src/components/DiscoveryPane.tsx
'use client'

import { useMemo, useState, useLayoutEffect, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import SearchBar from '@/components/SearchBar'
import type { SKU } from '@/types'
import HeroBanner from '@/components/HeroBanner'
import { useKnnSearch } from '@/hooks/useKnnSearch'
import FavouriteHeart from '@/components/FavouriteHeart'

function slugifyName(name?: string) {
  if (!name) return ''
  return name
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

type DiscoveryPaneProps = {
  initialSkus: SKU[]
  shuffleSeed?: number
  bgSrc?: string
}

type Doc = {
  id: string
  slug: string
  title: string
  preview?: string
  image?: string
  ecoScore?: number
  text: string
}

function cyrb32(str: string) {
  let h = 0x811c9dc5 ^ str.length
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 0x5bd1e995)
    h ^= h >>> 13
  }
  return (h >>> 0) & 0xffffffff
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffleDeterministic<T>(arr: T[], seed: number): T[] {
  const out = arr.slice()
  const rand = mulberry32(seed)
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

const mix = (a: number, b: number) => cyrb32(`${a}^${b}`)

function CardImage({ name, explicitUrl }: { name: string; explicitUrl?: string }) {
  const slug = slugifyName(name)
  const candidates = [...(explicitUrl ? [explicitUrl] : []), `/products/${slug}.jpg`, '/static/placeholder.jpg']
  const [idx, setIdx] = useState(0)
  const src = candidates[Math.min(idx, candidates.length - 1)]
  return (
    <Image
      src={src}
      alt={name}
      fill
      draggable={false}
      sizes="(max-width: 768px) 16rem, 18rem"
      className="object-cover"
      onError={() => {
        if (idx < candidates.length - 1) setIdx(idx + 1)
      }}
      priority={false}
    />
  )
}

function MiniCard({ sku, flashKey }: { sku: SKU; flashKey: number }) {
  const why = (sku as any)?.why || (sku as any)?.shortDescription || (sku as any)?.description || ''

  return (
    <article className="group/card relative w-64 md:w-72 shrink-0 rounded-xl overflow-hidden border border-white/20 shadow-sm">
      <div className="relative h-48 w-full">
        <div key={flashKey} className="pointer-events-none absolute inset-0 z-40 opacity-0 flash-white" aria-hidden="true" />

        {sku.slug && (
          <Link
            href={`/recommendations/${sku.slug}`}
            className="absolute inset-0 z-20 block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
            aria-label={`View details for ${sku.name}`}
            prefetch
          >
            <span className="sr-only">Open {sku.name}</span>
          </Link>
        )}

        <CardImage name={sku.name} explicitUrl={sku.imageUrl} />

        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-30 bg-black/0 group-hover/card:bg-black/45 transition-colors duration-200" />

        {why && (
          <div
            className="
              pointer-events-none absolute inset-0 z-50
              flex items-center justify-center
              bg-black/20 px-5
              opacity-0 group-hover/card:opacity-100
              transition-opacity duration-200
            "
          >
            <p
              className="
                text-white font-mohave text-center text-sm md:text-base leading-snug drop-shadow
                w-full max-w-[90%]
                whitespace-pre-wrap
                [word-break:normal] [overflow-wrap:normal] hyphens-none
                text-balance [text-wrap:balance]
                motion-safe:transform motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out
                scale-95 group-hover/card:scale-100
                will-change-transform
              "
            >
              {why}
            </p>
          </div>
        )}

        <div className="absolute top-2 left-2 z-50">
          <FavouriteHeart id={sku.id as any} slug={(sku as any).slug ?? slugifyName(sku.name)} />
        </div>

        {typeof sku.ecoScore !== 'undefined' && sku.ecoScore !== null && (
          <div
            className="absolute top-2 right-2 z-50 h-8 aspect-square rounded-full bg-green-600 grid place-items-center shadow-md transform-gpu origin-top-right will-change-transform transition-transform duration-200 ease-out group-hover/card:scale-150 group-hover/card:translate-x-[-6%] group-hover/card:translate-y-[6%] md:group-hover/card:scale-[1.50]"
            aria-label={`Eco score ${sku.ecoScore}`}
            role="img"
          >
            <span className="pointer-events-none text-white font-mohave text-[11px] md:text-[12px] leading-none tabular-nums translate-y-[2px]">
              {sku.ecoScore}
            </span>
          </div>
        )}

        <div className="absolute bottom-2 left-2 right-2 z-10">
          <h3 className="font-mohave text-white text-base md:text-lg leading-tight line-clamp-2 drop-shadow">{sku.name}</h3>
        </div>
      </div>
    </article>
  )
}

function MarqueeRow({
  children,
  durationSec = 26,
  reverse = false,
  className = '',
  gapClass = 'gap-6 md:gap-8',
}: {
  children: React.ReactNode
  durationSec?: number
  reverse?: boolean
  className?: string
  gapClass?: string
}) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const firstCopyRef = useRef<HTMLDivElement | null>(null)
  const [halfWidth, setHalfWidth] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      if (!firstCopyRef.current) return
      const w = firstCopyRef.current.getBoundingClientRect().width
      setHalfWidth(Math.ceil(w))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (firstCopyRef.current) ro.observe(firstCopyRef.current)
    return () => ro.disconnect()
  }, [])

  const dir = reverse ? 'reverse' : 'normal'
  const pause = () => {
    const el = trackRef.current
    if (el) el.style.animationPlayState = 'paused'
  }
  const resume = () => {
    const el = trackRef.current
    if (el) el.style.animationPlayState = 'running'
  }

  return (
    <div
      className={`group marquee-row relative w-full overflow-hidden ${className}`}
      role="region"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
    >
      <div
        ref={trackRef}
        data-marquee-track
        className="inline-flex whitespace-nowrap will-change-transform select-none"
        style={{
          ['--loopDist' as any]: `${halfWidth}px`,
          animation: halfWidth ? `marqueeVar ${durationSec}s linear infinite ${dir}` : 'none',
        }}
      >
        <div ref={firstCopyRef} className={`inline-flex ${gapClass} items-stretch`}>
          {Array.isArray(children)
            ? children.map((child, i) => (
                <div key={`p1-${i}`} className="shrink-0">
                  {child}
                </div>
              ))
            : children}
        </div>

        <div className="ml-6 md:ml-8" aria-hidden />

        <div className={`inline-flex ${gapClass} items-stretch`}>
          {Array.isArray(children)
            ? children.map((child, i) => (
                <div key={`p2-${i}`} className="shrink-0">
                  {child}
                </div>
              ))
            : children}
        </div>
      </div>

      <style jsx>{`
        @keyframes marqueeVar {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(calc(-1 * var(--loopDist)), 0, 0);
          }
        }
        :global(.marquee-row:hover) [data-marquee-track] {
          animation-play-state: paused !important;
        }
        @media (prefers-reduced-motion: reduce) {
          :global([data-marquee-track]) {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  )
}

export default function DiscoveryPane({
  initialSkus,
  bgSrc = '/pexels-samandgos-709552.jpg',
  shuffleSeed = 0,
}: DiscoveryPaneProps) {
  const safeAll = useMemo(() => {
    const list = (Array.isArray(initialSkus) ? initialSkus : []).filter(Boolean)
    const bySlug = new Map<string, SKU>()
    for (const s of list) {
      const slug = s.slug || slugifyName(s.name)
      if (!bySlug.has(slug)) bySlug.set(slug, { ...s, slug })
    }
    return Array.from(bySlug.values())
  }, [initialSkus])

  const docs: Doc[] = useMemo(() => {
    const textOf = (s: SKU) =>
      [
        s.name,
        (s as any).shortDescription,
        s.description,
        (s as any).why,
        (s as any).howToUse,
        (s as any).sustainability,
        (s as any).beforeYouSwitch,
        (s as any).endOfLife,
        (s as any).priceNotes,
        Array.isArray((s as any).tags) ? (s as any).tags.join(' ') : (s as any).tags,
        typeof (s as any).specs === 'object' ? JSON.stringify((s as any).specs) : (s as any).specs,
      ]
        .filter(Boolean)
        .join(' • ')

    return safeAll.map((s) => {
      const slug = s.slug || slugifyName(s.name)
      return {
        id: slug,
        slug,
        title: s.name,
        preview: s.description || (s as any).shortDescription || (s as any).why || '',
        image: s.imageUrl,
        ecoScore: typeof s.ecoScore === 'number' ? s.ecoScore : undefined,
        text: textOf(s),
      }
    })
  }, [safeAll])

  const { ready, query, setQuery, search } = useKnnSearch(docs)

  const [flashKey, setFlashKey] = useState(0)
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const didMountFlashRef = useRef(false)

  useEffect(() => {
    if (!didMountFlashRef.current) {
      didMountFlashRef.current = true
      return
    }
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current)
    flashTimerRef.current = setTimeout(() => setFlashKey((k) => k + 1), 1000)
    return () => {
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current)
    }
  }, [query])

  const filtered: SKU[] = useMemo(() => {
    if (!ready) return safeAll
    const q = (query ?? '').trim()
    if (!q) return safeAll

    const hits = (search(q, Math.min(28, safeAll.length)) as any[]) ?? []
    const mapBySlug = new Map<string, SKU>(safeAll.map((s) => [s.slug || slugifyName(s.name), s]))
    const ordered: SKU[] = []
    const seen = new Set<string>()

    for (const h of hits) {
      const sk = mapBySlug.get(h?.slug)
      if (sk && !seen.has(sk.slug!)) {
        seen.add(sk.slug!)
        ordered.push(sk)
      }
    }
    return ordered.length ? ordered : safeAll
  }, [ready, query, safeAll, search])

  const { oddItems, evenItems } = useMemo(() => {
    const odd: SKU[] = []
    const even: SKU[] = []

    filtered.forEach((sku, idx) => {
      const raw = (sku as any)?.id
      let n: number | null = null
      if (typeof raw === 'number') n = raw
      else if (typeof raw === 'string') {
        const digits = raw.replace(/\D+/g, '')
        n = digits ? parseInt(digits, 10) : null
      }
      const useEven = n != null ? n % 2 === 0 : idx % 2 === 0
      if (useEven) even.push(sku)
      else odd.push(sku)
    })

    const oddBase = cyrb32('odd|' + odd.map((s) => String((s as any)?.id ?? s.slug ?? s.name)).join('|'))
    const evenBase = cyrb32('even|' + even.map((s) => String((s as any)?.id ?? s.slug ?? s.name)).join('|'))
    const oddSeed = mix(oddBase, shuffleSeed)
    const evenSeed = mix(evenBase, shuffleSeed)

    return {
      oddItems: shuffleDeterministic(odd, oddSeed),
      evenItems: shuffleDeterministic(even, evenSeed),
    }
  }, [filtered, shuffleSeed])

  const suggestDocs = useMemo(
    () =>
      docs.map((d) => ({
        slug: d.slug,
        title: d.title,
        preview: d.preview,
        image: d.image,
        ecoScore: d.ecoScore ?? null,
      })),
    [docs]
  )

  return (
    <>
      <SearchBar
        value={query ?? ''}
        onSearch={(q) => setQuery(q)}
        onChangeQuery={(q) => setQuery(q)}
        debounceMs={150}
        disabled={false}
        loading={!ready}
      />

      <section className="relative w-full">
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <Image
            src={bgSrc}
            alt=""
            fill
            priority={false}
            className="object-cover"
            style={{ filter: 'contrast(0.9) brightness(0.98)' }}
          />
          <div className="absolute inset-0 bg-white/70 dark:bg-black/40" />
        </div>

        <HeroBanner />

        {oddItems.length > 0 && (
          <MarqueeRow className="pt-8 pb-4" reverse durationSec={300}>
            {oddItems.map((sku, i) => (
              <MiniCard key={sku.slug || `${sku.id ?? 'odd'}-${i}`} sku={sku} flashKey={flashKey} />
            ))}
          </MarqueeRow>
        )}

        <div className="h-3 md:h-4" />

        {evenItems.length > 0 && (
          <MarqueeRow className="pt-4 pb-8" durationSec={300}>
            {evenItems.map((sku, i) => (
              <MiniCard key={sku.slug || `${sku.id ?? 'even'}-${i}`} sku={sku} flashKey={flashKey} />
            ))}
          </MarqueeRow>
        )}
      </section>

      <style jsx global>{`
        @keyframes flashWhite {
          0% {
            opacity: 0;
          }
          25% {
            opacity: 0.35;
          }
          100% {
            opacity: 0;
          }
        }
        .flash-white {
          background: white;
          animation: flashWhite 800ms ease-in-out both;
        }
      `}</style>
    </>
  )
}
