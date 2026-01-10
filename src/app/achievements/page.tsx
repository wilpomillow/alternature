// src/app/achievements/page.tsx
"use client"

import Link from "next/link"
import { ACHIEVEMENTS } from "@/lib/achievements"
import { useAchievements } from "@/hooks/useAchievements"

export default function AchievementsPage() {
  const { progress, summary } = useAchievements()

  return (
    <main className="min-h-screen bg-white font-mohave px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Achievements
          </h1>
          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-gray-900 underline underline-offset-2"
          >
            ← Back home
          </Link>
        </div>

        <p className="mt-2 text-sm text-gray-600">
          Unlocked {summary.unlockedCount} of {summary.total}
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((a) => {
            const unlockedAt = progress.unlocked[a.id]
            const metricValue = a.metric === "searches" ? progress.searches : progress.views
            const pct = Math.min(100, Math.round((metricValue / a.target) * 100))

            return (
              <div
                key={a.id}
                className={`rounded-2xl border p-5 ${
                  unlockedAt ? "border-green-200 bg-green-50/40" : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{a.emoji ?? "🏆"}</span>
                      <h2 className="text-base font-semibold text-gray-900">{a.title}</h2>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{a.description}</p>
                  </div>

                  {unlockedAt ? (
                    <span className="text-xs font-semibold text-green-700 border border-green-200 bg-white rounded-full px-2 py-1">
                      Unlocked
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-gray-600 border border-gray-200 rounded-full px-2 py-1">
                      {metricValue}/{a.target}
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full bg-green-600"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    {unlockedAt ? `Unlocked on ${new Date(unlockedAt).toLocaleDateString()}` : `${pct}% complete`}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
