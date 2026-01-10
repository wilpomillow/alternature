import { Resend } from "resend"

const resendKey = process.env.RESEND_API_KEY
const emailFrom = process.env.EMAIL_FROM

export async function sendEmail(params: {
  to: string
  subject: string
  html: string
}) {
  if (!resendKey || !emailFrom) {
    // Dev-friendly fallback
    console.log("[email fallback]", params.subject, params.to)
    console.log(params.html)
    return
  }

  const resend = new Resend(resendKey)
  await resend.emails.send({
    from: emailFrom,
    to: params.to,
    subject: params.subject,
    html: params.html,
  })
}
