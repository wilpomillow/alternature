// src/app/brand-suggestion/page.tsx
import Image from "next/image"
import SearchBarStandalone from "@/components/SearchBarStandalone"
import Footer from "@/components/Footer"
import type { Metadata } from "next"

export const dynamic = "force-static"
export const revalidate = 60 * 60 * 24

export const metadata: Metadata = {
  title: "Suggest a Brand — AlterNature",
  description:
    "Know a great eco-conscious brand we should feature? Suggest it to AlterNature and help others make greener swaps.",
}

type PageProps = { searchParams?: { submitted?: string } }

export default function Page({ searchParams }: PageProps) {
  const submitted = searchParams?.submitted === "1"

  return (
    <main className="min-h-screen bg-white flex flex-col font-mohave">
      {/* Header / search */}
      <SearchBarStandalone />

      {/* Hero image with overlay */}
      <section className="relative">
        <div className="relative w-full h-72 md:h-80">
          <Image
          src="/pexels-scottwebb-213727.jpg"
            alt=""
            fill
            priority
            className="object-cover"
            style={{ filter: "contrast(0.45) brightness(0.40)" }}
          />
        </div>

          <div className="absolute inset-0 flex items-center justify-center p-4">
            <blockquote className="max-w-3xl text-center">
              <p className="text-[22px] md:text-[28px] italic leading-snug text-white drop-shadow-md md:drop-shadow-lg">
                “Some of my best book recommendations<br />
                have come from booksellers.”
              </p>
              <footer className="mt-3 text-m opacity-95 text-white">— Sabaa Tahir</footer>

              <p className="mt-1 text-sm md:text-sm text-white/95 drop-shadow-sm px-2">
                Sabaa Tahir (1983) is an author best known for her An Ember in the Ashes fantasy series, praised for its rich worldbuilding and complex characters. Her work blends themes of resistance, identity, and hope, earning her acclaim as a leading voice in young adult literature.
              </p>
            </blockquote>
          </div>
          
      </section>

      {/* Success banner */}
      {submitted && (
        <div className="mx-auto w-full max-w-3xl px-4">
          <div className="mt-6 rounded-xl bg-green-50 border border-green-200 p-4">
            <p className="text-green-800 text-sm">
              Thanks! We’ve received your suggestion and will review it shortly.
            </p>
          </div>
        </div>
      )}

      {/* Form */}
      <section className="px-4 py-10">
        <div className="mx-auto w-full max-w-3xl">
          <div className="rounded-2xl border border-gray-200 shadow-sm p-5 md:p-7">
            <h2 className="text-xl font-semibold text-gray-900">Tell us about the brand</h2>
            <p className="text-gray-600 mt-1">The more detail you can share, the easier it is for us to evaluate.</p>

            <form action="/api/brand-suggestion" method="POST" className="mt-6 grid grid-cols-1 gap-5">
              <div>
                <label htmlFor="brandName" className="block text-sm font-medium text-gray-700">
                  Brand Name<span className="text-red-500">*</span>
                </label>
                <input
                  id="brandName"
                  name="brandName"
                  required
                  type="text"
                  autoComplete="organization"
                  className="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="e.g., Evergreen Co."
                />
              </div>

              <div>
                <label htmlFor="website" className="block text-sm font-medium text-gray-700">Website</label>
                <input
                  id="website"
                  name="website"
                  type="url"
                  inputMode="url"
                  placeholder="https://example.com"
                  className="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                <select
                  id="category"
                  name="category"
                  className="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                  defaultValue=""
                >
                  <option value="" disabled>Select a category</option>
                  <option>Household & Cleaning</option>
                  <option>Personal Care</option>
                  <option>Pantry & Food</option>
                  <option>Baby & Kids</option>
                  <option>Pets</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="why" className="block text-sm font-medium text-gray-700">
                  Why is this brand greener?<span className="text-red-500">*</span>
                </label>
                <textarea
                  id="why"
                  name="why"
                  required
                  rows={5}
                  className="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="Materials, certifications, packaging, refill programs, supply chain transparency, etc."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="yourName" className="block text-sm font-medium text-gray-700">Your Name</label>
                  <input
                    id="yourName"
                    name="yourName"
                    type="text"
                    className="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <label htmlFor="yourEmail" className="block text-sm font-medium text-gray-700">Your Email</label>
                  <input
                    id="yourEmail"
                    name="yourEmail"
                    type="email"
                    autoComplete="email"
                    className="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                    placeholder="Optional"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input id="consent" name="consent" type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 focus:ring-green-600" />
                <label htmlFor="consent" className="text-sm text-gray-700">I’m happy for AlterNature to contact me about this suggestion.</label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-2xl px-5 py-2.5 text-sm font-semibold bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600"
                >
                  Submit Suggestion
                </button>
              </div>

              <p className="text-xs text-gray-500">By submitting, you confirm this information is accurate to the best of your knowledge.</p>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
