import { ObjectId } from "mongodb"
import { getDb } from "@/lib/db/mongodb"

export type PasswordResetTokenDoc = {
  _id: ObjectId
  userId: ObjectId
  tokenHash: string
  expiresAt: Date
  createdAt: Date
  usedAt: Date | null
}

export async function passwordResetTokensCol() {
  const db = await getDb()
  const col = db.collection<PasswordResetTokenDoc>("password_reset_tokens")
  await col.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })
  return col
}
