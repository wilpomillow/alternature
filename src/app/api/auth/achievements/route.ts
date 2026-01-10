import { NextResponse } from "next/server"
import { z } from "zod"
import { getSessionUserId } from "@/lib/auth/session"
import { unlockAchievement } from "@/lib/achievements/unlock"

const Schema = z.object({ key: z.string().min(1) })

export async function POST(req: Request) {
  const userId = await getSessionUserId()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json().catch(() => ({}))
  const parsed = Schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 })

  await unlockAchievement(userId, parsed.data.key)
  return NextResponse.json({ ok: true })
}
