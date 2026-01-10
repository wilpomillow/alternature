// src/components/Footer.tsx
import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="font-mohave text-center w-full">
      {/* CTA Section with paper overlay */}
      <div className="relative w-full bg-green-600 pt-8 pb-16 px-4 -mb-px overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[url('/pexels-834934396-20899958.jpg')] bg-repeat [background-size:420px] opacity-10"
        />
        <h2 className="relative text-xl font-semibold mb-2 text-white">
          <span className="text-white">LET&aposS GO </span>
          <span className="text-green-900 font-bold">GREEN</span>
          <span className="text-white"> TOGETHER</span>
        </h2>
        <p className="relative text-sm text-white mb-4 max-w-md mx-auto">
          Sign up to learn about eco-hacks, new products & offers.
        </p>
        <div className="relative flex justify-center items-center gap-2 max-w-md mx-auto mb-0">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 bg-white text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button className="px-4 py-2 bg-green-700 text-white text-sm whitespace-nowrap rounded-md hover:bg-green-800 transition">
            SIGN UP
          </button>
        </div>
      </div>

      {/* Columns with background image behind */}
      <section className="relative -mt-px">
        <Image
          src="/pexels-834934396-20899958.jpg"
          alt=""
          fill
          priority
          className="object-cover pointer-events-none select-none transform-gpu scale-[1.1]"
          style={{ filter: "contrast(0.2) brightness(1.6)" }}
        />

        <div className="relative max-w-7xl mx-auto px-4 pt-5 md:pt-3s pb-10">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left text-sm text-gray-600 drop-shadow">
            <div>
              <h3 className="font-semibold mb-2">
                <Link href="/categories" className="no-underline hover:text-green-600 transition-colors">
                  Popular Categories
                </Link>
              </h3>
              <ul className="space-y-1">
                <li><Link href="/category/beginner-swap" className="no-underline transition-colors">Beginner Swaps</Link></li>
                <li><Link href="/category/makeup" className="no-underline transition-colors">Makeup</Link></li>
                <li><Link href="/category/pet" className="no-underline transition-colors">Pet</Link></li>
                <li><Link href="/category/food-health" className="no-underline transition-colors">Food &amp; Health</Link></li>
                <li><Link href="/category/eco-style" className="no-underline transition-colors">Eco Style</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">
                <Link href="/help" className="no-underline hover:text-green-600 transition-colors">
                  Customer Care
                </Link>
              </h3>
              <ul className="space-y-1">
                <li><Link href="/contact" className="no-underline transition-colors">Contact Us</Link></li>
                <li><Link href="/help/faqs" className="no-underline transition-colors">FAQs</Link></li>
                <li><Link href="/account" className="no-underline transition-colors">My Account</Link></li>
                <li><Link href="/brand-suggestion" className="no-underline transition-colors">Brand Suggestion</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">
                <Link href="/about" className="no-underline hover:text-green-600 transition-colors">
                  About Us
                </Link>
              </h3>
              <ul className="space-y-1">
                <li><Link href="/about/our-story" className="no-underline transition-colors">Our Story</Link></li>
                <li><Link href="/about/purpose-values" className="no-underline transition-colors">Our Purpose &amp; Values</Link></li>
                <li><Link href="/blog/eco-hub" className="no-underline transition-colors">Our Blog</Link></li>
                <li><Link href="/about/our-team" className="no-underline transition-colors">Our Team</Link></li>
                <li><Link href="/careers" className="no-underline transition-colors">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">alternature</h3>
              <p className="font-lite mb-2">
                Here at alternature we find products and solutions that are better... better for you,
                better for animals and better for the planet.
              </p>

              {/* Social icons row */}
              <div className="mt-3 flex items-center justify-start gap-4">
                <Link
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="transition-colors"
                >
                  <Facebook className="h-5 w-5 md:h-6 md:w-6 text-gray-500/60 hover:text-green-600/90" strokeWidth={1.25} />
                </Link>

                <Link
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="transition-colors"
                >
                  <Instagram className="h-5 w-5 md:h-6 md:w-6 text-gray-500/60 hover:text-green-600/90" strokeWidth={1.25} />
                </Link>

                <Link
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="transition-colors"
                >
                  <Twitter className="h-5 w-5 md:h-6 md:w-6 text-gray-500/60 hover:text-green-600/90" strokeWidth={1.25} />
                </Link>

                <Link
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="transition-colors"
                >
                  <Youtube className="h-5 w-5 md:h-6 md:w-6 text-gray-500/60 hover:text-green-600/90" strokeWidth={1.25} />
                </Link>
              </div>
              <p className="mt-3">
                {/* Add future address here with <br/> breaks for line splits */}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final footer base with paper overlay */}
      <div className="relative w-full bg-gray-100 text-xs text-gray-700 py-4 px-3 text-center space-y-1 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[url('/pexels-834934396-20899958.jpg')] bg-repeat [background-size:420px] opacity-20"
        />
        <div className="relative">
          <p className="font-semibold text-gray-500">Copyright © alternature 2025</p>
          <p className="font-semibold text-gray-500">Privacy Policy | Terms & Conditions</p>
          <p className="font-lite text-gray-400">
            alternature acknowledges all Aboriginal and Torres Strait Islander peoples across the
            Country where we live and work. We pay our respects to their Elders and Leaders, past and
            present.<br />
            We recognise Aboriginal and Torres Strait Islander peoples unique and enduring connection
            to these lands, waters, and communities, and respectfully honour and celebrate their
            culture, knowledge, and heritage.
          </p>
        </div>
      </div>
    </footer>
  )
}
