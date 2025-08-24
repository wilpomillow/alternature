// src/app/recommendations/[slug]/page.tsx
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { recommendations } from ".velite"
import { getRecommendationBySlug } from "@/lib/recommendations"
import SearchBarStandalone from "@/components/SearchBarStandalone"
import Footer from "@/components/Footer"
import type { SKU } from "@/types"
import FavouriteHeart from "@/components/FavouriteHeart"   // ← NEW

export const dynamic = "force-static"
export const revalidate = 60 * 60 * 24

type Params = { slug: string }

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { slug } = await params
  const raw: any | undefined = (recommendations ?? []).find(
    (r: any) => r.slug === slug || r?._meta?.slug === slug
  )
  return {
    title: raw?.seoTitle ?? (raw?.name ? `${raw.name} — AlterNature` : "Recommendation — AlterNature"),
    description: raw?.seoDescription ?? raw?.shortDescription ?? raw?.description ?? undefined,
  }
}

const asArray = <T,>(v: any): T[] => (Array.isArray(v) ? v : v ? [v] : [])
const isLocal = (src?: string): src is string => !!src && src.startsWith("/")

export default async function RecommendationPage(
  { params }: { params: Promise<Params> }
) {
  const { slug } = await params

  // Mapped data (normalized)
  const reco: SKU | undefined = getRecommendationBySlug(slug)
  if (!reco) return notFound()

  // Raw Velite doc (for compiled MDX + fallbacks)
  const raw: any | undefined = (recommendations ?? []).find(
    (r: any) => (r.slug ?? r?._meta?.slug) === slug
  )
  const MDXBody = raw?.body

  const {
    name,
    shortDescription,
    imageUrl,
    website,
    ecoScore,
    difficultyLevel,
    countryOfOrigin,
    tags = [],
    why,
    howToUse,
    sustainability,
    specs,
    certifications = [],
    priceNotes,
    lifespanMonths,
    impact,
    retailers = [],
    retailerLinks,
    id,                      // ← ensure we have id if available
  } = reco

  const beforeYouSwitch = asArray<string>(reco.beforeYouSwitch ?? raw?.beforeYouSwitch)
  const alternatives    = asArray<string>(reco.alternatives ?? raw?.alternatives)
  const pros            = asArray<string>(reco.pros ?? raw?.pros)
  const cons            = asArray<string>(reco.cons ?? raw?.cons)
  const endOfLife       = asArray<string>(reco.endOfLife ?? raw?.endOfLife)

  const title = name ?? "Recommendation"
  const whyBullets =
    typeof why === "string"
      ? why.split(/\r?\n|•/g).map((s) => s.trim()).filter(Boolean)
      : []

  // Favourites: prefer slug for stable key across pages
  const stableSlug = (reco as any)?.slug ?? slug

  return (
    <main className="min-h-screen bg-white flex flex-col font-mohave">
      <SearchBarStandalone />

      <section className="px-4 py-8 md:py-10">
        <div className="mx-auto w-full max-w-5xl">
          {/* Title + meta */}
          <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h1>
              {shortDescription && (
                <p className="mt-1 text-gray-700">{shortDescription}</p>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-600">
                {typeof ecoScore === "number" && (
                  <span className="inline-flex items-center rounded-full px-2.5 py-1 bg-green-600 text-white">
                    Eco score: <span className="font-semibold ml-1">{ecoScore}</span>
                  </span>
                )}
                {difficultyLevel && (
                  <span className="inline-flex items-center rounded-full px-2.5 py-1 border border-gray-200">
                    Difficulty: <span className="font-semibold ml-1 capitalize">{difficultyLevel}</span>
                  </span>
                )}
                {countryOfOrigin && (
                  <span className="inline-flex items-center rounded-full px-2.5 py-1 border border-gray-200">
                    Made in <span className="font-semibold ml-1">{countryOfOrigin}</span>
                  </span>
                )}
                {website && (
                  <a
                    href={website}
                    target="_blank" rel="noreferrer"
                    className="inline-flex items-center rounded-full px-2.5 py-1 border border-gray-200 hover:bg-gray-50"
                  >
                    More info ↗
                  </a>
                )}
              </div>
              {tags?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {tags.map((t, i) => (
                    <span key={i} className="inline-flex items-center rounded-full px-3 py-1 text-sm bg-gray-100">
                      {String(t).replace(/-/g, " ")}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {imageUrl && (
              <div className="shrink-0 w-full md:w-64">
                {/* Fixed height = 160px, as requested */}
                <div className="relative w-full h-[160px] rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                  {isLocal(imageUrl) ? (
                    <Image src={imageUrl} alt={title} fill className="object-cover" />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
                  )}

                  {/* ❤️ Favourite — top-left overlay, white outline always, green fill when selected */}
                  <div className="absolute top-2 left-2 z-20">
                    <FavouriteHeart
                      id={id as any}
                      slug={stableSlug}
                      className="bg-black/40 hover:bg-black/50"
                    />
                  </div>
                </div>
              </div>
            )}
          </header>

          {/* main content card */}
          <div className="mt-6 rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-5 md:p-7 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* left column */}
              <div className="md:col-span-2 space-y-6">
                {/* Why */}
                {whyBullets.length > 0 ? (
                  <section>
                    <h2 className="text-lg font-semibold text-gray-900">Why we like it</h2>
                    <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-gray-700">
                      {whyBullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </section>
                ) : why ? (
                  <section>
                    <h2 className="text-lg font-semibold text-gray-900">Why we like it</h2>
                    <p className="mt-2 text-gray-700 whitespace-pre-line">{why}</p>
                  </section>
                ) : null}

                {/* How to use */}
                {howToUse && (
                  <section>
                    <h2 className="text-lg font-semibold text-gray-900">How to use</h2>
                    <p className="mt-2 text-gray-700 whitespace-pre-line">{howToUse}</p>
                  </section>
                )}

                {/* Before you switch */}
                {beforeYouSwitch.length > 0 && (
                  <section>
                    <h2 className="text-lg font-semibold text-gray-900">Before you switch</h2>
                    <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-gray-700">
                      {beforeYouSwitch.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </section>
                )}

                {/* Pros / Cons */}
                {(pros.length > 0 || cons.length > 0) && (
                  <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pros.length > 0 && (
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">Pros</h2>
                        <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-gray-700">
                          {pros.map((p, i) => <li key={i}>{p}</li>)}
                        </ul>
                      </div>
                    )}
                    {cons.length > 0 && (
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">Cons</h2>
                        <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-gray-700">
                          {cons.map((c, i) => <li key={i}>{c}</li>)}
                        </ul>
                      </div>
                    )}
                  </section>
                )}

                {/* End of life */}
                {endOfLife.length > 0 && (
                  <section>
                    <h2 className="text-lg font-semibold text-gray-900">End of life</h2>
                    <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-gray-700">
                      {endOfLife.map((e, i) => <li key={i}>{e}</li>)}
                    </ul>
                  </section>
                )}

                {/* Sustainability summary */}
                {sustainability && (
                  <section>
                    <h2 className="text-lg font-semibold text-gray-900">Sustainability</h2>
                    <p className="mt-2 text-gray-700 whitespace-pre-line">{sustainability}</p>
                  </section>
                )}

                {/* 🔹 MDX body (“More details”) */}
                {MDXBody && (
                  <article className="prose prose-neutral max-w-none mt-6">
                    <MDXBody />
                  </article>
                )}
              </div>

              {/* right column */}
              <aside className="space-y-4">
                {/* Price notes */}
                {priceNotes && (
                  <div className="rounded-xl border border-gray-200 p-4">
                    <div className="text-xs uppercase tracking-wide text-gray-500">Price notes</div>
                    <p className="mt-1 text-sm text-gray-700">{priceNotes}</p>
                  </div>
                )}

                {/* Longevity & impact */}
                {(typeof lifespanMonths === "number" || impact) && (
                  <div className="rounded-xl border border-gray-200 p-4">
                    <div className="text-xs uppercase tracking-wide text-gray-500">Longevity & impact</div>
                    {typeof lifespanMonths === "number" && (
                      <p className="mt-1 text-sm text-gray-700">
                        Expected lifespan: <span className="font-semibold">{lifespanMonths} months</span>
                      </p>
                    )}
                    {impact && (
                      <ul className="mt-2 text-sm text-gray-700 space-y-1">
                        {typeof (impact as any).pesticidesAvoided_kg === "number" && (
                          <li>~{(impact as any).pesticidesAvoided_kg} kg pesticides avoided</li>
                        )}
                        {typeof (impact as any).waterSaved_L === "number" && (
                          <li>~{(impact as any).waterSaved_L.toLocaleString()} L water saved</li>
                        )}
                        {typeof (impact as any).plasticCasesAvoided_perYear === "number" && (
                          <li>~{(impact as any).plasticCasesAvoided_perYear} plastic case(s) avoided / year</li>
                        )}
                      </ul>
                    )}
                  </div>
                )}

                {/* Specs & certifications */}
                {(specs?.material || (specs as any)?.bristles || specs?.packaging || certifications.length > 0) && (
                  <div className="rounded-xl border border-gray-200 p-4">
                    <div className="text-xs uppercase tracking-wide text-gray-500">Specs & certifications</div>
                    <ul className="mt-1 text-sm text-gray-700 space-y-1">
                      {specs?.material && <li><strong>Material:</strong> {specs.material}</li>}
                      {(specs as any)?.bristles && <li><strong>Bristles:</strong> {(specs as any).bristles}</li>}
                      {specs?.packaging && <li><strong>Packaging:</strong> {specs.packaging}</li>}
                      {certifications.map((c, i) => (
                        <li key={i}><strong>Cert:</strong> {c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Retailers */}
                {retailers.length > 0 && (
                  <div className="rounded-xl border border-gray-200 p-4">
                    <div className="text-xs uppercase tracking-wide text-gray-500">Retailers</div>
                    <ul className="mt-1 text-sm text-gray-700 space-y-1">
                      {retailers.map((r, i) => {
                        const pretty = String(r)
                        const href = retailerLinks?.[pretty] ?? undefined
                        return (
                          <li key={i}>
                            {href ? (
                              <a className="underline hover:no-underline" href={href} target="_blank" rel="noreferrer">
                                {pretty}
                              </a>
                            ) : (
                              <span>{pretty}</span>
                            )}
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </div>

          {/* footer nav */}
          <div className="mt-8">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 underline underline-offset-2">
              ← Back to recommendations
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
