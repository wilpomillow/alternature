import Link from 'next/link'
import { Leaf, Shield, Database, Cookie, Mail, RefreshCcw, LockKeyhole, Globe } from 'lucide-react'
import Image from 'next/image'

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white font-mohave">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-green-50 via-white to-white" />
          <div className="absolute -top-28 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-green-200/40 blur-3xl" />
          <div className="absolute -bottom-48 right-[-140px] h-[520px] w-[520px] rounded-full bg-lime-200/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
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

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <RefreshCcw className="h-4 w-4" />
              Last updated: <span className="text-slate-800">December 30, 2025</span>
            </div>
          </div>

          <header className="mt-8">
            <h1 className="text-4xl tracking-tight text-slate-900">Privacy Policy</h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
              This policy explains what information we collect, how we use it, and the choices you have. If anything here
              feels unclear, reach out — we’ll explain in plain language.
            </p>
          </header>

          <section className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center gap-2 text-slate-900">
                <Shield className="h-4 w-4 text-green-700" />
                <h2 className="text-lg">Security-first</h2>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Passwords are hashed and sessions are secured with signed cookies.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center gap-2 text-slate-900">
                <Database className="h-4 w-4 text-green-700" />
                <h2 className="text-lg">Data minimisation</h2>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                We collect the minimum required to provide account features.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center gap-2 text-slate-900">
                <Cookie className="h-4 w-4 text-green-700" />
                <h2 className="text-lg">Cookie clarity</h2>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Cookies are used to keep you signed in and protect the service.
              </p>
            </div>
          </section>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="space-y-6 text-slate-700">
                <section>
                  <h2 className="text-2xl text-slate-900">1. Information we collect</h2>
                  <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
                    <li>
                      <span className="text-slate-900">Account data:</span> email address, password hash, verification
                      status.
                    </li>
                    <li>
                      <span className="text-slate-900">Usage data:</span> favourites and achievements you unlock (to
                      deliver your experience).
                    </li>
                    <li>
                      <span className="text-slate-900">Security data:</span> minimal logs to detect abuse and protect
                      accounts (e.g. rate limiting / suspicious activity).
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">2. How we use information</h2>
                  <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
                    <li>To create and manage your account.</li>
                    <li>To provide session-based sign in and protect access.</li>
                    <li>To save favourites and achievements across devices.</li>
                    <li>To improve reliability, performance, and safety.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">3. Cookies & sessions</h2>
                  <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-start gap-2">
                      <LockKeyhole className="mt-0.5 h-4 w-4 text-green-700" />
                      <p className="text-sm leading-relaxed">
                        We use a session cookie to keep you signed in. This cookie is HTTP-only (not accessible to
                        JavaScript) and is signed to prevent tampering.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">4. Sharing</h2>
                  <p className="mt-2 leading-relaxed">
                    We do not sell your personal information. We only share data when required to operate the service
                    (e.g. hosting/database providers) or when legally required.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">5. Data retention</h2>
                  <p className="mt-2 leading-relaxed">
                    We keep account data while your account is active. Verification/reset tokens expire automatically.
                    You can request deletion of your account data.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">6. Your choices</h2>
                  <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
                    <li>Access your account and update your details (where available).</li>
                    <li>Reset your password any time using “Forgot password”.</li>
                    <li>Request export or deletion of your account data.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">7. International users</h2>
                  <div className="mt-3 flex items-start gap-2 rounded-2xl border border-slate-200 bg-white p-4">
                    <Globe className="mt-0.5 h-4 w-4 text-green-700" />
                    <p className="text-sm leading-relaxed">
                      If you access the service from outside our hosting region, your data may be processed where our
                      infrastructure operates.
                    </p>
                  </div>
                </section>
              </div>
            </article>

            <aside className="space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <h3 className="text-xl text-slate-900">Quick links</h3>
                <div className="mt-3 space-y-2 text-sm">
                  <Link href="/terms" className="block text-green-700 hover:text-green-800">
                    Terms of Service
                  </Link>
                  <Link href="/login" className="block text-green-700 hover:text-green-800">
                    Sign in
                  </Link>
                  <Link href="/register" className="block text-green-700 hover:text-green-800">
                    Create account
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <div className="flex items-center gap-2 text-slate-900">
                  <Mail className="h-4 w-4 text-green-700" />
                  <h3 className="text-xl">Contact</h3>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Questions about privacy or data requests? Email us.
                </p>
                <p className="mt-3 text-sm text-slate-700">
                  Email: <span className="text-slate-900">privacy@alternature.example</span>
                </p>
              </div>
            </aside>
          </div>

          <footer className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">
            This policy describes our practices. For usage rules, see the{' '}
            <Link href="/terms" className="text-green-700 hover:text-green-800 underline underline-offset-2">
              Terms of Service
            </Link>
            .
          </footer>
        </div>
      </div>
    </main>
  )
}
