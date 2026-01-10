import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { Resend } from 'resend'
import { dbConnect } from '@/lib/mongodb'
import User from '@/models/User'

function sha256(s: string) {
  return crypto.createHash('sha256').update(s).digest('hex')
}

export async function POST(req: Request) {
  await dbConnect()

  const { email } = await req.json().catch(() => ({}))
  const normalizedEmail = String(email || '').toLowerCase().trim()

  // Always return ok to avoid leaking whether an email exists
  if (!normalizedEmail) return NextResponse.json({ ok: true }, { status: 200 })

  const user = await User.findOne({ email: normalizedEmail })
  if (!user) return NextResponse.json({ ok: true }, { status: 200 })

  const rawToken = crypto.randomBytes(32).toString('hex')
  const tokenHash = sha256(rawToken)

  user.resetTokenHash = tokenHash
  user.resetTokenExpiresAt = new Date(Date.now() + 1000 * 60 * 60) // 1 hour
  await user.save()

  const appUrl = process.env.APP_URL || 'http://localhost:3000'
  const resetUrl = `${appUrl}/reset-password?token=${rawToken}&email=${encodeURIComponent(user.email)}`

  const resendKey = process.env.RESEND_API_KEY
  const emailFrom = process.env.EMAIL_FROM

  if (!resendKey) return NextResponse.json({ error: 'Missing RESEND_API_KEY' }, { status: 500 })
  if (!emailFrom) return NextResponse.json({ error: 'Missing EMAIL_FROM' }, { status: 500 })

  const resend = new Resend(resendKey)

  const { error } = await resend.emails.send({
    from: emailFrom,
    to: user.email,
    subject: 'Reset your password',
    html: `
      <div style="font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial;">
        <h2 style="margin:0 0 12px;">Reset your password</h2>
        <p style="margin:0 0 12px; line-height:1.5;">
          We received a request to reset your password. Click the button below to choose a new one.
        </p>
        <p style="margin:16px 0;">
          <a href="${resetUrl}"
             style="display:inline-block; padding:10px 14px; border-radius:10px; text-decoration:none; background:#111827; color:#ffffff;">
            Reset password
          </a>
        </p>
        <p style="margin:0 0 12px; line-height:1.5; color:#6b7280;">
          This link expires in 1 hour. If you didn’t request this, you can ignore this email.
        </p>
        <p style="margin:0; line-height:1.5; color:#6b7280; font-size:12px;">
          If the button doesn’t work, copy and paste this URL into your browser:<br />
          <span style="word-break:break-all;">${resetUrl}</span>
        </p>
      </div>
    `,
  })

  // Even if sending fails, you can decide whether to reveal it or not.
  // For dev, it helps to surface the error:
  if (error) return NextResponse.json({ error: 'Email failed to send' }, { status: 502 })

  return NextResponse.json({ ok: true }, { status: 200 })
}
