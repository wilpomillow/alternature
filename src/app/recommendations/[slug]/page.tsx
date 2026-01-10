import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { recommendations } from ".velite"
import { getRecommendationBySlug } from "@/lib/recommendations"
import SearchBarStandalone from "@/components/SearchBarStandalone"
import Footer from "@/components/Footer"
import type { SKU } from "@/types"
import FavouriteHeart from "@/components/FavouriteHeart"

export const dynamic = "force-static"
export const revalidate = 86400

type Params = { slug: string }

type alternatureSupplier = {
  name: string
  url: string
  imageUrl?: string
}

const asSupplierArray = (v: unknown): alternatureSupplier[] =>
  Array.isArray(v) ? v : []

const asArray = <T,>(v: unknown): T[] => (Array.isArray(v) ? v : v ? [v] : [])

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null

const getSlug = (v: unknown): string | undefined => {
  if (!isRecord(v)) return undefined
  const direct = v.slug
  if (typeof direct === "string") return direct
  const meta = v._meta
  if (isRecord(meta) && typeof meta.slug === "string") return meta.slug
  return undefined
}

const isLocal = (src?: string): src is string =>
  !!src && src.startsWith("/")

const normalizeSuppliers = (suppliers: alternatureSupplier[]) =>
  suppliers
    .map((s) => ({
      name: String(s?.name ?? "").trim(),
      url: String(s?.url ?? "").trim(),
      imageUrl: s?.imageUrl ? String(s.imageUrl).trim() : undefined,
    }))
    .filter((s) => s.name.length > 0 && s.url.length > 0)

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { slug } = await params
  const raw: unknown | undefined = (recommendations ?? []).find((r: unknown) => getSlug(r) === slug)
  return {
    title:
      raw?.seoTitle ??
      (raw?.name ? `${raw.name} — alternature` : "Recommendation — alternature"),
    description:
      raw?.seoDescription ??
      raw?.shortDescription ??
      raw?.description ??
      undefined,
  }
}

