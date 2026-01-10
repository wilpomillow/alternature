// src/app/(auth)/verify-email/page.tsx
import { Suspense } from "react"
import VerifyEmailClient from "./VerifyEmailClient"

export const dynamic = "force-dynamic"

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-md p-6" />}>
      <VerifyEmailClient />
    </Suspense>
  )
}
