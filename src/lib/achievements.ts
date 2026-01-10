// src/lib/achievements.ts
export type AchievementId =
  | "first_search"
  | "search_5"
  | "search_25"
  | "view_1"
  | "view_10"
  | "view_50"

export type Achievement = {
  id: AchievementId
  title: string
  description: string
  metric: "searches" | "views"
  target: number
  emoji?: string
}

export type AchievementProgress = {
  searches: number
  views: number
  unlocked: Record<AchievementId, string> // ISO date
}

const STORAGE_KEY = "altnature:achievements:v1"

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_search",
    title: "First Swap Hunt",
    description: "Run your first search.",
    metric: "searches",
    target: 1,
    emoji: "🔎",
  },
  {
    id: "search_5",
    title: "Curious Explorer",
    description: "Run 5 searches.",
    metric: "searches",
    target: 5,
    emoji: "🧭",
  },
  {
    id: "search_25",
    title: "Swap Scout",
    description: "Run 25 searches.",
    metric: "searches",
    target: 25,
    emoji: "🌿",
  },
  {
    id: "view_1",
    title: "First Recommendation",
    description: "Open your first recommendation page.",
    metric: "views",
    target: 1,
    emoji: "📌",
  },
  {
    id: "view_10",
    title: "Intentional Shopper",
    description: "View 10 recommendation pages.",
    metric: "views",
    target: 10,
    emoji: "🛍️",
  },
  {
    id: "view_50",
    title: "Planet Pro",
    description: "View 50 recommendation pages.",
    metric: "views",
    target: 50,
    emoji: "🌎",
  },
]

export function getDefaultProgress(): AchievementProgress {
  return { searches: 0, views: 0, unlocked: {} as Record<AchievementId, string> }
}

export function loadAchievements(): AchievementProgress {
  if (typeof window === "undefined") return getDefaultProgress()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultProgress()
    const parsed = JSON.parse(raw)
    return {
      searches: Number(parsed?.searches ?? 0),
      views: Number(parsed?.views ?? 0),
      unlocked: (parsed?.unlocked ?? {}) as Record<AchievementId, string>,
    }
  } catch {
    return getDefaultProgress()
  }
}

export function saveAchievements(p: AchievementProgress) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
}

function unlockIfEligible(p: AchievementProgress) {
  const now = new Date().toISOString()
  for (const a of ACHIEVEMENTS) {
    const metricValue = a.metric === "searches" ? p.searches : p.views
    const already = Boolean(p.unlocked[a.id])
    if (!already && metricValue >= a.target) {
      p.unlocked[a.id] = now
    }
  }
}

export type AchievementEvent = "search" | "view_recommendation"

export function recordAchievementEvent(evt: AchievementEvent): AchievementProgress {
  const p = loadAchievements()
  if (evt === "search") p.searches += 1
  if (evt === "view_recommendation") p.views += 1
  unlockIfEligible(p)
  saveAchievements(p)
  return p
}

export function getAchievementSummary(p: AchievementProgress) {
  const unlockedCount = Object.keys(p.unlocked ?? {}).length
  const total = ACHIEVEMENTS.length
  return { unlockedCount, total }
}
