import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { dbConnect } from '@/lib/mongodb'
import User from '@/models/User'
import { signSession, sessionCookie } from '@/lib/auth'

export async function POST(req: Request) {
  await dbConnect()
  const { email, password } = await req.json().catch(() => ({}))

  if (!email || !password) return NextResponse.json({ error: 'Email and password required' }, { status: 400 })
  if (typeof password !== 'string' || password.length < 8)
    return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 })

  const existing = await User.findOne({ email: String(email).toLowerCase() })
  if (existing) return NextResponse.json({ error: 'Email already in use' }, { status: 409 })

  const passwordHash = await bcrypt.hash(password, 12)
  const user = await User.create({ email: String(email).toLowerCase(), passwordHash })

  const jwt = await signSession({ uid: user._id.toString(), email: user.email })
  const res = NextResponse.json({ ok: true })
  res.cookies.set(sessionCookie.name, jwt, { ...sessionCookie.options, maxAge: 60 * 60 * 24 * 30 })
  return res
}
