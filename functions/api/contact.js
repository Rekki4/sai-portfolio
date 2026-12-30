/**
 * Cloudflare Pages Function — /api/contact
 *
 * Secure server-side email delivery for Sai Suman Dey's portfolio contact form
 * using the Resend API (free tier: 3,000 emails/month, zero frontend secrets).
 *
 * Required Cloudflare Pages Environment Variables (set as Encrypted Secrets):
 *   - RESEND_API_KEY       : Your Resend API key (starts with re_...)
 *   - CONTACT_TO_EMAIL     : Recipient inbox (e.g., saisumandey@outlook.com)
 *   - CONTACT_FROM_EMAIL   : Verified sender (e.g., "Portfolio <onboarding@resend.dev>"
 *                            for testing to your own verified Resend email, or a
 *                            verified custom domain sender later)
 *
 * Optional Environment Variable:
 *   - ALLOWED_ORIGIN       : Exact site origin (e.g., https://saisumandey.pages.dev)
 *
 * To activate on the frontend, set `contactForm.endpoint: "/api/contact"`
 * in public/assets/js/site-config.js after adding your secrets in Cloudflare.
 */

const MAX_BODY_BYTES = 16384; // 16 KB
const EMAIL_REGEX = /^[^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\]{2,}$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function stripControls(value, maxLen) {
  return String(value ?? "")
    .replace(/[\r\n\t\x00-\x1F\x7F]+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function cleanMessage(value, maxLen) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim()
    .slice(0, maxLen);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function onRequestPost(context) {
  const { request, env } = context;

  // Reject cross-origin requests if Origin header does not match this host / ALLOWED_ORIGIN
  const origin = request.headers.get("Origin");
  if (origin) {
    const reqUrl = new URL(request.url);
    const allowed = [reqUrl.origin];
    if (env.ALLOWED_ORIGIN) {
      allowed.push(String(env.ALLOWED_ORIGIN).replace(/\/+$/, ""));
    }
    if (!allowed.includes(origin)) {
      return json({ ok: false, error: "Forbidden origin." }, 403);
    }
  }

  // Require JSON body
  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json({ ok: false, error: "Invalid content type." }, 415);
  }

  // Ensure server secrets are configured (never expose details)
  const apiKey = env.RESEND_API_KEY;
  const toEmail = env.CONTACT_TO_EMAIL;
  const fromEmail = env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return json(
      { ok: false, error: "Email delivery is not configured yet. Please email directly." },
      503
    );
  }

  // Read and enforce size limit
  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return json({ ok: false, error: "Unable to read request body." }, 400);
  }
  if (rawBody.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request payload too large." }, 413);
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, error: "Malformed JSON payload." }, 400);
  }

  if (!payload || typeof payload !== "object") {
    return json({ ok: false, error: "Invalid request payload." }, 400);
  }

  // Honeypot spam trap — pretend ok so bots don't retry
  if (String(payload.website ?? "").trim() !== "") {
    return json({ ok: true }, 200);
  }

  const name = stripControls(payload.name, 100);
  const email = stripControls(payload.email, 160);
  const subject = stripControls(payload.subject, 140);
  const message = cleanMessage(payload.message, 4000);

  if (name.length < 2) {
    return json({ ok: false, error: "Please enter your name (at least 2 characters)." }, 400);
  }
  if (!EMAIL_REGEX.test(email)) {
    return json({ ok: false, error: "Please enter a valid email address." }, 400);
  }
  if (subject.length < 3) {
    return json({ ok: false, error: "Please enter a subject (at least 3 characters)." }, 400);
  }
  if (message.length < 10) {
    return json({ ok: false, error: "Please enter a message (at least 10 characters)." }, 400);
  }

  const textBody = [
    `New message from your portfolio website`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    ``,
    `Message:`,
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family:Inter,system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;color:#111;line-height:1.6;">
      <h2 style="font-size:18px;margin:0 0 12px;">New Portfolio Contact Message</h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:14px;">
        <tr><td style="padding:6px 0;color:#666;width:88px;"><strong>Name</strong></td><td style="padding:6px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:6px 0;color:#666;"><strong>Email</strong></td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:6px 0;color:#666;"><strong>Subject</strong></td><td style="padding:6px 0;">${escapeHtml(subject)}</td></tr>
      </table>
      <div style="padding:14px 16px;border:1px solid #e4e4e7;border-radius:8px;background:#fafafa;white-space:pre-wrap;font-size:14px;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const errorDetails = await res.text();
      console.error("Resend API Error:", res.status, errorDetails);

      return json(
        { ok: false, error: "Could not deliver message right now. Please email directly." },
        502
      );
    }

    return json({ ok: true, message: "Your message has been delivered." }, 200);
  } catch {
    return json(
      { ok: false, error: "Email service temporarily unavailable. Please email directly." },
      502
    );
  }
}

export async function onRequest() {
  return json({ ok: false, error: "Method not allowed." }, 405);
}
