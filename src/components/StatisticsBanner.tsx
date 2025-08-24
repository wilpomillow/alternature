// src/components/StatisticsBanner.tsx
import Image from "next/image"
import { Recycle, BarChart3, Factory } from "lucide-react"

type Stat = {
  icon: React.ReactNode
  value: string
  label: string
  blurb?: string
}

const STATS: Stat[] = [
  {
    icon: <Factory className="w-6 h-6" aria-hidden />,
    value: "350M+",
    label: "tonnes of plastic waste / year",
    blurb: "Global estimate across all sectors.",
  },
  {
    icon: <Recycle className="w-6 h-6" aria-hidden />,
    value: "≈ 9%",
    label: "of plastic is recycled",
    blurb: "Most is landfilled, incinerated, or leaks to nature.",
  },
  {
    icon: <BarChart3 className="w-6 h-6" aria-hidden />,
    value: "2× in 20 yrs",
    label: "production has doubled",
    blurb: "Acceleration continues without intervention.",
  },
]

export default function StatisticsBanner() {
  return (
    <section className="relative w-full font-mohave">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/pexels-834934396-20899958.jpg"
          alt="Plastic pollution background"
          fill
          priority
          className="object-cover"
          style={{ filter: "contrast(0.9) brightness(1.2)" }}
        />
        {/* Green overlay */}
        <div className="absolute inset-0 bg-green-600/20" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 py-10 md:py-12">
        <header className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 drop-shadow-sm">
            The scale of the plastic problem
          </h2>
          <p className="mt-2 text-gray-800">
            Why “small swaps, every day” matter.
          </p>
        </header>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STATS.map((s, i) => (
            <li
              key={i}
              className="flex flex-col items-center text-center rounded-2xl bg-white/60 border border-white/30 p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="rounded-xl bg-emerald-50 p-2 ring-1 ring-emerald-100 text-emerald-600">
                {s.icon}
              </div>

              <div className="mt-3">
                <div className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                  {s.value}
                </div>
                <div className="mt-1 text-sm md:text-base text-gray-700">
                  {s.label}
                </div>
                {s.blurb && (
                  <p className="mt-2 text-sm text-gray-500">{s.blurb}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        {/* Citation */}
        <p className="mt-8 text-xs text-gray-700 text-center max-w-3xl mx-auto">
          Source: Hannah Ritchie, Veronika Samborska, and Max Roser (2023) —{" "}
          <em>“Plastic Pollution”</em>, published at{" "}
          <a
            href="https://ourworldindata.org/plastic-pollution"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-900"
          >
            OurWorldinData.org
          </a>{" "}
          [Online Resource]
        </p>
      </div>
    </section>
  )
}
