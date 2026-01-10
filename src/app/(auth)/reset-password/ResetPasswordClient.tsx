// src/app/(auth)/reset-password/ResetPasswordClient.tsx
'use client'

import { useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Leaf, Lock, Eye, EyeOff, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react'
import Image from 'next/image'

export default function ResetPasswordClient() {
  const router = useRouter()
  const params = useSearchParams()

  const token = useMemo(() => params?.get('token') || '', [params])

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const pwOk = password.length >= 8
  const matchOk = password && confirm && password === confirm

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!token) {
      setError('Missing reset token. Please use the link from your email.')
      return
    }
    if (!pwOk) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (!matchOk) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        setError(data?.error || 'Failed to reset password')
        return
      }

      setDone(true)
      setTimeout(() => router.push('/login'), 800)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-white font-mohave">
      <div className="relative isolate min-h-screen overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-white" />
          <div className="absolute -top-24 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-40 right-[-120px] h-[520px] w-[520px] rounded-full bg-lime-200/40 blur-3xl" />
        </div>

        <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:px-8">
          <section className="hidden lg:block">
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

              <h1 className="mt-6 text-4xl tracking-tight text-slate-900">Choose a new password.</h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Make it strong and unique. Once reset, you can sign in with your new password.
              </p>
            </div>
          </section>

          <section className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl tracking-tight text-slate-900">Reset password</h2>
                  <p className="mt-1 text-sm text-slate-600">Set a new password for your account.</p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                  <Leaf className="h-5 w-5" />
                </div>
              </div>

              {!token && (
                <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  Missing reset token. Please open the reset link from your email.
                </div>
              )}

              {done ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4" />
                    <div>
                      <p>Password updated.</p>
                      <p className="mt-1 text-emerald-700/80">Redirecting to sign in…</p>
                      <div className="mt-3">
                        <Link
                          href="/login"
                          className="text-emerald-700 hover:text-emerald-800 underline underline-offset-2"
                        >
                          Go to sign in
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-6 space-y-4">
                  <label className="block">
                    <span className="mb-1.5 block text-sm text-slate-700">New password</span>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-11 text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                        type={showPw ? 'text' : 'password'}
                        placeholder="At least 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw((s) => !s)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/15"
                        aria-label={showPw ? 'Hide password' : 'Show password'}
                      >
                        {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-sm text-slate-700">Confirm new password</span>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-11 text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                        type={showConfirm ? 'text' : 'password'}
                        placeholder="Repeat password"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        autoComplete="new-password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((s) => !s)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/15"
                        aria-label={showConfirm ? 'Hide password' : 'Show password'}
                      >
                        {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>

                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 border ${
                          pwOk
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        {pwOk ? <CheckCircle2 className="h-3.5 w-3.5" /> : null}
                        8+ chars
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 border ${
                          matchOk
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        {matchOk ? <CheckCircle2 className="h-3.5 w-3.5" /> : null}
                        matches
                      </span>
                    </div>
                  </label>

                  {error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    disabled={loading || !token}
                    className="group relative h-11 w-full overflow-hidden rounded-xl bg-emerald-600 text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="absolute -left-12 top-0 h-full w-24 rotate-12 bg-white/20 blur-xl" />
                    </span>
                    <span className="relative inline-flex items-center justify-center gap-2">
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                      {loading ? 'Updating…' : 'Update password'}
                    </span>
                  </button>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Back to</span>
                    <Link href="/login" className="text-emerald-700 hover:text-emerald-800">
                      Sign in
                    </Link>
                  </div>
                </form>
              )}

              <div className="mt-6 flex items-start gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-700" />
                <p className="leading-relaxed">Reset links expire automatically. If yours expired, request a new one.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
