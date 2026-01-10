// src/app/(auth)/verify-email-sent/page.tsx
import { Suspense } from 'react'
import VerifyEmailSentClient from './VerifyEmailSentClient'

export const dynamic = 'force-dynamic'

export default function VerifyEmailSentPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white font-mohave" />}>
      <VerifyEmailSentClient />
    </Suspense>
  )
}
