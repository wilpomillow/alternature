// src/app/(auth)/verify-email-sent/VerifyEmailSentClient.tsx
'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function VerifyEmailSentClient() {
  const params = useSearchParams()
  const email = params.get('email')

  return (
    <main className="min-h-screen bg-white font-mohave grid place-items-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl">
        <h1 className="text-2xl tracking-tight text-slate-900">Check your inbox</h1>
        <p className="mt-2 text-sm text-slate-600">
          We sent a verification link{email ? ` to ${email}` : ''}. Click it to verify your email.
        </p>
        <p className="mt-4 text-xs text-slate-500">
          If you don&apos;t see it, check spam/junk. Once verified you can sign in.
        </p>
        <div className="mt-6">
          <Link href="/login" className="text-emerald-700 hover:underline text-sm">
            Back to login
          </Link>
        </div>
      </div>
    </main>
  )
}
