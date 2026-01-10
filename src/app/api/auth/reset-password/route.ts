import { NextResponse } from 'next/server'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import { dbConnect } from '@/lib/mongodb'
import User from '@/models/User'
import { signSession, sessionCookie } from '@/lib/auth'

function sha256(s: string) {
  return crypto.createHash('sha256').update(s).digest('hex')
}

export async function POST(req: Request) {
  await dbConnect()
  const { email, token, password } = await req.json().catch(() => ({}))

  if (!email || !token || !password) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }
  if (typeof password !== 'string' || password.length < 8) {
    return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 })
  }

  const user = await User.findOne({ email: String(email).toLowerCase() })
  if (!user || !user.resetTokenHash || !user.resetTokenExpiresAt) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 })
  }

  if (user.resetTokenExpiresAt.getTime() < Date.now()) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 })
  }

  const tokenHash = sha256(String(token))
  if (tokenHash !== user.resetTokenHash) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 })
  }

  user.passwordHash = await bcrypt.hash(password, 12)
  user.resetTokenHash = null
  user.resetTokenExpiresAt = null
  await user.save()

  // optional: auto-login after reset
  const jwt = await signSession({ uid: user._id.toString(), email: user.email })
  const res = NextResponse.json({ ok: true })
  res.cookies.set(sessionCookie.name, jwt, { ...sessionCookie.options, maxAge: 60 * 60 * 24 * 30 })
  return res
}
