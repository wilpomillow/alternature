// src/components/SearchBar.tsx
'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Search, User, Heart, ShoppingBag, Trophy } from 'lucide-react'
import { useAchievements } from '@/hooks/useAchievements'

type Suggestion = {
  slug: string
  title: string
  preview?: string | null
  image?: string | null
  ecoScore?: number | null
}

type Props = {
  value?: string
  onSearch?: (q: string) => void | Promise<void>
  disabled?: boolean
  loading?: boolean
  onChangeQuery?: (q: string) => void
  debounceMs?: number
}

function useMe() {
  const [checking, setChecking] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const refresh = useCallback(() => {
    let alive = true
    setChecking(true)

    fetch('/api/auth/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (!alive) return
        setIsLoggedIn(!!data?.user)
        setChecking(false)
      })
      .catch(() => {
        if (!alive) return
        setIsLoggedIn(false)
        setChecking(false)
      })

    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    const cleanup = refresh()
    return cleanup
  }, [refresh])

  return { checking, isLoggedIn, refresh }
}

export default function SearchBar({
  value,
  onSearch,
  disabled,
  loading,
  onChangeQuery,
  debounceMs = 150,
}: Props) {
  const router = useRouter()
  const pathname = usePathname() || '/'
  const { record, summary } = useAchievements()
  const { checking: checkingMe, isLoggedIn } = useMe()

  const [q, setQ] = useState(value ?? '')
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<Suggestion[]>([])
  const [highlight, setHighlight] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRefMobile = useRef<HTMLInputElement>(null)
  const inputRefDesktop = useRef<HTMLInputElement>(null)
  const disableApiRef = useRef(false)
  const latestQRef = useRef(q)

  useEffect(() => {
    if (value !== undefined && value !== q) setQ(value)
  }, [value, q])

  const run = useCallback(async () => {
    const query = (value ?? q).trim()
    if (!query) return
    setOpen(false)
    record('search')

    if (onSearch) {
      await onSearch(query)
      return
    }

    router.push(`/search?q=${encodeURIComponent(query)}`)
  }, [router, onSearch, q, value, record])

  // ✅ User icon behavior:
  // - logged out => /login?next=<current path>
  // - logged in  => /me
  const onUserClick = useCallback(() => {
    if (isLoggedIn) {
      router.push('/me')
      return
    }
    router.push(`/login?next=${encodeURIComponent(pathname)}`)
  }, [isLoggedIn, router, pathname])

  useEffect(() => {
    latestQRef.current = q
    const onlySpaces = q.replace(/\s/g, '').length === 0
    if (onlySpaces || disableApiRef.current) {
      setItems([])
      setOpen(false)
      return
    }

    const controller = new AbortController()
    const id = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search/suggest?q=${encodeURIComponent(q)}`, {
          cache: 'no-store',
          signal: controller.signal,
        })
        if (res.status === 404) {
          disableApiRef.current = true
          setItems([])
          setOpen(false)
          return
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        if (controller.signal.aborted) return
        if (latestQRef.current !== q) return

        const list: Suggestion[] = Array.isArray(data?.items) ? data.items.slice(0, 6) : []
        setItems(list)
        setHighlight(0)

        const active = document.activeElement as HTMLElement | null
        const isFocused = active === inputRefMobile.current || active === inputRefDesktop.current
        setOpen(isFocused && list.length > 0)
      } catch {
        if (!controller.signal.aborted) {
          setItems([])
          setOpen(false)
        }
      }
    }, debounceMs)

    return () => {
      clearTimeout(id)
      controller.abort()
    }
  }, [q, debounceMs])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current) return
      if (!rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      run()
      return
    }
    if (!open || !items.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlight((h) => Math.min(h + 1, items.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlight((h) => Math.max(0, h - 1))
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const inputProps = {
    value: q,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.value
      setQ(next)
      onChangeQuery?.(next)
    },
    onKeyDown,
    onFocus: () => items.length && setOpen(true),
    placeholder: 'Search greener swaps…',
    autoComplete: 'off' as const,
    spellCheck: false,
    enterKeyHint: 'search' as const,
    role: 'combobox' as const,
    'aria-haspopup': 'listbox' as const,
    'aria-autocomplete': 'list' as const,
    'aria-expanded': open,
    'aria-activedescendant': open && items.length ? `sugg-${highlight}` : undefined,
    'aria-label': 'Search',
    className:
      'w-full px-4 py-2 pr-10 rounded-full bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50 font-mohave',
    disabled,
    type: 'text',
  }

  const SuggestList = ({ desktop }: { desktop?: boolean }) =>
    open ? (
      <div
        className={`absolute left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden font-mohave ${
          desktop ? 'hidden md:block' : 'md:hidden'
        }`}
      >
        <ul id="search-suggest" role="listbox" className="max-h-80 overflow-auto">
          {items.map((s, i) => (
            <li
              id={`sugg-${i}`}
              key={`${s.slug}-${i}`}
              role="option"
              aria-selected={i === highlight}
              className={`px-3 py-2 cursor-pointer ${i === highlight ? 'bg-gray-100' : ''}`}
              onMouseEnter={() => setHighlight(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setOpen(false)
                record('view_recommendation')
                router.push(`/recommendations/${s.slug}`)
              }}
            >
              <div className="flex items-center gap-3">
                {s.image ? (
                  <img src={s.image} alt="" className="w-8 h-8 rounded object-cover border" />
                ) : (
                  <div className="w-8 h-8 rounded bg-gray-100 border" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate font-mohave">{s.title}</p>
                  {s.preview ? <p className="text-xs text-gray-600 truncate font-mohave">{s.preview}</p> : null}
                </div>
                {typeof s.ecoScore === 'number' && (
                  <span className="text-[16px] text-green-700 font-semibold border px-1.5 py-0.5 rounded">
                    {s.ecoScore}
                  </span>
                )}
              </div>
            </li>
          ))}

          <li
            id={`sugg-${items.length}`}
            role="option"
            aria-selected={highlight === items.length}
            className={`px-3 py-2 cursor-pointer border-t ${highlight === items.length ? 'bg-gray-100' : ''} font-mohave`}
            onMouseEnter={() => setHighlight(items.length)}
            onMouseDown={(e) => e.preventDefault()}
            onClick={run}
          >
            <div className="flex items-center gap-2 text-gray-700">
              <Search className="h-4 w-4" />
              <span>Search for “{q}”</span>
            </div>
          </li>
        </ul>

        <div className="sr-only" aria-live="polite">
          {items.length ? `${items.length} suggestions` : 'No suggestions'}
        </div>
      </div>
    ) : null

  const AchievementsIcon = () => (
    <Link href="/achievements" aria-label="Achievements" className="relative">
      <Trophy className="h-5 w-5 text-gray-600" />
      {summary.unlockedCount > 0 && (
        <span className="absolute -top-1 -right-1 text-[10px] leading-none px-1.5 py-0.5 rounded-full bg-green-600 text-white">
          {summary.unlockedCount}
        </span>
      )}
    </Link>
  )

  const UserIconButton = () => (
    <button
      type="button"
      aria-label={isLoggedIn ? 'My dashboard' : 'Log in or register'}
      title={isLoggedIn ? 'My dashboard' : 'Log in / Register'}
      onClick={onUserClick}
      disabled={disabled || loading || checkingMe}
      className="disabled:opacity-60"
    >
      <User className="h-5 w-5 text-gray-600" />
    </button>
  )

  return (
    <div className="sticky top-0 z-50 bg-white py-4 md:py-6 px-4 shadow-sm font-mohave" ref={rootRef}>
      <div className="relative max-w-7xl mx-auto">
        <div className="md:hidden">
          <div className="flex items-center justify-center mb-2">
            <Link href="/" aria-label="Home">
              <img src="/logo.png" alt="alternature logo" className="h-10 object-contain cursor-pointer" />
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <input ref={inputRefMobile} {...inputProps} />
              <button
                aria-label="Search"
                onClick={run}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 disabled:opacity-50"
                disabled={disabled || loading}
                type="button"
              >
                <Search className="h-4 w-4 text-gray-500" />
              </button>
              <SuggestList />
            </div>

            <div className="flex items-center gap-4">
              <UserIconButton />
              <Link href="/favourites" aria-label="Favourites">
                <Heart className="h-5 w-5 text-gray-600" />
              </Link>
              <AchievementsIcon />
              <ShoppingBag className="h-5 w-5 text-gray-600" />
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-end min-h-[24px]">
          <Link href="/" className="absolute left-0 flex items-center h-12" aria-label="Home">
            <img src="/logo.png" alt="alternature logo" className="h-[80%] object-contain cursor-pointer" />
          </Link>

          <div className="absolute left-1/2 -translate-x-1/2 w-1/3">
            <div className="relative">
              <input ref={inputRefDesktop} {...inputProps} />
              <button
                aria-label="Search"
                onClick={run}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 disabled:opacity-50"
                disabled={disabled || loading}
                type="button"
              >
                <Search className="h-4 w-4 text-gray-500" />
              </button>

              <SuggestList desktop />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <UserIconButton />
            <Link href="/favourites" aria-label="Favourites">
              <Heart className="h-5 w-5 text-gray-600" />
            </Link>
            <AchievementsIcon />
            <ShoppingBag className="h-5 w-5 text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  )
}
