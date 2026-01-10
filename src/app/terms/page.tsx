import Link from 'next/link'
import { Shield, ScrollText, AlertTriangle, Leaf, Mail, Gavel, RefreshCcw } from 'lucide-react'
import Image from 'next/image'

export default function TermsPage() {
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
            <h1 className="text-4xl tracking-tight text-slate-900">Terms of Service</h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
              These Terms of Service (“Terms”) govern your use of alternature (“alternature”, “we”, “us”). By accessing or using
              the service, you agree to these Terms.
            </p>
          </header>

          <section className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center gap-2 text-slate-900">
                <ScrollText className="h-4 w-4 text-green-700" />
                <h2 className="text-lg">Clear rules</h2>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                What you can do, what you can’t, and how we keep things safe and fair.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center gap-2 text-slate-900">
                <Shield className="h-4 w-4 text-green-700" />
                <h2 className="text-lg">Account responsibility</h2>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                You’re responsible for account security and any activity under your login.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center gap-2 text-slate-900">
                <Gavel className="h-4 w-4 text-green-700" />
                <h2 className="text-lg">Limitations</h2>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                We provide recommendations; you make the final decisions and purchases.
              </p>
            </div>
          </section>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
              <div className="space-y-6 text-slate-700">
                <section>
                  <h2 className="text-2xl text-slate-900">1. Using alternature</h2>
                  <p className="mt-2 leading-relaxed">
                    alternature helps you discover greener alternatives, save favourites, and track achievements. You agree
                    to use the service in compliance with applicable laws and these Terms.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">2. Accounts</h2>
                  <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
                    <li>You must provide accurate information when creating an account.</li>
                    <li>You’re responsible for safeguarding your password and keeping access credentials private.</li>
                    <li>
                      If you suspect unauthorized access, notify us promptly and reset your password using the “Forgot
                      password” flow.
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">3. Prohibited conduct</h2>
                  <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
                    <li>Do not attempt to access or probe our systems without authorization.</li>
                    <li>Do not abuse, scrape, or disrupt the service, or bypass rate limits.</li>
                    <li>Do not upload malicious content or attempt account compromise.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">4. Recommendations & product information</h2>
                  <p className="mt-2 leading-relaxed">
                    Sustainability scores and product information are provided for convenience. We do not guarantee
                    accuracy, availability, pricing, or suitability. You should verify details with the retailer or
                    supplier before purchasing.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">5. Intellectual property</h2>
                  <p className="mt-2 leading-relaxed">
                    The service, including design, content, and branding, is owned by alternature or its licensors.
                    You may not copy, distribute, or create derivative works without permission.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">6. Termination</h2>
                  <p className="mt-2 leading-relaxed">
                    We may suspend or terminate access if you violate these Terms or if needed to protect the service or
                    other users. You may stop using the service at any time.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">7. Disclaimers & limitation of liability</h2>
                  <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 h-4 w-4" />
                      <p className="text-sm leading-relaxed">
                        alternature is provided “as is” and “as available.” To the extent permitted by law, we disclaim all
                        warranties and are not liable for indirect, incidental, special, or consequential damages.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl text-slate-900">8. Changes to these Terms</h2>
                  <p className="mt-2 leading-relaxed">
                    We may update these Terms periodically. We’ll update the “Last updated” date above. Continuing to use
                    the service after changes means you accept the updated Terms.
                  </p>
                </section>
              </div>
            </article>

            <aside className="space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <h3 className="text-xl text-slate-900">Quick links</h3>
                <div className="mt-3 space-y-2 text-sm">
                  <Link href="/privacy" className="block text-green-700 hover:text-green-800">
                    Privacy Policy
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
                  Questions about these Terms? Reach out and we’ll help.
                </p>
                <p className="mt-3 text-sm text-slate-700">
                  Email: <span className="text-slate-900">support@alternature.com</span>
                </p>
              </div>
            </aside>
          </div>

          <footer className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">
            For a summary of how we handle personal data, see the{' '}
            <Link href="/privacy" className="text-green-700 hover:text-green-800 underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </footer>
        </div>
      </div>
    </main>
  )
}
