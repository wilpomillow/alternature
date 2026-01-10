import { ObjectId } from "mongodb"
import { usersCol } from "@/models/User"

export async function unlockAchievement(userId: string, key: string) {
  const col = await usersCol()
  const _id = new ObjectId(userId)

  await col.updateOne(
    { _id, "achievements.key": { $ne: key } },
    { $push: { achievements: { key, unlockedAt: new Date() } }, $set: { updatedAt: new Date() } }
  )
}
