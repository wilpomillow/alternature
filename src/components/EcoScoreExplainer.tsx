// src/components/EcoScoreExplainer.tsx
"use client"

import { Gauge, Leaf, Package, ShieldHalf, Recycle } from "lucide-react"

type Props = { compact?: boolean }

export default function EcoScoreExplainer({ compact = false }: Props) {
  const outer = compact
    ? "mt-4 px-4 md:px-6 py-6 bg-gray-50 rounded-2xl shadow-sm font-mohave"
    : "mt-12 px-6 md:px-10 py-10 bg-gray-50 rounded-2xl shadow-sm font-mohave"

  // 1 column → 2 columns (sm/md) → 4 columns (lg+)
  const grid =
    "mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-center"

  return (
    <section className={outer}>
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-gray-600 flex items-center justify-center gap-2">
          <Gauge className="w-6 h-6 text-green-600" aria-hidden />
          What is AlterNature&apos;s eco-score?
        </h2>

        <p className={compact ? "mt-2 text-gray-700" : "mt-4 text-gray-700 leading-relaxed"}>
          Our eco-score rates products from{" "}
          <span className="font-semibold text-green-600">0</span> to{" "}
          <span className="font-semibold text-green-600">100</span>, blending key factors:
        </p>

        <ul className={grid}>
          <li className="flex flex-col items-center">
            <Leaf className="w-6 h-6 mb-2 text-green-600" aria-hidden />
            <span className="font-medium text-gray-900">Materials</span>
            <p className="text-gray-700 text-sm">Renewable, recycled, or low-impact.</p>
          </li>
          <li className="flex flex-col items-center">
            <Package className="w-6 h-6 mb-2 text-green-600" aria-hidden />
            <span className="font-medium text-gray-900">Packaging</span>
            <p className="text-gray-700 text-sm">Minimal, recyclable, compostable.</p>
          </li>
          <li className="flex flex-col items-center">
            <ShieldHalf className="w-6 h-6 mb-2 text-green-600" aria-hidden />
            <span className="font-medium text-gray-900">Durability</span>
            <p className="text-gray-700 text-sm">How long it lasts and resists wear.</p>
          </li>
          <li className="flex flex-col items-center">
            <Recycle className="w-6 h-6 mb-2 text-green-600" aria-hidden />
            <span className="font-medium text-gray-900">End-of-life</span>
            <p className="text-gray-700 text-sm">Recyclable, repairable, compostable paths.</p>
          </li>
        </ul>

        <p className={compact ? "mt-3 text-gray-700" : "mt-6 text-gray-700"}>
          It’s a transparent guide to help you make greener swaps, fast.
        </p>
      </div>
    </section>
  )
}
