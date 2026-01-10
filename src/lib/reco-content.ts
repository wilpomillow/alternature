import { recommendations } from '.velite'
export type Recommendation = (typeof recommendations)[number]

export function listRecommendations(): Recommendation[] {
  return recommendations
}
export function getRecommendationBySlug(slug: string) {
  return recommendations.find(r => (r.slug ?? r._meta?.slug) === slug)
}

export type alternatureSupplier = {
  name: string
  url: string
  imageUrl?: string
}

export type Recommendation = {
  title: string
  summary: string
  ecoScore?: number
  tags?: string[]
  updated?: string
  slug: string
  content: React.ReactNode

  alternatureRecommendation?: {
    suppliers?: alternatureSupplier[]
  }
}