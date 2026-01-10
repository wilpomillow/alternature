import { NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { z } from "zod"
import { sha256Hex } from "@/lib/security"
import { emailVerifyTokensCol } from "@/models/emailVerificationToken"
import { usersCol } from "@/models/User"

const Schema = z.object({ token: z.string().min(10) })

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const parsed = Schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Invalid token" }, { status: 400 })

  const tokenHash = sha256Hex(parsed.data.token)
  const tcol = await emailVerifyTokensCol()
  const tokenDoc = await tcol.findOne({ tokenHash })

  if (!tokenDoc) return NextResponse.json({ error: "Token not found" }, { status: 400 })
  if (tokenDoc.expiresAt.getTime() < Date.now()) {
    return NextResponse.json({ error: "Token expired" }, { status: 400 })
  }

  const ucol = await usersCol()
  await ucol.updateOne(
    { _id: new ObjectId(tokenDoc.userId) },
    { $set: { emailVerifiedAt: new Date(), updatedAt: new Date() } }
  )

  await tcol.deleteOne({ _id: tokenDoc._id })

  return NextResponse.json({ ok: true })
}
