// src/app/search/page.tsx
import { getSearchDocs } from '@/lib/search-docs'
import SearchResultsClient from '@/components/SearchResultsClient'
import Footer from '@/components/Footer'

export const dynamic = 'force-static'
export const revalidate = 60

export default function SearchPage() {
  const docs = getSearchDocs()
  return (
    <>
    <main className="min-h-screen bg-white flex flex-col">
        <SearchResultsClient docs={docs} />
      </main>

      <Footer />
    </>
  )
}
