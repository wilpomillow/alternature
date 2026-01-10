// src/app/favourites/page.tsx
import { getGreenAlternatives } from '@/lib/recommendations'
import FavouritesClient from '@/components/FavouritesClient'
import SearchBar from '@/components/SearchBar'
import Footer from '@/components/Footer'

export const revalidate = 60

export default async function FavouritesPage() {
  const all = await getGreenAlternatives()
  return (
    <main className="min-h-screen bg-white font-mohave">
      <SearchBar />

      <section className="mx-auto max-w-7xl px-4 py-6">
        <h1 className="mb-4 text-2xl font-bold text-green-700">Your Favourites</h1>
      </section>

      <FavouritesClient all={all ?? []} render="animated" />

      <Footer />
    </main>
  )
}
