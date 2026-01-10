import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import SearchBarStandalone from "@/components/SearchBarStandalone"
import { verifySession, sessionCookie } from "@/lib/auth"
import Link from "next/link"
import { ArrowRight, Award, Heart, Leaf, LogOut, Settings, ShieldCheck, Sparkles, User2 } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function MePage() {
  const cookieStore = await cookies()
  const token = cookieStore.get(sessionCookie.name)?.value

  if (!token) redirect("/login?next=/me")

  let session: { uid: string; email: string } | null = null
  try {
    const v = await verifySession(token)
    session = { uid: v.uid, email: v.email }
  } catch {
    redirect("/login?next=/me")
  }

  const email = session?.email ?? ""

  return (
    <main className="min-h-screen bg-white font-mohave" style={{ scrollbarGutter: "stable" }}>
      {/* Search bar (your current alignment offset) */}
      <div className="relative translate-x-[-1px]">
        <SearchBarStandalone />
      </div>

      {/* Push content below sticky header */}
      <div className="relative pt-24 md:pt-28 lg:pt-32">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-white" />
          <div className="absolute -top-24 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-40 right-[-120px] h-[520px] w-[520px] rounded-full bg-lime-200/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left: Profile + quick actions */}
            <section className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                      <User2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h1 className="text-3xl tracking-tight text-slate-900">My Dashboard</h1>
                      <p className="mt-1 text-sm text-slate-600">
                        Signed in as <span className="font-medium text-slate-800">{email}</span>
                      </p>
                    </div>
                  </div>

                  <form action="/api/auth/logout" method="post">
                    <button
                      type="submit"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/15"
                      title="Sign out"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </form>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Sparkles className="h-4 w-4 text-emerald-700" />
                      <p className="text-sm font-medium">Eco impact</p>
                    </div>
                    <p className="mt-2 text-2xl text-slate-900">—</p>
                    <p className="mt-1 text-xs text-slate-500">Tracking coming soon</p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Award className="h-4 w-4 text-emerald-700" />
                      <p className="text-sm font-medium">Badges</p>
                    </div>
                    <p className="mt-2 text-2xl text-slate-900">—</p>
                    <p className="mt-1 text-xs text-slate-500">Unlocking soon</p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900">Account security</p>
                      <p className="mt-1 text-sm text-slate-600">
                        Your session is stored in an HTTP-only cookie. Add profile controls when you’re ready.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600">
                          Password reset enabled
                        </span>
                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600">
                          Email verified flow ready
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Link
                    href="/favourites"
                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                        <Heart className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">Favourites</p>
                        <p className="text-xs text-slate-500">Saved swaps</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-600" />
                  </Link>

                  <Link
                    href="/achievements"
                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                        <Award className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">Achievements</p>
                        <p className="text-xs text-slate-500">Badges & milestones</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-600" />
                  </Link>

                  <Link
                    href="/me"
                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:bg-slate-50 sm:col-span-2"
                  >
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                        <Settings className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">Account settings</p>
                        <p className="text-xs text-slate-500">Profile, privacy, security</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-600" />
                  </Link>
                </div>
              </div>
            </section>

            {/* Right: Balanced cards */}
            <section className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg text-slate-900">Your latest swaps</h2>
                      <p className="mt-2 text-sm text-slate-600">
                        Recently viewed recommendations will show up here.
                      </p>
                    </div>
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                      <Leaf className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-500">
                    Coming soon
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg text-slate-900">Impact stats</h2>
                      <p className="mt-2 text-sm text-slate-600">
                        See your eco score progress and milestones.
                      </p>
                    </div>
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                      <Sparkles className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                      <p className="text-xs text-slate-500">Saved</p>
                      <p className="mt-1 text-xl text-slate-900">—</p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                      <p className="text-xs text-slate-500">Swaps</p>
                      <p className="mt-1 text-xl text-slate-900">—</p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                      <p className="text-xs text-slate-500">Badges</p>
                      <p className="mt-1 text-xl text-slate-900">—</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-500">
                    Coming soon
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur md:col-span-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg text-slate-900">Account overview</h2>
                      <p className="mt-2 text-sm text-slate-600">Quick actions to keep things tidy.</p>
                    </div>
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                      <Settings className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <p className="text-xs text-slate-500">Email</p>
                      <p className="mt-1 truncate text-sm text-slate-900">{email}</p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <p className="text-xs text-slate-500">Status</p>
                      <p className="mt-1 text-sm text-emerald-700">Signed in</p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <p className="text-xs text-slate-500">Plan</p>
                      <p className="mt-1 text-sm text-slate-900">Standard</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-500">
                    Add real data when you wire favourites / achievements.
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="mt-10 text-center text-xs text-slate-500">
            <span className="inline-flex items-center gap-2">
              <Leaf className="h-4 w-4 text-emerald-700" />
              Your account is ready — next we can wire favourites + achievements into this dashboard.
            </span>
          </div>
        </div>
      </div>
    </main>
  )
}
