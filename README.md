# Sanara Care Concierge & Counseling

## Care inquiry email notifications

Each new row in `public.care_inquiries` can trigger a Supabase Database Webhook that calls `api/notify-inquiry.js`. That Vercel function emails the inquiry to `care@sanarahomecare.com` through Resend. When the client gave a valid email address, it is used as the Reply-To.

### Environment variables

| Variable | Where | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | Vercel | Resend API key with sending access |
| `INQUIRY_WEBHOOK_SECRET` | Vercel | A long random secret you generate |
| `RESEND_FROM_EMAIL` | Vercel (optional) | Sender address on a domain verified in Resend. Defaults to `Sanara Care Concierge & Counseling <notifications@sanarahomecare.com>` |
| `x-webhook-secret` header | Supabase Database Webhook | The same value as `INQUIRY_WEBHOOK_SECRET` |

Supabase needs no environment variables for this. The shared secret is stored only as that webhook header.

### Verify the Resend sender domain

1. In Resend, open **Domains** and add `sanarahomecare.com`.
2. At the DNS provider for `sanarahomecare.com` (Namecheap: **Domain List → Manage → Advanced DNS**), add every record Resend lists on that domain's **Records** tab (DKIM and SPF). Keep the existing Google Workspace MX records that deliver mail to the `care@` inbox.
3. Click **Verify DNS Records** and wait until the domain shows **Verified**.
4. In Resend, open **API Keys** and create a key with **Sending access**.

To send from a subdomain such as `mail.sanarahomecare.com`, verify that subdomain in Resend and set `RESEND_FROM_EMAIL` to an address on it.

### Configure Vercel

1. In the `sanara-home-care` Vercel project, open **Settings → Environment Variables** and add the variables above for **Production**.
2. Deploy `main` to production after saving them. Environment variables apply only to new deployments.

### Create the Supabase Database Webhook

1. In the Sanara Supabase project, open **Integrations → Database Webhooks** and enable it if prompted.
2. Open the **Webhooks** tab and create a new webhook.
3. Name it `notify_care_inquiry`, select the `public.care_inquiries` table, and check only **Insert**.
4. Set **Type of webhook** to **HTTP Request**, method **POST**, and URL `https://www.sanarahomecare.com/api/notify-inquiry`. Use the `www` address because the bare domain redirects.
5. Set the timeout to `10000` ms.
6. Under **HTTP Headers**, keep `Content-Type: application/json` and add `x-webhook-secret` with the value of `INQUIRY_WEBHOOK_SECRET`.
7. Save the webhook.

Webhook responses are logged in `net._http_response` in the Supabase SQL editor.

### Test

`npm test` runs the handler against a mocked Resend call and sends no email.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
