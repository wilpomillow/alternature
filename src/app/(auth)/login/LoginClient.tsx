// src/app/(auth)/login/LoginClient.tsx
'use client'

import { useMemo, useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Loader2, Leaf, Lock, Mail, ShieldCheck } from 'lucide-react'
import Image from 'next/image'

export default function LoginClient() {
  const router = useRouter()
  const params = useSearchParams()

  const nextPath = useMemo(() => {
    const n = params?.get('next')
    if (!n || !n.startsWith('/') || n.startsWith('//')) return '/me'
    return n
  }, [params])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    let alive = true
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (!alive) return
        if (data?.loggedIn) {
          router.replace('/me')
          router.refresh()
          return
        }
        setChecking(false)
      })
      .catch(() => {
        if (!alive) return
        setChecking(false)
      })

    return () => {
      alive = false
    }
  }, [router])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (loading) return

    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, remember }),
      })

      const text = await res.text()
      type AuthResponse = { ok?: boolean; error?: string; redirectTo?: string }
      let data: AuthResponse = {}
      try {
        data = text ? JSON.parse(text) : {}
      } catch {
        data = {}
      }

      if (!res.ok) {
        setError(data?.error || `Login failed (HTTP ${res.status})`)
        return
      }

      const meRes = await fetch('/api/auth/me', { cache: 'no-store' })
      const me = await meRes.json().catch(() => ({}))
      if (!me?.loggedIn) {
        setError(
          'Login succeeded, but the session cookie was not stored. Check cookie settings (Secure/HTTP) and APP_URL.'
        )
        return
      }

      router.replace(nextPath)
      router.refresh()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-white font-mohave">
      <div className="relative isolate min-h-screen overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-green-50 via-white to-white" />
          <div className="absolute -top-24 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-green-200/40 blur-3xl" />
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

              <h1 className="mt-6 text-4xl tracking-tight text-slate-900">Welcome Back.</h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Sign in to save favourites, track achievements, and get greener recommendations tailored to you.
              </p>

              <div className="mt-8 grid gap-3 text-sm text-slate-600">
                <div className="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur">
                  <p className="text-slate-900 text-lg">Save Favourites</p>
                  <p className="mt-1">Keep your best swaps organised in one place.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur">
                  <p className="text-slate-900 text-lg">Track achievements</p>
                  <p className="mt-1">Unlock badges as you explore greener alternatives.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl tracking-tight text-slate-900">Sign in</h2>
                  <p className="mt-1 text-sm text-slate-600">Use your email and password to continue.</p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-green-600 text-white shadow-sm">
                  <Leaf className="h-5 w-5" />
                </div>
              </div>

              <form onSubmit={submit} className="mt-6 space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-sm text-slate-700">Email</span>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-slate-900 shadow-sm outline-none transition focus:border-green-500 focus:ring-4 focus:ring-green-500/15"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      required
                      disabled={checking || loading}
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-sm text-slate-700">Password</span>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-11 text-slate-900 shadow-sm outline-none transition focus:border-green-500 focus:ring-4 focus:ring-green-500/15"
                      type={showPw ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                      disabled={checking || loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((s) => !s)}
                      disabled={checking || loading}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-60"
                      aria-label={showPw ? 'Hide password' : 'Show password'}
                    >
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </label>

                <div className="flex items-center justify-between text-sm">
                  <label className="inline-flex items-center gap-2 text-slate-700">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-green-600 focus:ring-green-500/30"
                      disabled={checking || loading}
                    />
                    Remember me
                  </label>

                  <Link href="/forgot-password" className="text-slate-600 hover:text-slate-900">
                    Forgot password?
                  </Link>
                </div>

                {error && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={checking || loading}
                  className="group relative h-11 w-full overflow-hidden rounded-xl bg-green-600 text-white shadow-sm transition hover:bg-green-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500/20 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span className="relative inline-flex items-center justify-center gap-2">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {checking ? 'Checking session…' : loading ? 'Signing in…' : 'Sign in'}
                  </span>
                </button>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">New here?</span>
                  <Link href="/register" className="text-green-700 hover:text-green-800">
                    Create account
                  </Link>
                </div>
              </form>

              <div className="mt-6 flex items-start gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 text-green-700" />
                <p className="leading-relaxed">
                  Secure sign-in: passwords are hashed server-side and sessions are stored in signed HTTP-only cookies.
                </p>
              </div>

              <p className="mt-5 text-xs text-slate-500">
                By continuing, you agree to our{' '}
                <Link href="/terms" className="underline underline-offset-2 hover:text-slate-700">
                  Terms
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="underline underline-offset-2 hover:text-slate-700">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <p className="mt-6 text-center text-xs text-slate-500">
              Need help? Contact <span className="text-slate-700">support@alternature.com</span>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
