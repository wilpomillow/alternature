// velite.config.ts
// Version-agnostic: using `s` validators from Velite (or your adapter)
// Make sure your mapper/types line up with these field names.

import { defineConfig, defineCollection, s } from "velite"

const recommendations = defineCollection({
  name: "Recommendation",
  pattern: "recommendations/*.mdx",

  schema: s.object({
    // Core
    id: s.number().optional(),                 
    slug: s.string().optional(),               
    name: s.string(),
    shortDescription: s.string().optional(),
    image: s.string().optional(),              
    ecoScore: s.number().min(0).max(100).optional(),

    // Text sections
    why: s.string().optional(),
    howToUse: s.string().optional(),
    sustainability: s.string().optional(),
    priceNotes: s.string().optional(),

    // Arrays (render as pill lists / bullets)
    tags: s.array(s.string()).optional(),
    certifications: s.array(s.string()).optional(),

    // Guidance sectionsretailerLinks
    beforeYouSwitch: s.array(s.string()).optional(),
    pros: s.array(s.string()).optional(),
    cons: s.array(s.string()).optional(),
    endOfLife: s.array(s.string()).optional(),
    notSuitableIf: s.array(s.string()).optional(),

    // Cross-links / bundles
    alternatives: s.array(s.string()).optional(), // slugs of related SKUs
    bundleWith: s.array(s.string()).optional(),   // slugs of companion SKUs

    // Meta / SEO / misc
    seoTitle: s.string().optional(),
    seoDescription: s.string().optional(),
    countryOfOrigin: s.string().optional(),
    difficultyLevel: s.string().optional(),      
    lifespanMonths: s
      .union([s.number(), s.string()])
      .transform((v) => String(v))
      .optional(),
    website: s.string().optional(),              
    date: s.date().optional(),
    skuId: s.string().optional(),

    // Structured/nested
    specs: s
      .object({
        material: s.string().optional(),
        bristles: s.string().optional(),         
        packaging: s.string().optional(),
      })
      .optional(),

    impact: s
      .object({
        plasticCasesAvoided_perYear: s.number().optional(),
        waterSaved_L: s.number().optional(),
        pesticidesAvoided_kg: s.number().optional(),
        // add more metrics as your catalog grows
      })
      .optional(),

    alterNatureRecommendation: s
  .object({
    suppliers: s.array(
      s.object({
        name: s.string(),
        url: s.string(),
        imageUrl: s.string().optional(),
      })
    ).default([]),
  })
  .optional(),


  }),

  fields: {
    mdx: true,
  },
})

export default defineConfig({
  collections: { recommendations },
  mdx: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})
