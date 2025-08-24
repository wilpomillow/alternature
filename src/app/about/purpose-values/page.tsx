// src/app/about/purpose-values/page.tsx
import Image from 'next/image'
import SearchBarStandalone from '@/components/SearchBarStandalone'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { Star, Leaf, TrendingUp, Feather, Gift, Compass} from 'lucide-react'

export const dynamic = 'force-static'
export const revalidate = 60 * 60 * 24

export const metadata: Metadata = {
  title: 'Our Purpose and Values — AlterNature',
  description: "AlterNature's purpose and how we operate to build a sustainable future.",
}

export default function PurposeValuesPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col font-mohave">
      <SearchBarStandalone />

    <section className="relative">
    <div className="relative w-full h-72 md:h-80">
        <Image
        src="/pexels-asphotograpy-1002703.jpg" // relative to /public
        alt=""
        fill
        priority
        className="object-cover"
        style={{ filter: 'contrast(0.4) brightness(0.7)' }}
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 flex items-center justify-center p-4">
        <blockquote className="max-w-3xl text-center">
            <p className="text-[22px] md:text-[28px] italic leading-snug text-white drop-shadow-md md:drop-shadow-lg">
            “The greatest threat to our planet is<br />
            the belief that someone else will save it.”
            </p>
            <footer className="mt-3 text-m opacity-95 text-white">— Robert Swan</footer>

            {/* Small, on-image blurb under the name */}
        <p className="mt-1 text-sm md:text-sm text-white/95 drop-shadow-sm px-2">
            Robert Swan, OBE, is a polar explorer and environmental philanthropist who founded the 2041 Foundation to protect Antarctica and promote renewable energy. He inspires global action by empowering leaders and communities to make sustainable choices for a healthier planet.

            </p>
        </blockquote>
        </div>
    </div>
    </section>

   <section className="px-4 py-8 md:py-10">
  <div className="max-w-3xl mx-auto text-gray-800">
    <h2 className="text-xl font-semibold">Our Purpose</h2>
    <blockquote className="max-w-3xl text-center text-gray-700">
      <p className="text-xl md:text-2xl italic drop-shadow-md leading-snug">
        <br />
        "Turn good intentions into{" "}
        <span className="text-green-600">everyday action</span>.”
      </p>
      <footer className="mt-3 text-sm opacity-90 text-gray-600">— AlterNature Purpose Statement</footer>
    </blockquote>
    <p className="mt-2 leading-relaxed">
      <br />
      <span className="font-bold">Turning good intentions into 
      everyday action</span> means closing the
      gap between what people want to do for the planet and what they actually
      can do in their daily lives. Most of us care about the environment, but
      complexity, cost, and confusion often get in the way of real change.
      AlterNature removes these barriers by making sustainable options obvious,
      convenient, and appealing—whether that’s finding an eco-friendly
      alternative to a household staple, switching to a greener brand, or
      adopting a small habit that cuts waste. It’s about translating climate
      concern into tangible steps that fit seamlessly into the way you already
      live.
      <br />
      <br />
      This philosophy is rooted in the belief that lasting impact comes from
      millions of small, repeated actions—not a handful of grand gestures.
      That’s why AlterNature blends transparent impact data with joyful, intuitive
      design to make choosing better feel as natural as breathing. Every
      recommendation we make is verified, affordable, and grounded in reality,
      so you’re not just making a greener choice—you’re making it confidently,
      and likely sharing it with others. In this way, individual intention
      ripples outward, multiplying into collective action that shapes a more
      sustainable future.
    </p>
  </div>
</section>



      {/* Core Principles — 5 columns with icon, name, description */}
      <section className="px-4 py-10 md:py-14">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl font-semibold text-center text-gray-900">Our Core Principles</h2>
          <p className="mt-2 text-center text-gray-600">What guides every choice we make.</p>

<ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {/* Great */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <Star className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Great</h3>
                <p className="text-sm text-gray-600">
                  Quality products and lifestyle habits you’ll actually enjoy every day.
                </p>
              </div>
            </li>

            {/* Green */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <Leaf className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Green</h3>
                <p className="text-sm text-gray-600">
                  Lower impact materials and sustainable product use are a standard.
                </p>
              </div>
            </li>

            {/* Growth */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <TrendingUp className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Growth</h3>
                <p className="text-sm text-gray-600">
                  Better data, better suppliers, better choices over time.
                </p>
              </div>
            </li>

            {/* Gentle */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <Feather className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Gentle</h3>
                <p className="text-sm text-gray-600">
                  Kinder to people and animals, with transparency across the supply chain.
                </p>
              </div>
            </li>

            {/* Generous */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <Gift className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Generous</h3>
                <p className="text-sm text-gray-600">
                  Support local makers and give back to community and planet.
                </p>
              </div>
            </li>

                        {/* Guiding */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <Compass className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Guiding</h3>
                <p className="text-sm text-gray-600">
                  Navigate towards sustainable choices with clarity and direction.
                </p>
              </div>
            </li>

          </ul>
        </div>
      </section>

      {/* Footer (no CTA changes) */}
      <div className="-mt-4 md:-mt-6 lg:-mt-8">
        <Footer />
      </div>
    </main>
  )
}
