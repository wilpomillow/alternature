import { ObjectId } from "mongodb"
import { getDb } from "@/lib/db/mongodb"

export type EmailVerificationTokenDoc = {
  _id: ObjectId
  userId: ObjectId
  tokenHash: string
  expiresAt: Date
  createdAt: Date
}

export async function emailVerifyTokensCol() {
  const db = await getDb()
  const col = db.collection<EmailVerificationTokenDoc>("email_verification_tokens")
  await col.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })
  return col
}
