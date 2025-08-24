// src/hooks/useKnnSearch.ts
'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { SearchDoc } from '@/lib/search-docs'

export type KnnResult = SearchDoc & { score: number }

const DIM = 512 // hashing space

function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
}

function vecL2(v: Float32Array) {
  let s = 0
  for (let i = 0; i < v.length; i++) s += v[i] * v[i]
  const n = Math.sqrt(s) || 1
  for (let i = 0; i < v.length; i++) v[i] /= n
  return v
}

function hashTrigrams(text: string, dim = DIM) {
  const v = new Float32Array(dim)
  const t = `  ${normalize(text)}  `
  for (let i = 0; i < t.length - 2; i++) {
    const tri = t.slice(i, i + 3)
    let h = 2166136261
    for (let j = 0; j < 3; j++) h = (h ^ tri.charCodeAt(j)) * 16777619
    const idx = Math.abs(h) % dim
    v[idx] += 1
  }
  return vecL2(v)
}

function cosine(a: Float32Array, b: Float32Array) {
  let s = 0
  for (let i = 0; i < a.length; i++) s += a[i] * b[i]
  return s
}

export function useKnnSearch(docs: SearchDoc[]) {
  const [ready, setReady] = useState(false)
  const [query, setQuery] = useState('')
  const indexRef = useRef<{ id: string; vec: Float32Array }[]>([])

  useEffect(() => {
    // build once
    indexRef.current = docs.map(d => ({ id: d.id, vec: hashTrigrams(d.text) }))
    setReady(true)
  }, [docs])

  const byId = useMemo(() => {
    const m = new Map<string, SearchDoc>()
    docs.forEach(d => m.set(d.id, d))
    return m
  }, [docs])

  const search = (q: string, limit = 36): KnnResult[] => {
    const qq = q.trim()
    if (!qq) return []
    const qv = hashTrigrams(qq)
    const scored = indexRef.current.map(({ id, vec }) => ({
      id,
      score: cosine(qv, vec),
    }))
    scored.sort((a, b) => b.score - a.score)
    const out: KnnResult[] = []
    for (const s of scored.slice(0, limit)) {
      const doc = byId.get(s.id)
      if (doc) out.push({ ...doc, score: s.score })
    }
    return out
  }

  return { ready, query, setQuery, search }
}
