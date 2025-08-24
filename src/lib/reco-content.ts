import { recommendations } from '.velite'
export type Recommendation = (typeof recommendations)[number]

export function listRecommendations(): Recommendation[] {
  return recommendations
}
export function getRecommendationBySlug(slug: string) {
  return recommendations.find(r => (r.slug ?? r._meta?.slug) === slug)
}
