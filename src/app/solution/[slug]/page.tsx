// src/app/solution/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Footer from '@/components/Footer'
import SearchBarStandalone from '@/components/SearchBarStandalone'
import { getGreenAlternatives } from '@/lib/recommendations'
import FavouriteHeart from '@/components/FavouriteHeart'

const toSlug = (s: string) =>
  (s || '').toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

export const dynamic = 'force-static'
export const revalidate = 60 * 60 * 24 // revalidate daily

export async function generateStaticParams() {
  const skus = (await getGreenAlternatives()) ?? []
  return skus.filter(Boolean).map((s: any) => ({ slug: toSlug(s.name) }))
}

export default async function SolutionPage({ params }: { params: { slug: string } }) {
  // ✅ fix the typo here
  const all = (await getGreenAlternatives()) ?? []
  const sku = all.find((s: any) => toSlug(s.name) === params.slug)
  if (!sku) return notFound()

  const img = `/images/skus/${toSlug(sku.name)}.jpg`
  const stableSlug = (sku as any).slug ?? params.slug ?? toSlug(sku.name)

  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Keep the search bar at the top */}
      <SearchBarStandalone />

      {/* Hero: fixed size card (max-w 300px, h 160px) */}
      <section className="px-4">
        <div className="relative w-full max-w-[300px] h-[160px] mx-auto rounded-lg overflow-hidden">
          {/* Base image */}
          <Image src={img} alt={sku.name} fill className="object-cover rounded-lg" />

          {/* Dim overlay (kept), but ensure it never blocks the heart */}
          <div className="absolute inset-0 rounded-lg bg-black/30 z-10 pointer-events-none" />

          {/* ❤️ Favourite — top-left, above everything */}
          <div className="absolute top-2 left-2 z-20">
            <FavouriteHeart
              id={sku.id as any}
              slug={stableSlug}
              // make the icon stand out on any image
              className="bg-black/40 ring-1 ring-white/70 hover:bg-black/50"
            />
          </div>

          {/* Text overlay */}
          <div className="absolute inset-x-0 bottom-0 p-2 z-20">
            <h1 className="text-white text-sm font-bold drop-shadow line-clamp-1">{sku.name}</h1>
            {sku.description && (
              <p className="text-white/90 mt-1 text-[11px] leading-tight line-clamp-2">
                {sku.description}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Content (no CTA) */}
      <section className="max-w-5xl mx-auto px-4 py-10 md:py-14 w-full">
        {/* Eco score */}
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-600 text-white text-lg font-bold">
            {Number.isFinite(sku.ecoScore) ? sku.ecoScore : '—'}
          </div>
          <div className="text-gray-700">
            <p className="font-medium">Eco Score</p>
            <p className="text-sm text-gray-500">Higher is better</p>
          </div>
        </div>

        {/* Why it’s sustainable */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900">Why it’s a sustainable product</h2>
          <div className="mt-3 text-gray-700 leading-relaxed">
            {/[•\-\n]/.test(sku.why) ? (
              <ul className="list-disc list-inside space-y-2">
                {sku.why
                  .split(/\n|•|-/)
                  .map((s: string) => s.trim())
                  .filter(Boolean)
                  .map((point: string, i: number) => <li key={i}>{point}</li>)}
              </ul>
            ) : (
              <p>
                {sku.why ||
                  'This product reduces environmental impact compared to typical alternatives.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Keep footer (no CTA) */}
      <div className="-mt-4 md:-mt-6 lg:-mt-8">
        <Footer />
      </div>
    </main>
  )
}
