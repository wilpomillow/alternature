// src/components/SearchResultsClient.tsx
'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useKnnSearch } from '@/hooks/useKnnSearch'
import type { SearchDoc } from '@/lib/search-docs'
import AnimatedResultsGrid from '@/components/AnimatedResultsGrid'
import type { SKU } from '@/types'
import SearchBar from '@/components/SearchBar'

type Props = { docs: SearchDoc[] }

function toSKU(d: SearchDoc): SKU {
  return {
    id: d.slug,
    slug: d.slug,
    name: d.title,
    description: d.preview ?? '',
    imageUrl: d.image ?? null,
    ecoScore: typeof d.ecoScore === 'number' ? d.ecoScore : undefined,
  } as any
}

const RESULTS_DEBOUNCE_MS = 150

export default function SearchResultsClient({ docs }: Props) {
  const params = useSearchParams()
  const initialQ = params?.get('q') ?? ''
  const router = useRouter()

  const { ready, query, setQuery, search } = useKnnSearch(docs)

  const [inputValue, setInputValue] = useState(initialQ)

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
  }, [inputValue])

  useEffect(() => {
    setQuery(initialQ)
  }, [initialQ, setQuery])

  const [debouncedValue, setDebouncedValue] = useState(initialQ)
  const lastUrlQRef = useRef(initialQ)

  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedValue(inputValue)
      if (lastUrlQRef.current !== inputValue) {
        lastUrlQRef.current = inputValue
        router.replace(`/search?q=${encodeURIComponent(inputValue)}`, { scroll: false })
      }
    }, RESULTS_DEBOUNCE_MS)
    return () => clearTimeout(id)
  }, [inputValue, router, setQuery])

  const rawResults = useMemo(() => {
    if (!ready) return []
    return debouncedValue ? (search(debouncedValue, 36) as any[]) : []
  }, [ready, debouncedValue, search])

  const results = useMemo(() => {
    const m = new Map<string, typeof rawResults[number]>()
    for (const r of rawResults) {
      const k = String(r?.slug ?? r?.id ?? '')
      if (k && !m.has(k)) m.set(k, r)
    }
    return Array.from(m.values()).map((d) => toSKU(d))
  }, [rawResults])

  const onSearch = useCallback(
    (q: string) => {
      setInputValue(q)
      setQuery(q)
    },
    [setQuery]
  )

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <SearchBar
          density="compact"
          value={inputValue}
          onSearch={onSearch}
          onChangeQuery={(q) => setInputValue(q)}
          debounceMs={150}
          disabled={false}
          loading={!ready}
          suggestDocs={docs as any}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatedResultsGrid skus={results} flashKey={flashKey} />
      </div>
    </div>
  )
}
