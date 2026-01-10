// src/app/(auth)/login/page.tsx
import { Suspense } from 'react'
import LoginClient from './LoginClient'

export const dynamic = 'force-dynamic'

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white font-mohave" />}>
      <LoginClient />
    </Suspense>
  )
}
