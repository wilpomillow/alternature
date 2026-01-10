// src/lib/security.ts
import { MongoClient } from "mongodb"
import { createHash, randomBytes, timingSafeEqual } from "crypto"

const uri = process.env.MONGODB_URI
if (!uri) throw new Error("Missing MONGODB_URI in environment")

let client: MongoClient
let clientPromise: Promise<MongoClient>

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri)
    global._mongoClientPromise = client.connect()
  }
  clientPromise = global._mongoClientPromise
} else {
  client = new MongoClient(uri)
  clientPromise = client.connect()
}

export async function getDb() {
  const c = await clientPromise
  return c.db() // uses db name from URI, or default
}

/**
 * Hex-encoded SHA-256 hash (used for email verification / reset token hashing)
 */
export function sha256Hex(input: string): string {
  return createHash("sha256").update(input, "utf8").digest("hex")
}

/**
 * Generate a secure random token (URL-safe-ish hex)
 */
export function randomTokenHex(bytes: number = 32): string {
  return randomBytes(bytes).toString("hex")
}

/**
 * Constant-time equality for hashes (avoid timing attacks)
 */
export function safeEqualHex(a: string, b: string): boolean {
  const aa = Buffer.from(a, "hex")
  const bb = Buffer.from(b, "hex")
  if (aa.length !== bb.length) return false
  return timingSafeEqual(aa, bb)
}
