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
    imageUrl: d.image,
    ecoScore: d.ecoScore,
    description: d.preview,
  }
}

const RESULTS_DEBOUNCE_MS = 500 // 0.5s inactivity before refreshing results/URL

export default function SearchResultsClient({ docs }: Props) {
  const router = useRouter()
  const params = useSearchParams()
  const { ready, search, setQuery } = useKnnSearch(docs)

  // Read initial ?q= once to seed local state
  const initialQ = params.get('q') ?? ''
  const [inputValue, setInputValue] = useState(initialQ)
  const [debouncedValue, setDebouncedValue] = useState(initialQ)

  // Track the last value we wrote to the URL so we don't loop
  const lastUrlQRef = useRef(initialQ)

  // Initialize KNN & handle back/forward via popstate
  useEffect(() => {
    setQuery(initialQ)

    const onPop = () => {
      const urlQ = new URL(window.location.href).searchParams.get('q') ?? ''
      lastUrlQRef.current = urlQ
      setInputValue(urlQ)
      setDebouncedValue(urlQ)
      setQuery(urlQ)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setQuery])

  // Debounce: after user stops typing, update results & URL
  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedValue(inputValue)
      setQuery(inputValue)

      if (lastUrlQRef.current !== inputValue) {
        lastUrlQRef.current = inputValue
        router.replace(`/search?q=${encodeURIComponent(inputValue)}`, { scroll: false })
      }
    }, RESULTS_DEBOUNCE_MS)
    return () => clearTimeout(id)
  }, [inputValue, router, setQuery])

  // Compute KNN strictly from debounced value (cosine desc)
  const rawResults = useMemo(() => {
    if (!ready) return []
    return debouncedValue ? search(debouncedValue, 36) : []
  }, [ready, debouncedValue, search])

  // De-dupe by slug, preserving KNN order
  const results = useMemo(() => {
    const m = new Map<string, typeof rawResults[number]>()
    for (const r of rawResults) if (!m.has(r.slug)) m.set(r.slug, r)
    return Array.from(m.values())
  }, [rawResults])

  // Handlers: Enter/click submits immediately; typing only sets local state
  const handleSearch = useCallback(
    (q: string) => {
      const trimmed = q.trim()
      if (!trimmed) return
      setInputValue(trimmed)
      setDebouncedValue(trimmed)
      setQuery(trimmed)
      lastUrlQRef.current = trimmed
      router.push(`/search?q=${encodeURIComponent(trimmed)}`)
    },
    [router, setQuery]
  )

  const handleChangeQuery = useCallback((next: string) => {
    setInputValue(next) // no URL writes here; debounce handles it
  }, [])

  return (
    <>
      {/* Full-width header bar, same as main page */}
      <SearchBar
        value={inputValue}
        onSearch={handleSearch}
        onChangeQuery={handleChangeQuery}
        debounceMs={150} // suggestions debounce; results are debounced at 500ms
      />

      {/* Page content in Mohave */}
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 font-mohave">
        <p className="text-sm text-gray-600">
          {inputValue ? `Top results for “${inputValue}”` : 'Type to search products and swaps'}
        </p>

        {/* Animated grid consumes KNN-ordered results */}
        <AnimatedResultsGrid skus={results.map(toSKU)} />
      </div>
    </>
  )
}
