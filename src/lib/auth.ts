import { SignJWT, jwtVerify } from 'jose'

const secret = process.env.JWT_SECRET
if (!secret) throw new Error('Missing JWT_SECRET')
const key = new TextEncoder().encode(secret)

const COOKIE_NAME = 'alternature_session'

function isHttpsEnv() {
  const appUrl = process.env.APP_URL || ''
  return appUrl.startsWith('https://')
}

export async function signSession(payload: { uid: string; email: string }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(key)
}

export async function verifySession(token: string) {
  const { payload } = await jwtVerify(token, key)
  return payload as { uid: string; email: string; exp: number; iat: number }
}

export const sessionCookie = {
  name: COOKIE_NAME,
  options: {
    httpOnly: true,
    // ✅ ONLY set Secure when APP_URL is https
    secure: process.env.NODE_ENV === 'production' && isHttpsEnv(),
    sameSite: 'lax' as const,
    path: '/',
  },
}
