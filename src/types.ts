// src/types.ts
export interface SKU {
  id?: string | number
  slug?: string
  name: string

  // summaries
  shortDescription?: string
  description?: string

  // media
  imageUrl?: string

  // scoring / meta
  ecoScore?: number
  difficultyLevel?: string
  countryOfOrigin?: string
  tags?: string[]

  // narrative sections
  why?: string
  howToUse?: string
  sustainability?: string
  priceNotes?: string

  // structured bits
  specs?: {
    material?: string
    certifications?: string[] | string
    [k: string]: unknown
  }
  certifications?: string[]

  // guidance lists
  beforeYouSwitch?: string[]
  pros?: string[]
  cons?: string[]
  endOfLife?: string[]

  // relations
  alternatives?: string[]
  bundleWith?: string[]

  // retail / links
  retailers?: string[]
  // retailerLinks?: Record<string, string | null>
  website?: string

  // lifecycle / impact
  lifespanMonths?: number
  impact?: {
    pesticidesAvoided_kg?: number
    waterSaved_L?: number
    [k: string]: unknown
  }

  // misc
  notSuitableIf?: string[]
}
