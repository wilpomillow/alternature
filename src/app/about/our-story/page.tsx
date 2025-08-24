// src/app/about/our-story/page.tsx
import Image from 'next/image'
import SearchBarStandalone from '@/components/SearchBarStandalone'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { Star, Leaf, TrendingUp, Feather, Gift, Compass } from 'lucide-react' // 👈 added Compass

export const dynamic = 'force-static'
export const revalidate = 60 * 60 * 24

export const metadata: Metadata = {
  title: 'Our Story — AlterNature',
  description: 'Why we started AlterNature and how we help you swap to greener everyday products.',
}

export default function OurStoryPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col font-mohave">
      {/* Header / search */}
      <SearchBarStandalone />

      {/* Hero image with quote */}
      <section className="relative">
        <div className="relative w-full h-72 md:h-80">
          <Image
            src="/pexels-samandgos-709552.jpg"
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
                “The activist is not the man who says the river is dirty.<br />
                The activist is the man who cleans up the river.”
              </p>
              <footer className="mt-3 text-m opacity-95 text-white">— Ross Perot</footer>
              <p className="mt-1 text-sm md:text-sm text-white/95 drop-shadow-sm px-2">
                Ross Perot (1930–2019) was an entrepreneur and philanthropist who founded
                Electronic Data Systems (EDS) and later Perot Systems.<br/>He supported education, 
                medical research, and cultural institutions—pairing
                hands-on problem solving with sustained charitable giving.
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Our beginnings */}
      <section className="px-4 py-8 md:py-10">
        <div className="max-w-3xl mx-auto text-gray-800">
          <h2 className="text-xl font-semibold">Our Beginnings</h2>
          <p className="mt-2 leading-relaxed">
            We turn intent into action by pairing transparent impact data with joyful design and affordable, 
            verified alternatives so greener choices are obvious, convenient, and within reach.
            In 2025, AlterNature was established by Wilpo Millow as a way to empower environmentally conscious
            consumers to live more sustainably. <br/><br/>
            Using simple referral technology for convient lifestyle hacks and solutions, AlterNature is set up to 
            find you ideas on helpful habits and products that are not going to cost the planet. Keeping things 
            as simple and grounded as possible. 
          </p>
        </div>
      </section>

      {/* Founder */}
      <section className="px-4 py-8 md:py-10">
        <div className="max-w-3xl mx-auto text-gray-800">
          <h2 className="text-xl font-semibold">Our Founder: Wilpo Millow</h2>
          <blockquote className="max-w-3xl text-center text-gray-700">
            <p className="text-xl md:text-2xl italic drop-shadow-md leading-snug">
              <br/>"Unless someone like you cares a whole awful lot, <br/>nothing is going to get better. It's not.” 
            </p>
            <footer className="mt-3 text-sm opacity-90 text-gray-600">— Wilpo Millow (actually it's from the Lorax)</footer>
          </blockquote>
          <p className="mt-2 leading-relaxed">
            Wilpo is a dumpling. <br/><br/>
            Wilpo has a background in technology and startups. However, the idea to use technology for better living 
            was always his goal. Between robotics and lifestyle, influencing the environment via technology
            is his goal so that our community can live happier, healthier and more sustainable lifestyles. 
          </p>
        </div>
      </section>

      {/* Core Principles */}
      <section className="px-4 py-10 md:py-14">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl font-semibold text-center text-gray-900">Our Core Principles</h2>
          <p className="mt-2 text-center text-gray-600">What guides every choice we make.</p>

          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
            {/* Great */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <Star className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Great</h3>
                <p className="text-sm text-gray-600">Quality products and lifestyle habits you’ll actually enjoy every day.</p>
              </div>
            </li>

            {/* Green */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <Leaf className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Green</h3>
                <p className="text-sm text-gray-600">Lower impact materials and sustainable product use are a standard.</p>
              </div>
            </li>

            {/* Growth */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <TrendingUp className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Growth</h3>
                <p className="text-sm text-gray-600">Better data, better suppliers, better choices over time.</p>
              </div>
            </li>

            {/* Gentle */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <Feather className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Gentle</h3>
                <p className="text-sm text-gray-600">Kinder to people and animals, with transparency across the supply chain.</p>
              </div>
            </li>

            {/* Generous */}
            <li className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="rounded-full bg-emerald-50 p-3 ring-1 ring-emerald-100">
                  <Gift className="h-6 w-6 text-emerald-600" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-gray-900">Generous</h3>
                <p className="text-sm text-gray-600">Support local makers and give back to community and planet.</p>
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

      {/* Footer */}
      <div className="-mt-4 md:-mt-6 lg:-mt-8">
        <Footer />
      </div>
    </main>
  )
}
