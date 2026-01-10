// src/hooks/useAchievements.ts
"use client"

import { useEffect, useState } from "react"
import {
  loadAchievements,
  recordAchievementEvent,
  type AchievementProgress,
  type AchievementEvent,
  getAchievementSummary,
} from "@/lib/achievements"

export function useAchievements() {
  const [progress, setProgress] = useState<AchievementProgress>(() => loadAchievements())

  useEffect(() => {
    // Keep in sync across tabs
    const onStorage = (e: StorageEvent) => {
      if (!e.key) return
      if (e.key.includes("altnature:achievements")) setProgress(loadAchievements())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const record = (evt: AchievementEvent) => {
    const next = recordAchievementEvent(evt)
    setProgress(next)
    return next
  }

  const summary = getAchievementSummary(progress)

  return { progress, record, summary }
}
