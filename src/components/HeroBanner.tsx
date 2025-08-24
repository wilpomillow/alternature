// src/components/HeroBanner.tsx
"use client"

import Image from "next/image"

export default function HeroBanner() {
  return (
    <section className="relative w-full">
      <div className="relative h-36 md:h-48 lg:h-56 xl:h-60">
        <Image
          src="/pexels-834934396-20899958.jpg"
          alt="Green lifestyle products backdrop"
          fill
          priority
          className="object-cover"
          // subtle darkening for text contrast
          style={{ filter: "contrast(0.50) brightness(1.2)" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h1 className="font-mohave text-center text-white drop-shadow-md md:drop-shadow-lg">
            <span className="block text-[28px] leading-snug md:text-[36px] lg:text-[42px] font-bold">
              Swap to {" "}
              {/* <span className="text-green-800"> */}
                sustainable choices
                {/* </span> */}
            </span>
            <span className="block mt-2 text-[18px] md:text-[22px] lg:text-[26px] font-medium">
              making it simple and inspiring to reduce your footprint
              without changing your lifestyle
            </span>
          </h1>
        </div>
      </div>
    </section>
  )
}
