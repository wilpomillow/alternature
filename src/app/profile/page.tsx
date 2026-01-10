'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

type Me = {
  email: string
  achievements?: string[]
}

export default function ProfilePage() {
  const router = useRouter()
  const [me, setMe] = useState<Me | null>(null)

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then(setMe)
  }, [])

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  if (!me) return <p className="p-6">Loading…</p>

  return (
    <main className="mx-auto max-w-xl p-6 space-y-4">
      <h1 className="text-xl font-semibold">Account</h1>

      <p>Email: {me.email}</p>

      <div>
        <h2 className="font-medium">Achievements</h2>
        <ul className="list-disc ml-5">
          {(me.achievements || []).map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>

      <button
        onClick={logout}
        className="bg-gray-800 text-white px-4 py-2 rounded"
      >
        Log out
      </button>
    </main>
  )
}