export default async function RecommendationPage(
  { params }: { params: Promise<Params> }
) {
  const { slug } = await params

  const reco: SKU | undefined = getRecommendationBySlug(slug)
  if (!reco) return notFound()

  const raw: unknown | undefined = (recommendations ?? []).find((r: unknown) => getSlug(r) === slug)

  const MDXBody = raw?.body
  const AlterNatureMDX = raw?.alterNatureRecommendation?.body

  const alternatureSuppliers = normalizeSuppliers(
    asSupplierArray(raw?.alterNatureRecommendation?.suppliers)
  )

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
    specs,
    certifications = [],
    priceNotes,
    sustainability,
    retailers = [],
    id,
  } = reco

  const beforeYouSwitch = asArray<string>(reco.beforeYouSwitch ?? raw?.beforeYouSwitch)
  const pros = asArray<string>(reco.pros ?? raw?.pros)
  const cons = asArray<string>(reco.cons ?? raw?.cons)
  const endOfLife = asArray<string>(reco.endOfLife ?? raw?.endOfLife)

  const title = name ?? "Recommendation"
  const stableSlug = reco?.slug ?? slug

  const whyBullets =
    typeof why === "string"
      ? why.split(/\r?\n|•/g).map((s) => s.trim()).filter(Boolean)
      : []

  return (
    <main className="min-h-screen bg-white flex flex-col font-mohave">
      <SearchBarStandalone />

      <section className="px-4 py-8 md:py-10">
        <div className="mx-auto w-full max-w-5xl">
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
                    Difficulty:
                    <span className="font-semibold ml-1 capitalize">
                      {difficultyLevel}
                    </span>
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
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full px-2.5 py-1 border border-gray-200 hover:bg-gray-50"
                  >
                    More info ↗
                  </a>
                )}
              </div>

              {tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {tags.map((t, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center rounded-full px-3 py-1 text-sm bg-gray-100"
                    >
                      {String(t).replace(/-/g, " ")}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {imageUrl && (
              <div className="shrink-0 w-full md:w-64">
                <div className="relative w-full h-[160px] rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                  {isLocal(imageUrl) ? (
                    <Image src={imageUrl} alt={title} fill className="object-cover" />
                  ) : (
                    <img
                      src={imageUrl}
                      alt={title}
                      className="w-full h-full object-cover"
                    />
                  )}

                  <div className="absolute top-2 left-2 z-20">
                    <FavouriteHeart
                      id={id}
                      slug={stableSlug}
                      className="bg-black/40 hover:bg-black/50"
                    />
                  </div>
                </div>
              </div>
            )}
          </header>

          <div className="mt-6 rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-5 md:p-7 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-6">
                {whyBullets.length > 0 && (
                  <section>
                    <h2 className="text-lg font-semibold text-gray-900">Why we like it</h2>
                    <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-gray-700">
                      {whyBullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {howToUse && (
                  <section>
                    <h2 className="text-lg font-semibold text-gray-900">How to use</h2>
                    <p className="mt-2 text-gray-700 whitespace-pre-line">{howToUse}</p>
                  </section>
                )}

                {beforeYouSwitch.length > 0 && (
                  <section>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Before you switch
                    </h2>
                    <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-gray-700">
                      {beforeYouSwitch.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {(pros.length > 0 || cons.length > 0) && (
                  <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pros.length > 0 && (
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">Pros</h2>
                        <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-gray-700">
                          {pros.map((p, i) => (
                            <li key={i}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {cons.length > 0 && (
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">Cons</h2>
                        <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-gray-700">
                          {cons.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </section>
                )}

                {MDXBody && (
                  <article className="prose prose-neutral max-w-none mt-6">
                    <MDXBody />
                  </article>
                )}

                {(AlterNatureMDX || alternatureSuppliers.length > 0) && (
                  <section className="mt-10">
                    <h2 className="text-lg font-semibold text-gray-900">
                      alternature Recommendations
                    </h2>

                    {AlterNatureMDX && (
                      <article className="prose prose-neutral max-w-none mt-3">
                        <AlterNatureMDX />
                      </article>
                    )}

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {alternatureSuppliers.map((s) => (
                        <a
                          key={`${stableSlug}-${s.name}-${s.url}`}
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group rounded-xl border bg-white p-4 transition hover:shadow-md"
                        >
                          <div className="relative mb-3 aspect-square w-full">
                            <div className="absolute inset-3 rounded-lg overflow-hidden">
                              {isLocal(s.imageUrl ?? "") ? (
                                <Image
                                  src={s.imageUrl ?? "/static/icon.png"}
                                  alt={`${s.name} product`}
                                  fill
                                  className="object-contain transition-transform group-hover:scale-[1.05]"
                                />
                              ) : (
                                <img
                                  src={s.imageUrl ?? "/static/icon.png"}
                                  alt={`${s.name} product`}
                                  className="w-full h-full object-contain transition-transform group-hover:scale-[1.05]"
                                />
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <span className="font-medium text-gray-900">{s.name}</span>
                            <span className="text-sm text-gray-600 group-hover:text-green-700">
                              Visit ↗
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <aside className="space-y-4">
                {sustainability && (
                  <div className="rounded-xl border border-gray-200 p-4">
                    <div className="text-xs uppercase tracking-wide text-gray-500">
                      Sustainability
                    </div>
                    <p className="mt-1 text-sm text-gray-700 whitespace-pre-line">
                      {sustainability}
                    </p>
                  </div>
                )}

                {endOfLife.length > 0 && (
                  <div className="rounded-xl border border-gray-200 p-4">
                    <div className="text-xs uppercase tracking-wide text-gray-500">
                      End of life
                    </div>
                    <ul className="mt-2 list-disc list-outside pl-5 space-y-1 text-sm text-gray-700">
                      {endOfLife.map((e, i) => (
                        <li key={i}>{e}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {(specs?.material ||
                  specs?.packaging ||
                  certifications.length > 0) && (
                  <div className="rounded-xl border border-gray-200 p-4">
                    <div className="text-xs uppercase tracking-wide text-gray-500">
                      Specs & certifications
                    </div>
                    <ul className="mt-1 text-sm text-gray-700 space-y-1">
                      {specs?.material && (
                        <li>
                          <strong>Material:</strong> {specs.material}
                        </li>
                      )}
                      {specs?.packaging && (
                        <li>
                          <strong>Packaging:</strong> {specs.packaging}
                        </li>
                      )}
                      {certifications.map((c, i) => (
                        <li key={i}>
                          <strong>Cert:</strong> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {priceNotes && (
                  <div className="rounded-xl border border-gray-200 p-4">
                    <div className="text-xs uppercase tracking-wide text-gray-500">
                      Price notes
                    </div>
                    <p className="mt-1 text-sm text-gray-700">{priceNotes}</p>
                  </div>
                )}

                {retailers.length > 0 && (
                  <div>
                    <div className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                      Retailers
                    </div>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {retailers.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/"
              className="text-sm text-gray-600 hover:text-gray-900 underline underline-offset-2"
            >
              ← Back to recommendations
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}