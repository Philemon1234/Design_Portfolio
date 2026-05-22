const RECIPIENT_EMAIL = 'ntivuguruzwaphilemon0@gmail.com'
const DEFAULT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>'

function sendJson(response, statusCode, payload) {
  response.statusCode = statusCode
  response.setHeader('Content-Type', 'application/json')
  response.end(JSON.stringify(payload))
}

function clean(value) {
  return String(value ?? '').trim()
}

function escapeHtml(value) {
  return clean(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function readBody(request) {
  if (request.body && typeof request.body === 'object') return request.body
  if (typeof request.body === 'string') return JSON.parse(request.body)

  const chunks = []
  for await (const chunk of request) {
    chunks.push(chunk)
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return sendJson(response, 405, { message: 'Method not allowed.' })
  }

  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    return sendJson(response, 500, { message: 'Email service is not configured.' })
  }

  let body

  try {
    body = await readBody(request)
  } catch {
    return sendJson(response, 400, { message: 'Invalid request body.' })
  }

  const name = clean(body?.name)
  const email = clean(body?.email).toLowerCase()
  const message = clean(body?.message)

  if (!name || !email || !message) {
    return sendJson(response, 400, { message: 'Please complete every field before sending.' })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return sendJson(response, 400, { message: 'Please enter a valid email address.' })
  }

  const submittedAt = new Date().toLocaleString('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Nairobi',
  })

  const subject = `New portfolio message from ${name}`
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Submitted: ${submittedAt}`,
    '',
    message,
  ].join('\n')

  const html = `
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap');
    </style>
    <div style="margin:0; padding:32px 16px; background:#f8fafc; font-family:'Nunito', Arial, Helvetica, sans-serif; color:#111827;">
      <div style="max-width:640px; margin:0 auto; overflow:hidden; border:1px solid #fee2e2; border-radius:22px; background:#ffffff; box-shadow:0 20px 60px rgba(15, 23, 42, 0.08);">
        <div style="padding:28px 30px; background:linear-gradient(135deg, #2a0808 0%, #521010 52%, #ef2d2d 100%); color:#ffffff;">
          <div style="display:inline-block; margin-bottom:14px; padding:7px 11px; border-radius:999px; background:rgba(255,255,255,0.12); color:#fecaca; font-size:11px; font-weight:700; letter-spacing:0.14em; text-transform:uppercase;">
            Portfolio Contact
          </div>
          <h1 style="margin:0; font-size:28px; line-height:1.18; font-weight:800;">New message from ${escapeHtml(name)}</h1>
          <p style="margin:12px 0 0; color:#fee2e2; font-size:15px; line-height:1.6;">A visitor submitted a message through your portfolio contact form.</p>
        </div>

        <div style="padding:28px 30px 30px;">
          <div style="display:grid; gap:12px; margin-bottom:24px;">
            <div style="padding:15px 16px; border:1px solid #f1f5f9; border-radius:14px; background:#fbfdff;">
              <div style="margin-bottom:5px; color:#64748b; font-size:11px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase;">Name</div>
              <div style="color:#111827; font-size:16px; font-weight:700;">${escapeHtml(name)}</div>
            </div>
            <div style="padding:15px 16px; border:1px solid #f1f5f9; border-radius:14px; background:#fbfdff;">
              <div style="margin-bottom:5px; color:#64748b; font-size:11px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase;">Email</div>
              <a href="mailto:${escapeHtml(email)}" style="color:#dc2626; font-size:16px; font-weight:700; text-decoration:none;">${escapeHtml(email)}</a>
            </div>
            <div style="padding:15px 16px; border:1px solid #f1f5f9; border-radius:14px; background:#fbfdff;">
              <div style="margin-bottom:5px; color:#64748b; font-size:11px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase;">Submitted</div>
              <div style="color:#111827; font-size:16px; font-weight:700;">${escapeHtml(submittedAt)}</div>
            </div>
          </div>

          <div style="border:1px solid #fee2e2; border-radius:18px; background:#fff7f7; overflow:hidden;">
            <div style="padding:14px 18px; background:#fff1f1; border-bottom:1px solid #fee2e2; color:#991b1b; font-size:12px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase;">
              Message
            </div>
            <div style="padding:20px 18px; color:#1f2937; font-size:16px; line-height:1.75;">
              ${escapeHtml(message).replace(/\n/g, '<br>')}
            </div>
          </div>

          <div style="margin-top:24px; padding-top:18px; border-top:1px solid #f1f5f9; color:#94a3b8; font-size:12px; line-height:1.6;">
            Sent from the Ntivuguruzwa Philemon portfolio contact form.
          </div>
        </div>
      </div>
    </div>
  `

  let resendResponse

  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL,
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject,
        html,
        text,
      }),
    })
  } catch {
    return sendJson(response, 502, {
      message: 'Could not reach Resend. Please check your connection and try again.',
    })
  }

  if (!resendResponse.ok) {
    const error = await resendResponse.json().catch(() => null)
    return sendJson(response, 502, {
      message: error?.message || 'The message could not be sent right now.',
    })
  }

  return sendJson(response, 200, { message: 'Message sent successfully.' })
}
