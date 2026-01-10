import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { dbConnect } from '@/lib/mongodb'
import User from '@/models/User'
import { signSession, sessionCookie } from '@/lib/auth'

export async function POST(req: Request) {
  await dbConnect()
  const { email, password } = await req.json().catch(() => ({}))

  if (!email || !password) return NextResponse.json({ error: 'Email and password required' }, { status: 400 })

  const user = await User.findOne({ email: String(email).toLowerCase() })
  if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

  const jwt = await signSession({ uid: user._id.toString(), email: user.email })
  const res = NextResponse.json({ ok: true })
  res.cookies.set(sessionCookie.name, jwt, { ...sessionCookie.options, maxAge: 60 * 60 * 24 * 30 })
  return res
}
