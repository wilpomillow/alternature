// src/app/(auth)/register/page.tsx
import { Suspense } from 'react'
import RegisterClient from './RegisterClient'

export const dynamic = 'force-dynamic'

export default function RegisterPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white font-mohave" />}>
      <RegisterClient />
    </Suspense>
  )
}
