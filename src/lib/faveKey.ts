// src/lib/faveKey.ts
import type { SKU } from '@/types'

export function hash32(str: string): number {
  let h = 0x811c9dc5 ^ str.length
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 0x5bd1e995)
    h ^= h >>> 13
  }
  return (h >>> 0) & 0xffffffff
}

export function faveKeyFrom(
  id?: number | string | null,
  slug?: string | null
): number | null {
  const s = (slug ?? '').trim()
  if (!s) return null
  const key = `${id ?? ''}:${s}`
  return hash32(key)
}

export function faveKeyFromSku(sku: SKU): number | null {
  const slug = (sku.slug ?? sku.name ?? '').trim()
  return faveKeyFrom(sku.id ?? null, slug || null)
}

/**
 * Backwards-compatible alias
 * (matches imports expecting `faveKeyForSKU`)
 */
export const faveKeyForSKU = faveKeyFromSku
