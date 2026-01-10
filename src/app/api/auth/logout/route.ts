// src/app/api/auth/logout/route.ts
import { NextResponse } from "next/server"
import { sessionCookie } from "@/lib/auth"

export async function POST() {
  const res = NextResponse.redirect(new URL("/", process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"))

  // Clear session cookie
  res.cookies.set({
    name: sessionCookie.name,
    value: "",
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  })

  return res
}
