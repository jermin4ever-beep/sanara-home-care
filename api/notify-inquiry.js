import { createHash, timingSafeEqual } from 'node:crypto';

// Called by a Supabase Database Webhook after each INSERT on public.care_inquiries.
// Setup steps are in README.md under "Care inquiry email notifications".

const RECIPIENT = 'care@sanarahomecare.com';
const DEFAULT_FROM = 'Sanara Care Concierge & Counseling <notifications@sanarahomecare.com>';
const SECRET_HEADER = 'x-webhook-secret';
const RESEND_URL = 'https://api.resend.com/emails';
const NOT_PROVIDED = 'Not provided';

const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

function toText(value) {
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

function digest(value) {
  return createHash('sha256').update(value).digest();
}

function isAuthorized(request, secret) {
  const provided = request.headers.get(SECRET_HEADER);
  if (!provided) return false;
  return timingSafeEqual(digest(provided), digest(secret));
}

function validEmail(value) {
  if (typeof value !== 'string') return null;
  const email = value.trim();
  if (!email || email.length > 254) return null;

  const parts = email.split('@');
  if (parts.length !== 2) return null;
  const [local, domain] = parts;

  const localPattern = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
  const domainPattern = /^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;
  if (local.length > 64 || !localPattern.test(local) || !domainPattern.test(domain)) {
    return null;
  }
  return email;
}

function serviceList(services) {
  const list = Array.isArray(services) ? services : [services];
  return list.map(toText).filter(Boolean);
}

function multilineHtml(value) {
  return escapeHtml(value).replace(/\r\n|\r|\n/g, '<br>');
}

function row(label, valueHtml) {
  return `<tr>
  <td style="padding:12px 16px;width:150px;vertical-align:top;border-top:1px solid #E6E3DF;font-size:14px;font-weight:bold;color:#26313F;">${label}</td>
  <td style="padding:12px 16px;vertical-align:top;border-top:1px solid #E6E3DF;font-size:15px;line-height:1.5;color:#4A5563;">${valueHtml}</td>
</tr>`;
}

function buildEmail(record) {
  const name = toText(record.name) || NOT_PROVIDED;
  const phone = toText(record.phone) || NOT_PROVIDED;
  const email = toText(record.email) || NOT_PROVIDED;
  const schedule = toText(record.preferred_schedule) || NOT_PROVIDED;
  const message = toText(record.message) || NOT_PROVIDED;
  const services = serviceList(record.services);
  const replyTo = validEmail(record.email);

  const servicesHtml = services.length
    ? `<ul style="margin:0;padding-left:18px;">${services.map((service) => `<li>${escapeHtml(service)}</li>`).join('')}</ul>`
    : NOT_PROVIDED;

  const footer = replyTo
    ? 'Reply to this email to respond directly to the client.'
    : 'No valid email address was provided. Please follow up by phone.';

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px 12px;background:#F9F8F6;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E6E3DF;">
<tr><td style="padding:20px 24px;background:#26313F;color:#FFFFFF;font-size:18px;font-weight:bold;">Sanara Care Concierge &amp; Counseling</td></tr>
<tr><td style="padding:24px 24px 12px;font-size:20px;font-weight:bold;color:#26313F;">New care inquiry</td></tr>
<tr><td style="padding:0 8px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row('Name', escapeHtml(name))}
${row('Phone', escapeHtml(phone))}
${row('Email', escapeHtml(email))}
${row('Services', servicesHtml)}
${row('Preferred schedule', multilineHtml(schedule))}
${row('Message', multilineHtml(message))}
</table>
</td></tr>
<tr><td style="padding:14px 24px;background:#F6DFCE;font-size:13px;color:#26313F;">${footer}</td></tr>
</table>
</body>
</html>`;

  const text = [
    'New care inquiry',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Services: ${services.length ? services.join(', ') : NOT_PROVIDED}`,
    `Preferred schedule: ${schedule}`,
    `Message: ${message}`,
    '',
    footer,
  ].join('\n');

  const subjectName = name.replace(/\p{Cc}+/gu, ' ').slice(0, 80);

  return {
    subject: `New care inquiry from ${subjectName}`,
    html,
    text,
    ...(replyTo ? { reply_to: replyTo } : {}),
  };
}

function json(status, body, headers = {}) {
  return Response.json(body, { status, headers });
}

async function handleRequest(request) {
  if (request.method !== 'POST') {
    return json(405, { error: 'Method not allowed' }, { Allow: 'POST' });
  }

  const secret = process.env.INQUIRY_WEBHOOK_SECRET;
  if (!secret) {
    console.error('notify-inquiry: INQUIRY_WEBHOOK_SECRET is not set');
    return json(503, { error: 'Notification service is not configured' });
  }

  if (!isAuthorized(request, secret)) {
    return json(401, { error: 'Unauthorized' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('notify-inquiry: RESEND_API_KEY is not set');
    return json(503, { error: 'Notification service is not configured' });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json(400, { error: 'Invalid JSON body' });
  }

  const record = payload?.record;
  if (
    payload?.type !== 'INSERT' ||
    payload?.schema !== 'public' ||
    payload?.table !== 'care_inquiries' ||
    !record ||
    typeof record !== 'object' ||
    Array.isArray(record)
  ) {
    return json(400, { error: 'Expected an INSERT on public.care_inquiries' });
  }

  const headers = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  };
  if (typeof record.id === 'string' && /^[0-9a-f-]{36}$/i.test(record.id)) {
    headers['Idempotency-Key'] = `care-inquiry-${record.id}`;
  }

  const body = {
    from: process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM,
    to: [RECIPIENT],
    ...buildEmail(record),
  };

  try {
    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      console.error('notify-inquiry: Resend rejected the email', response.status, detail?.name || '');
      return json(502, { error: 'Email delivery failed' });
    }

    const result = await response.json().catch(() => ({}));
    return json(200, { ok: true, id: result?.id ?? null });
  } catch (error) {
    console.error('notify-inquiry: Resend request failed', error?.name || 'Error');
    return json(502, { error: 'Email delivery failed' });
  }
}

export default { fetch: handleRequest };
