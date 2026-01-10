// src/models/User.ts
import mongoose, { Schema, type InferSchemaType } from "mongoose"
import type { Collection } from "mongodb"
import { getDb } from "@/lib/security"

const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },

    resetTokenHash: { type: String, default: null },
    resetTokenExpiresAt: { type: Date, default: null },

    // Optional fields some routes may rely on:
    verifyTokenHash: { type: String, default: null },
    verifiedAt: { type: Date, default: null },
  },
  { timestamps: true }
)

export type UserDoc = InferSchemaType<typeof UserSchema>

export const UserModel =
  (mongoose.models.User as mongoose.Model<UserDoc>) || mongoose.model<UserDoc>("User", UserSchema)

export default UserModel

/**
 * MongoDB Driver collection accessor (for code that expects usersCol)
 * NOTE: This is separate from Mongoose and uses getDb() connection.
 */
export async function usersCol(): Promise<Collection<UserDoc>> {
  const db = await getDb()
  return db.collection<UserDoc>("users")
}
