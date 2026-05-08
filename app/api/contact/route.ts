// TODO: wire to email service (e.g. Resend, SendGrid, or nodemailer)
export async function POST(req: Request) {
  const data = await req.json()
  console.log('Contact form submission:', data)
  return Response.json({ ok: true })
}
