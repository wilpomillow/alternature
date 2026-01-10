// src/app/(auth)/register/RegisterClient.tsx
'use client'

import { useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Leaf, Mail, Lock, Loader2, CheckCircle2, XCircle } from 'lucide-react'
import Image from 'next/image'

function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(' ')
}

export default function RegisterClient() {
  const router = useRouter()
  const params = useSearchParams()

  const nextPath = useMemo(() => {
    const n = params?.get('next')
    if (!n || !n.startsWith('/') || n.startsWith('//')) return '/'
    return n
  }, [params])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [agree, setAgree] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const pwLenOk = password.length >= 8
  const pwHasLower = /[a-z]/.test(password)
  const pwHasUpper = /[A-Z]/.test(password)
  const pwHasNumber = /\d/.test(password)
  const pwStrongOk = pwLenOk && pwHasLower && pwHasUpper && pwHasNumber

  const confirmTouched = confirm.length > 0
  const matchOk = password.length > 0 && confirm.length > 0 && password === confirm

  const canSubmit = agree && pwStrongOk && matchOk && !!email && !loading

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (loading) return
    setError(null)

    if (!agree) {
      setError('Please agree to the Terms and Privacy Policy to continue.')
      return
    }
    if (!pwStrongOk) {
      setError('Password must be at least 8 characters and include upper, lower, and a number.')
      return
    }
    if (!matchOk) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const text = await res.text()
      type AuthResponse = { ok?: boolean; error?: string; redirectTo?: string; requiresEmailVerification?: boolean }
      let data: AuthResponse = {}
      try {
        data = text ? JSON.parse(text) : {}
      } catch {
        data = {}
      }

      if (!res.ok) {
        setError(data?.error || `Registration failed (HTTP ${res.status})`)
        return
      }

      setSuccess(true)

      if (data?.requiresEmailVerification) {
        setTimeout(() => router.push(`/verify-email-sent?email=${encodeURIComponent(email)}`), 600)
        return
      }

      setTimeout(() => router.push(nextPath), 600)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const Rule = ({ ok, label }: { ok: boolean; label: string }) => (
    <div className={cx('flex items-center gap-2 text-xs', ok ? 'text-emerald-700' : 'text-slate-500')}>
      {ok ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
      <span>{label}</span>
    </div>
  )

  return (
    <main className="min-h-screen bg-white font-mohave">
      <div className="relative isolate min-h-screen overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-white" />
          <div className="absolute -top-24 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-40 right-[-120px] h-[520px] w-[520px] rounded-full bg-lime-200/40 blur-3xl" />
        </div>

        <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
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

              <h1 className="mt-6 text-4xl tracking-tight text-slate-900">Start your greener journey.</h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Create an account to save favourites, unlock achievements, and keep your swaps synced across devices.
              </p>
            </div>
          </section>

          <section className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl tracking-tight text-slate-900">Create account</h2>
                  <p className="mt-1 text-sm text-slate-600">Use an email and a strong password.</p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                  <Leaf className="h-5 w-5" />
                </div>
              </div>

              {success ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4" />
                    <p>Account created. Redirecting…</p>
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
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                      />
                    </div>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-sm text-slate-700">Password</span>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        className={cx(
                          'h-11 w-full rounded-xl border bg-white pl-10 pr-10 text-slate-900 shadow-sm outline-none transition focus:ring-4',
                          password.length === 0
                            ? 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/15'
                            : pwStrongOk
                              ? 'border-emerald-300 focus:border-emerald-500 focus:ring-emerald-500/15'
                              : 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/15'
                        )}
                        type={showPw ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw((v) => !v)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                        aria-label={showPw ? 'Hide password' : 'Show password'}
                      >
                        {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>

                    <div className="mt-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                      <div className="grid grid-cols-1 gap-1.5">
                        <Rule ok={pwLenOk} label="At least 8 characters" />
                        <Rule ok={pwHasUpper} label="Contains an uppercase letter" />
                        <Rule ok={pwHasLower} label="Contains a lowercase letter" />
                        <Rule ok={pwHasNumber} label="Contains a number" />
                      </div>
                    </div>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-sm text-slate-700">Confirm password</span>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        className={cx(
                          'h-11 w-full rounded-xl border bg-white pl-10 pr-10 text-slate-900 shadow-sm outline-none transition focus:ring-4',
                          !confirmTouched
                            ? 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/15'
                            : matchOk
                              ? 'border-emerald-300 focus:border-emerald-500 focus:ring-emerald-500/15'
                              : 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/15'
                        )}
                        type={showConfirm ? 'text' : 'password'}
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        autoComplete="new-password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((v) => !v)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                        aria-label={showConfirm ? 'Hide password' : 'Show password'}
                      >
                        {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>

                    <div className="mt-2 text-xs">
                      {confirmTouched ? (
                        <div className={cx('flex items-center gap-2', matchOk ? 'text-emerald-700' : 'text-rose-700')}>
                          {matchOk ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                          <span>{matchOk ? 'Passwords match' : 'Passwords do not match'}</span>
                        </div>
                      ) : (
                        <div className="text-slate-500">Re-type your password to confirm.</div>
                      )}
                    </div>
                  </label>

                  <label className="flex items-start gap-2 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-300"
                    />
                    <span>
                      I agree to the{' '}
                      <Link className="text-emerald-700 hover:underline" href="/terms">
                        Terms
                      </Link>{' '}
                      and{' '}
                      <Link className="text-emerald-700 hover:underline" href="/privacy">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>

                  {error && (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                      {error}
                    </div>
                  )}

                  <button
                    disabled={!canSubmit}
                    className={cx(
                      'flex h-11 w-full items-center justify-center gap-2 rounded-xl text-white shadow-sm transition',
                      canSubmit ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-emerald-600/50 cursor-not-allowed'
                    )}
                    type="submit"
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    Create account
                  </button>

                  <p className="text-center text-sm text-slate-600">
                    Already have an account?{' '}
                    <Link className="text-emerald-700 hover:underline" href="/login">
                      Sign in
                    </Link>
                  </p>
                </form>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
