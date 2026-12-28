import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import handler from '../api/notify-inquiry.js';

const SECRET = 'test-webhook-secret';
const ENV_KEYS = ['INQUIRY_WEBHOOK_SECRET', 'RESEND_API_KEY', 'RESEND_FROM_EMAIL'];
const originalFetch = globalThis.fetch;
const originalEnv = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));

let calls;

const baseRecord = {
  id: '3f2b8c1e-6a4d-4e2f-9b7a-1c5d8e0f2a34',
  name: 'Jane Smith',
  phone: '(860) 555-0199',
  email: 'jane@example.com',
  services: ['Nursing & Health Education', 'Mental Health Counseling'],
  preferred_schedule: 'Weekday mornings',
  message: 'Care for: My Parent\nTown / ZIP: Windsor',
  created_at: '2026-12-27T23:00:00Z',
};

function webhook(record = baseRecord, { secret = SECRET, method = 'POST', payload } = {}) {
  const headers = { 'content-type': 'application/json' };
  if (secret !== null) headers['x-webhook-secret'] = secret;
  const body = payload ?? {
    type: 'INSERT',
    table: 'care_inquiries',
    schema: 'public',
    record,
    old_record: null,
  };
  return new Request('https://www.sanarahomecare.com/api/notify-inquiry', {
    method,
    headers,
    body: method === 'GET' ? undefined : JSON.stringify(body),
  });
}

function sentEmail() {
  assert.equal(calls.length, 1);
  return JSON.parse(calls[0].init.body);
}

beforeEach(() => {
  calls = [];
  process.env.INQUIRY_WEBHOOK_SECRET = SECRET;
  process.env.RESEND_API_KEY = 're_test_key';
  delete process.env.RESEND_FROM_EMAIL;
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return Response.json({ id: 'email_123' });
  };
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const key of ENV_KEYS) {
    if (originalEnv[key] === undefined) delete process.env[key];
    else process.env[key] = originalEnv[key];
  }
});

test('sends the inquiry through Resend to the fixed recipient', async () => {
  const response = await handler.fetch(webhook({ ...baseRecord, to: 'attacker@example.com' }));
  assert.equal(response.status, 200);

  const email = sentEmail();
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer re_test_key');
  assert.equal(calls[0].init.headers['Idempotency-Key'], `care-inquiry-${baseRecord.id}`);
  assert.deepEqual(email.to, ['care@sanarahomecare.com']);
  assert.equal(email.from, 'Sanara Care Concierge & Counseling <notifications@sanarahomecare.com>');
  assert.equal(email.reply_to, 'jane@example.com');
  assert.equal(email.subject, 'New care inquiry from Jane Smith');

  for (const value of [
    'Jane Smith',
    '(860) 555-0199',
    'jane@example.com',
    'Nursing &amp; Health Education',
    'Mental Health Counseling',
    'Weekday mornings',
    'Care for: My Parent<br>Town / ZIP: Windsor',
  ]) {
    assert.ok(email.html.includes(value), `missing ${value}`);
  }
});

test('lists the new service options in the email', async () => {
  const response = await handler.fetch(
    webhook({ ...baseRecord, services: ['Care Coordination & Concierge', 'Intensive Support Package'] }),
  );
  assert.equal(response.status, 200);

  const email = sentEmail();
  assert.ok(email.html.includes('<li>Care Coordination &amp; Concierge</li>'));
  assert.ok(email.text.includes('Services: Care Coordination & Concierge, Intensive Support Package'));
});

test('uses RESEND_FROM_EMAIL when configured', async () => {
  process.env.RESEND_FROM_EMAIL = 'Sanara <alerts@mail.sanarahomecare.com>';
  await handler.fetch(webhook());
  assert.equal(sentEmail().from, 'Sanara <alerts@mail.sanarahomecare.com>');
});

test('omits reply_to when the email is missing or invalid', async () => {
  for (const email of [null, '', '   ', 'not-an-email', 'a@example.com, b@example.com', 'a@example.com\r\nBcc: x@example.com']) {
    calls = [];
    const response = await handler.fetch(webhook({ ...baseRecord, email }));
    assert.equal(response.status, 200);
    assert.equal('reply_to' in sentEmail(), false, `unexpected reply_to for ${email}`);
  }
});

test('escapes every user-supplied field in the HTML', async () => {
  const injected = `<img src=x onerror="alert('x')">&`;
  await handler.fetch(
    webhook({
      ...baseRecord,
      name: injected,
      phone: injected,
      email: injected,
      services: [injected],
      preferred_schedule: injected,
      message: injected,
    }),
  );
  const { html } = sentEmail();
  assert.equal(html.includes('<img'), false);
  const escaped = '&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;&amp;';
  assert.equal(html.split(escaped).length - 1, 6);
});

test('shows a placeholder for empty optional fields', async () => {
  await handler.fetch(
    webhook({ ...baseRecord, email: null, services: [], preferred_schedule: null, message: null }),
  );
  assert.equal(sentEmail().html.split('Not provided').length - 1, 4);
});

test('rejects requests without the correct secret', async () => {
  for (const secret of [null, '', 'wrong-secret']) {
    const response = await handler.fetch(webhook(baseRecord, { secret }));
    assert.equal(response.status, 401);
  }
  assert.equal(calls.length, 0);
});

test('refuses to send when server configuration is missing', async () => {
  delete process.env.INQUIRY_WEBHOOK_SECRET;
  assert.equal((await handler.fetch(webhook(baseRecord, { secret: null }))).status, 503);

  process.env.INQUIRY_WEBHOOK_SECRET = SECRET;
  delete process.env.RESEND_API_KEY;
  assert.equal((await handler.fetch(webhook())).status, 503);
  assert.equal(calls.length, 0);
});

test('accepts only POST INSERT events for public.care_inquiries', async () => {
  assert.equal((await handler.fetch(webhook(baseRecord, { method: 'GET' }))).status, 405);
  const update = { type: 'UPDATE', table: 'care_inquiries', schema: 'public', record: baseRecord };
  assert.equal((await handler.fetch(webhook(baseRecord, { payload: update }))).status, 400);
  const other = { type: 'INSERT', table: 'other', schema: 'public', record: baseRecord };
  assert.equal((await handler.fetch(webhook(baseRecord, { payload: other }))).status, 400);
  assert.equal(calls.length, 0);
});

test('reports a Resend failure as 502', async () => {
  globalThis.fetch = async () => Response.json({ name: 'validation_error' }, { status: 403 });
  assert.equal((await handler.fetch(webhook())).status, 502);
});
