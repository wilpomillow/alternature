import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { sessionCookie, verifySession } from '@/lib/auth'

export async function GET() {
  const cookieStore = await cookies()
  const token = cookieStore.get(sessionCookie.name)?.value

  if (!token) {
    return NextResponse.json({ loggedIn: false }, { status: 200 })
  }

  try {
    const session = await verifySession(token)
    return NextResponse.json(
      { loggedIn: true, user: { id: session.uid, email: session.email } },
      { status: 200 }
    )
  } catch {
    return NextResponse.json({ loggedIn: false }, { status: 200 })
  }
}
