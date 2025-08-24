// src/components/SearchBarStandalone.tsx
'use client'

import SearchBar from '@/components/SearchBar'

export default function SearchBarStandalone() {
  const handleSearch = (q: string) => {
    // decoupled search – do nothing for now
    // console.log('Search (standalone):', q)
  }

  return (
    <SearchBar onSearch={handleSearch} disabled={false} loading={false} />
  )
}
