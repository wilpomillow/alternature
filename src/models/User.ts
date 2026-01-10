import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },

    resetTokenHash: { type: String, default: null },
    resetTokenExpiresAt: { type: Date, default: null },
  },
  { timestamps: true }
)

export type UserDoc = InferSchemaType<typeof UserSchema>

export default mongoose.models.User || mongoose.model('User', UserSchema)
