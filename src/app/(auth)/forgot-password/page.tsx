// src/app/(auth)/forgot-password/page.tsx
import { Suspense } from 'react'
import ForgotPasswordClient from './ForgotPasswordClient'

export const dynamic = 'force-dynamic'

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white font-mohave" />}>
      <ForgotPasswordClient />
    </Suspense>
  )
}
