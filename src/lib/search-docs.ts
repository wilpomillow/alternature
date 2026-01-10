// src/lib/search-docs.ts
import { recommendations } from '.velite'

export type SearchDoc = {
  id: string
  slug: string
  title: string
  preview?: string
  image?: string
  ecoScore?: number
  text: string
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null


function pickText(x: unknown) {
  const bag: string[] = []
  const push = (v?: unknown) => {
    if (!v) return
    if (Array.isArray(v)) v.forEach(push)
    else if (isRecord(v)) Object.values(v).forEach(push)
    else bag.push(String(v))
  }
  push(x.name)
  push(x.shortDescription)
  push(x.description)
  push(x.why)
  push(x.howToUse)
  push(x.sustainability)
  push(x.beforeYouSwitch)
  push(x.endOfLife)
  push(x.priceNotes)
  push(x.tags)
  push(x.specs)
  return bag.join(' • ').replace(/\s+/g, ' ').trim()
}

export function getSearchDocs(): SearchDoc[] {
  const seen = new Set<string>()
  const out: SearchDoc[] = []

  for (const r of recommendations as unknown as Record<string, unknown>[]) {
    const slug = String(r.slug ?? r._meta?.slug ?? '').trim()
    if (!slug) continue
    if (seen.has(slug)) continue // ✅ drop duplicates at the source
    seen.add(slug)

    const title = String(r.name ?? r.title ?? slug)
    out.push({
      id: slug,                    // ✅ id = slug (guaranteed unique after dedupe)
      slug,
      title,
      preview: r.shortDescription ?? r.seoDescription ?? r.why ?? '',
      image: r.image,
      ecoScore: typeof r.ecoScore === 'number' ? r.ecoScore : undefined,
      text: pickText(r),
    })
  }

  return out
}