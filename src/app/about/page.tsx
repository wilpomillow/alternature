// src/app/about/page.tsx
import Image from 'next/image'
import SearchBarStandalone from '@/components/SearchBarStandalone'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { UserPlus, Lightbulb, HandCoins, Leaf } from 'lucide-react'

export const dynamic = 'force-static'
export const revalidate = 60 * 60 * 24

export const metadata: Metadata = {
  title: 'Our Purpose and Values — AlterNature',
  description: "AlterNature's purpose and how we operate to build a sustainable future.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col font-mohave">
      <SearchBarStandalone />

      {/* Hero */}
      <section className="relative">
        <div className="relative w-full h-72 md:h-80">
          <Image
            src="/pexels-umkreisel-app-957024.jpg"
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
                “We make a living by what we get,<br />
                but we make a life by what we give.”
              </p>
              <footer className="mt-3 text-m opacity-95 text-white">— Winston Churchill</footer>

              <p className="mt-1 text-sm md:text-sm text-white/95 drop-shadow-sm px-2">
                Winston Churchill (1874–1965) championed social reform, public welfare, and cultural
                preservation, working tirelessly to improve living conditions and protect the dignity of
                communities in need worldwide, inspiring hope and resilience across generations.
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* About copy */}
      <section className="px-4 py-8 md:py-10">
        <div className="max-w-3xl mx-auto text-gray-800">
          <h2 className="text-xl font-semibold">About Us</h2>
          <blockquote className="max-w-3xl text-center text-gray-700">
            <p className="text-xl md:text-2xl italic drop-shadow-md leading-snug">
              <br />
              "Turn good intentions into{' '}
              <span className="text-green-600">everyday action</span>.”
            </p>
            <footer className="mt-3 text-sm opacity-90 text-gray-600">— AlterNature Purpose Statement</footer>
          </blockquote>
          <p className="mt-2 leading-relaxed">
            <br />
            At AlterNature, we believe the future of our planet will be shaped by the choices we make
            today—and technology is the bridge that can carry us there. In a world overflowing with
            options, sustainable living too often feels complex, inconvenient, or out of reach. We’re
            here to change that. By harnessing the power of data, design, and simple digital tools, we
            make greener choices not only visible, but irresistible—transforming everyday decisions into
            small acts of environmental progress.
            <br /><br />
            Our platform pairs transparent impact insights with verified, affordable alternatives so that
            doing good for the planet becomes as seamless as adding something to your cart. Every
            product, habit, and solution we recommend has been carefully vetted to balance environmental
            benefit with real-world practicality. This is where innovation meets intention—where smart
            algorithms, clear information, and intuitive design guide you toward lighter living without
            the overwhelm. With AlterNature, sustainability isn’t a sacrifice; it’s an upgrade.
            <br /><br />
            We exist for the dreamers who want to act, for the busy people who want to make a
            difference, and for the generations who deserve a thriving planet. In the intersection of
            technology and sustainability, we see a future where the green choice is always the easiest
            choice—powered by insight, shared by community, and multiplied with every click. Together,
            we can turn conscious intent into collective action, proving that when human ingenuity meets
            care for the Earth, the possibilities are endless.
            <br /><br /><br /><br />
          </p>
        </div>
      </section>

      {/* Take Action (icons) */}
        <section className="px-4 pb-10 md:pb-12">
        <div className="max-w-4xl mx-auto">
            <h3 className="text-center text-xl font-semibold text-gray-900">Take action with AlterNature</h3>
            <p className="mt-2 text-center text-sm text-gray-600">
            Simple ways to get involved today—every step counts.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 md:gap-6">
            {/* Sign up */}
            <div className="h-full flex items-start gap-4 p-4 rounded-xl bg-neutral-50 ring-1 ring-black/5 shadow-sm">
                <div className="shrink-0 rounded-full p-3 bg-green-600/10 text-green-700 ring-1 ring-green-600/20">
                <UserPlus className="h-6 w-6" aria-hidden />
                </div>
                <div>
                <h4 className="font-semibold text-gray-900">Sign Up</h4>
                <p className="text-sm text-gray-600">
                    Create a free account to get tailored greener swaps, save favourites, and track your impact.
                </p>
                </div>
            </div>

            {/* Suggestions */}
            <div className="h-full flex items-start gap-4 p-4 rounded-xl bg-neutral-50 ring-1 ring-black/5 shadow-sm">
                <div className="shrink-0 rounded-full p-3 bg-green-600/10 text-green-700 ring-1 ring-green-600/20">
                <Lightbulb className="h-6 w-6" aria-hidden />
                </div>
                <div>
                <h4 className="font-semibold text-gray-900">Suggestions</h4>
                <p className="text-sm text-gray-600">
                    Pitch products, features, or causes you want us to host—help shape what the community sees.
                </p>
                </div>
            </div>

            {/* Support */}
            <div className="h-full flex items-start gap-4 p-4 rounded-xl bg-neutral-50 ring-1 ring-black/5 shadow-sm">
                <div className="shrink-0 rounded-full p-3 bg-green-600/10 text-green-700 ring-1 ring-green-600/20">
                <HandCoins className="h-6 w-6" aria-hidden />
                </div>
                <div>
                <h4 className="font-semibold text-gray-900">Support</h4>
                <p className="text-sm text-gray-600">
                    Partner with us, share expertise, or contribute resources to scale our mission together.
                </p>
                </div>
            </div>

            {/* Save the planet */}
            <div className="h-full flex items-start gap-4 p-4 rounded-xl bg-neutral-50 ring-1 ring-black/5 shadow-sm">
                <div className="shrink-0 rounded-full p-3 bg-green-600/10 text-green-700 ring-1 ring-green-600/20">
                <Leaf className="h-6 w-6" aria-hidden />
                </div>
                <div>
                <h4 className="font-semibold text-gray-900">Save the Planet</h4>
                <p className="text-sm text-gray-600">
                    Start with one small swap. Every choice reduces waste and emissions—and adds up fast.
                </p>
                </div>
            </div>
            </div>
        </div>
        </section>

      {/* Footer */}
      <div className="-mt-4 md:-mt-6 lg:-mt-8">
        <Footer />
      </div>
    </main>
  )
}
