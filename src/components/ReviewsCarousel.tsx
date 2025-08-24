// src/components/ReviewsCarousel.tsx
"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

type Review = {
  quote: string
  name: string
  affiliation: string
}

const REVIEWS: Review[] = [
  {
    quote: "AlterNature made it easy to find greener swaps for everyday items.",
    name: "Iris Kand",
    affiliation: "Sustainability Lead, HomeWorks",
  },
  {
    quote: "I finally feel confident I am picking the right options without endless research.",
    name: "Jordan M.",
    affiliation: "Community Volunteer",
  },
  {
    quote: "We added AlterNature to our staff toolkit — fast wins for footprint reduction.",
    name: "Priya Kapoor",
    affiliation: "Ops Manager, CivicLab",
  },
  {
    quote: "Thoughtful ratings, clear guidance. It is my go-to before I buy.",
    name: "Leon Chen",
    affiliation: "Neighbourhood Climate Group",
  },
  {
    quote: "The eco-scores and tips helped our club run a low-waste event.",
    name: "Sofia Almeida",
    affiliation: "President, Uni Eco Society",
  },
]

export default function ReviewsCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null)

  const scrollByCard = (dir: "left" | "right") => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>("[data-card]")
    const cardWidth = card ? card.offsetWidth : 320
    const gap = 16
    el.scrollBy({ left: (dir === "left" ? -1 : 1) * (cardWidth + gap), behavior: "smooth" })
  }

  return (
    <section className="w-full py-10 md:py-12 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 font-mohave">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-600">
            What people say about AlterNature
          </h2>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => scrollByCard("left")}
              className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-gray-300 bg-white hover:bg-gray-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => scrollByCard("right")}
              className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-gray-300 bg-white hover:bg-gray-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable track */}
        <div
          ref={trackRef}
          className="reviews-scrollbar relative flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {REVIEWS.map((r, i) => (
            <figure
              key={i}
              data-card
              className="snap-start shrink-0 w-[280px] md:w-[360px] rounded-2xl border border-gray-200 bg-white/90 p-5 shadow-sm hover:shadow-md transition"
            >
              <Quote className="w-6 h-6 text-green-600 mb-2" aria-hidden />
              <blockquote className="text-gray-800 text-base md:text-lg leading-snug">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-4">
                <div className="text-sm md:text-base font-semibold text-gray-900">
                  {r.name}
                </div>
                <div className="text-xs md:text-sm text-gray-600">
                  {r.affiliation}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Mobile arrows */}
        <div className="mt-4 flex sm:hidden justify-center gap-3">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollByCard("left")}
            className="inline-flex items-center justify-center h-10 px-4 rounded-full border border-gray-300 bg-white hover:bg-gray-100"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Prev
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollByCard("right")}
            className="inline-flex items-center justify-center h-10 px-4 rounded-full border border-gray-300 bg-white hover:bg-gray-100"
          >
            Next
            <ChevronRight className="w-5 h-5 ml-1" />
          </button>
        </div>
      </div>

      {/* Scoped scrollbar styles */}
      <style jsx>{`
        .reviews-scrollbar::-webkit-scrollbar {
          height: 8px;
        }
        .reviews-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .reviews-scrollbar::-webkit-scrollbar-thumb {
          background-color: #e5e7eb; /* gray-200 */
        //   border-radius: 9999px;
        }
        .reviews-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #d1d5db; /* gray-300 on hover */
        }
        .reviews-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #e5e7eb transparent;
        //   border-radius: 9999px;
        }
      `}</style>
    </section>
  )
}
