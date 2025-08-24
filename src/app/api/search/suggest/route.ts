import { NextResponse } from 'next/server'
import Fuse from 'fuse.js'
import { getSearchDocs } from '@/lib/search-docs'

let fuse: Fuse<ReturnType<typeof getSearchDocs>[number]> | null = null
function ensureFuse() {
  if (fuse) return fuse
  fuse = new Fuse(getSearchDocs(), {
    includeScore: true,
    keys: [
      { name: 'title',  weight: 0.55 },
      { name: 'preview',weight: 0.25 },
      { name: 'text',   weight: 0.20 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  })
  return fuse
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get('q')?.trim() ?? ''
  if (!q) return NextResponse.json({ items: [] })
  const hits = ensureFuse().search(q, { limit: 6 }).map(r => ({
    slug: r.item.slug,
    title: r.item.title,
    preview: r.item.preview,
    image: r.item.image,
    ecoScore: r.item.ecoScore ?? null,
  }))
  return NextResponse.json({ items: hits })
}
