// velite.config.ts
// Version-agnostic: using `s` validators from Velite (or your adapter)
// Make sure your mapper/types line up with these field names.

import { defineConfig, defineCollection, s } from "velite"

const recommendations = defineCollection({
  name: "Recommendation",
  // Resolved under contentDir below → content/recommendations/*.mdx
  pattern: "recommendations/*.mdx",

  schema: s.object({
    // Core
    id: s.number().optional(),                  // optional if you don't always set it
    slug: s.string().optional(),                // filename-derived if omitted
    name: s.string(),
    shortDescription: s.string().optional(),
    image: s.string().optional(),               // e.g. /products/bamboo-toothbrush.jpg
    ecoScore: s.number().min(0).max(100).optional(),

    // Text sections
    why: s.string().optional(),
    howToUse: s.string().optional(),
    sustainability: s.string().optional(),
    priceNotes: s.string().optional(),

    // Arrays (render as pill lists / bullets)
    tags: s.array(s.string()).optional(),
    retailers: s.array(s.string()).optional(),
    certifications: s.array(s.string()).optional(),

    // Guidance sections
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
    difficultyLevel: s.string().optional(),       // e.g. "beginner"
    lifespanMonths: s.number().optional(),
    website: s.string().optional(),               // external URL (brand/product)
    date: s.date().optional(),
    skuId: s.string().optional(),

    // Structured/nested
    specs: s
      .object({
        material: s.string().optional(),
        bristles: s.string().optional(),         // used for some personal care items
        packaging: s.string().optional(),
      })
      .optional(),

    impact: s
      .object({
        // Declare the metrics you plan to use; keep optional so schema is flexible
        plasticCasesAvoided_perYear: s.number().optional(),
        waterSaved_L: s.number().optional(),
        pesticidesAvoided_kg: s.number().optional(),
        // add more metrics as your catalog grows
      })
      .optional(),

    // Optional map of retailer → URL (if you plan to deep-link)
    retailerLinks: s.record(s.string(), s.string()).optional(),
  }),

  // Expose compiled MDX body as `body`
  fields: {
    mdx: true,
  },
})

export default defineConfig({
  contentDir: "content",
  collections: { recommendations },
  mdx: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})
