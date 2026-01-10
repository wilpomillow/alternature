"use client"

import { useEffect, useState } from "react"

type MeResponse =
  | { user: { id: string; email: string } }
  | { user: null }

export function useMe() {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<MeResponse["user"]>(null)

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data: MeResponse) => {
        setUser(data.user)
        setLoading(false)
      })
      .catch(() => {
        setUser(null)
        setLoading(false)
      })
  }, [])

  return { user, loading }
}
