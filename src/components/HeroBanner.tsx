// src/components/HeroBanner.tsx
"use client"

import { useState } from "react"
import Image from "next/image"

export default function HeroBanner() {
  const [showPanel, setShowPanel] = useState(false)

  return (
    <section className="relative w-full">
      <div className="relative h-48 md:h-64 lg:h-80 xl:h-96 overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/6690866/pexels-photo-6690866.jpeg?_gl=1*qyjhps*_ga*MTM1NTY4MTA5MS4xNzY4MDM2NjQ3*_ga_8JE65Q40S6*czE3NjgwMzY2NDckbzEkZzEkdDE3NjgwMzc2MDYkajU5JGwwJGgw"
          alt="Green lifestyle products backdrop"
          fill
          priority
          className="object-cover"
          style={{ filter: "brightness(1.2)" }} 
        />
        <div
  className="absolute inset-0"
  style={{
    background: `
      linear-gradient(
        90deg,
        rgba(0,0,0,0.50) 0%,
        rgba(0,0,0,0.40) 30%,
        rgba(0,0,0,0.15) 60%,
        rgba(0,0,0,0.05) 100%
      ) 
    `,
  }}
/>

        <div className="font-mohave absolute bottom-4 left-4 md:bottom-6 md:left-6 max-w-lg text-left">
          <p className="text-xs md:text-sm font-semibold tracking-wider text-gray-200 uppercase mb-2">
            EVERY STEP COUNTS
          </p>

          <h1 className="font-mohave text-white drop-shadow-md md:drop-shadow-lg space-y-2 relative">
            <span
              className="inline-block text-[20px] leading-snug md:text-[26px] lg:text-[32px] font-bold border border-white hover:border-green-500 transition-colors duration-300 rounded-md px-3 py-1 bg-black/20 backdrop-blur-sm"
              onMouseEnter={() => setShowPanel(true)}
              onMouseLeave={() => setShowPanel(false)}
              onFocus={() => setShowPanel(true)}
              onBlur={() => setShowPanel(false)}
            >
              Swap to Sustainable Choices
            </span>
            <span className="block text-[12px] md:text-[14px] lg:text-[16px] font-medium text-gray-50">
              Making it simple to reduce your footprint without changing your lifestyle
            </span>
          </h1>
        </div>

        <div
          className={[
            "absolute top-1/2 right-0 -translate-y-1/2",
            "transition-transform duration-500 ease-out",
            showPanel ? "translate-x-0" : "translate-x-full",
            "bg-white/80 rounded-lg shadow-lg w-96 max-w-[90vw] p-5",
            "font-mohave space-y-3",
          ].join(" ")}
          aria-hidden={!showPanel}
        >
          <p className="font-semibold text-base md:text-lg text-green-600">
            Browse our catalogue of green alternatives
          </p>
          <p className="text-xs md:text-sm leading-relaxed text-gray-800 space-y-2">
            <span className="block">
              <span className="font-semibold block">Looking for something specific?</span>
              <span className="block">Use our search bar</span>
            </span>
            <span className="block">
              <span className="font-semibold block">Casual browsing?</span>
              <span className="block">View our ever-updating catalogue straight from the front page</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
