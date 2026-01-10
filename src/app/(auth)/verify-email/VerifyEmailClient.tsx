// src/app/(auth)/verify-email/VerifyEmailClient.tsx
"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

export default function VerifyEmailClient() {
  const params = useSearchParams()
  const router = useRouter()
  const token = params.get("token")

  const [status, setStatus] = useState<"working" | "ok" | "fail">("working")
  const [msg, setMsg] = useState("Verifying...")

  useEffect(() => {
    if (!token) {
      setStatus("fail")
      setMsg("Missing token.")
      return
    }

    ;(async () => {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      })

      if (res.ok) {
        setStatus("ok")
        setMsg("✅ Email verified! You can now log in.")
        setTimeout(() => router.push("/login"), 800)
      } else {
        const data = await res.json().catch(() => ({}))
        setStatus("fail")
        setMsg(data?.error || "Verification failed.")
      }
    })()
  }, [token, router])

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold">Verify email</h1>
      <p className="mt-4 text-sm">{msg}</p>
      {status === "fail" && (
        <p className="mt-2 text-xs text-muted-foreground">
          If it expired, register again or request a new verification email (we can add a resend endpoint next).
        </p>
      )}
    </div>
  )
}
