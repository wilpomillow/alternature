'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Leaf, Mail, Loader2, CheckCircle2, ShieldCheck, ArrowLeft } from 'lucide-react'
import Image from 'next/image'// src/app/(auth)/forgot-password/page.tsx
import ForgotPasswordClient from './ForgotPasswordClient'

export const dynamic = 'force-dynamic'

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />
}


export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })

    const data = await res.json().catch(() => ({}))
    setLoading(false)

    if (!res.ok) {
      setError(data?.error || 'Failed to send reset email')
      return
    }

    setSent(true)
  }

  return (
    <main className="min-h-screen bg-white font-mohave">
      <div className="relative isolate min-h-screen overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-white" />
          <div className="absolute -top-24 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-40 right-[-120px] h-[520px] w-[520px] rounded-full bg-lime-200/40 blur-3xl" />
        </div>

        <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-stretch gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
          <section className="hidden lg:flex lg:items-center">
            <div className="max-w-lg">
              <Link href="/" className="mb-6 inline-block">
                <Image
                  src="/logo.png"
                  alt="alternature logo"
                  width={240}
                  height={240}
                  priority
                  className="drop-shadow-sm"
                />
              </Link>

              <h1 className="mt-6 text-4xl tracking-tight text-slate-900">Reset your password.</h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Enter your email and we’ll send a secure reset link. The link expires automatically for safety.
              </p>

              <div className="mt-8 grid gap-3 text-sm text-slate-600">
                <div className="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur">
                  <p className="text-slate-900 text-lg">Fast Recovery</p>
                  <p className="mt-1">Use the link to set a new password in minutes.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur">
                  <p className="text-slate-900 text-lg">Secure by Default</p>
                  <p className="mt-1">Reset tokens expire and can’t be reused.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto flex w-full max-w-md flex-col justify-center">
            <div className="mb-4 flex items-center justify-between lg:hidden">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to sign in
              </Link>

              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/60 bg-white/70 px-3 py-1 text-sm text-slate-800 shadow-sm backdrop-blur">
                <Leaf className="h-4 w-4 text-emerald-700" />
                alternature
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-xl backdrop-blur sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl tracking-tight text-slate-900">Forgot password</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    We’ll email you a reset link if an account exists for that address.
                  </p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                  <Leaf className="h-5 w-5" />
                </div>
              </div>

              {sent ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-800">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4" />
                    <div>
                      <p className="text-base text-emerald-900">Check your inbox.</p>
                      <p className="mt-1 text-emerald-800/80">
                        If you don’t see it, check spam/junk. You can request another link anytime.
                      </p>
                      <div className="mt-3">
                        <Link
                          href="/login"
                          className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 underline underline-offset-2"
                        >
                          Return to sign in
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-6 space-y-4">
                  <label className="block">
                    <span className="mb-1.5 block text-sm text-slate-700">Email</span>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                      />
                    </div>
                  </label>

                  {error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    disabled={loading}
                    className="group relative h-11 w-full overflow-hidden rounded-xl bg-emerald-600 text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="absolute -left-12 top-0 h-full w-24 rotate-12 bg-white/20 blur-xl" />
                    </span>
                    <span className="relative inline-flex items-center justify-center gap-2">
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                      {loading ? 'Sending…' : 'Send reset link'}
                    </span>
                  </button>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Remembered it?</span>
                    <Link href="/login" className="text-emerald-700 hover:text-emerald-800">
                      Sign in
                    </Link>
                  </div>
                </form>
              )}
            </div>

            <div className="mt-4 rounded-3xl border border-slate-200 bg-white/75 p-4 shadow-sm backdrop-blur">
              <div className="flex items-start gap-2 text-xs text-slate-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-700" />
                <p className="leading-relaxed">
                  Security tip: We’ll never ask for your password by email. Reset links are time-limited and can’t be reused.
                </p>
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-slate-500">
              Need help? Contact <span className="text-slate-700">support@alternature.example</span>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
