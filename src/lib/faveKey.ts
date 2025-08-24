// src/lib/faveKey.ts
import type { SKU } from '@/types'

/** Stable 32-bit hash for strings (cyrb32-ish) */
export function hash32(str: string): number {
  let h = 0x811c9dc5 ^ str.length
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 0x5bd1e995)
    h ^= h >>> 13
  }
  return (h >>> 0) & 0xffffffff
}

/** Build a single favourite key; NOW PREFERS SLUG for cross-source consistency. */
export function faveKeyFrom(
  id?: number | string | null,
  slug?: string | null
): number | null {
  // ✅ Prefer slug (lowercased) so search results and catalogue match
  if (typeof slug === 'string' && slug.trim()) return hash32(slug.trim().toLowerCase())
  // Fallbacks if slug is missing
  if (typeof id === 'number' && Number.isFinite(id)) return id
  if (typeof id === 'string' && id.trim()) return hash32(id.trim())
  return null
}

/** Build a favourite key for a SKU object (prefers slug) */
export function faveKeyForSKU(sku: Partial<SKU> & { slug?: string }): number | null {
  const slug = (sku.slug ?? (sku as any)?.name) as string | undefined
  return faveKeyFrom((sku as any)?.id as any, slug)
}
