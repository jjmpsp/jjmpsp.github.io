# Contact form Worker

Receives the website's contact form and emails it to you through [Resend](https://resend.com).
Your email address is stored as a Worker secret, never in the site or this repository.

Spam protection: a hidden honeypot field, a minimum fill time (3 seconds), an origin
allow-list, length limits, and optionally [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/).

## One-time setup

1. **Resend.** Create a free account, add and verify the domain `joel-murphy.co.uk`
   (it gives you DNS records to add), and create an API key with "Sending access".
   The sender in `wrangler.toml` (`FROM_EMAIL`) must be on that verified domain.
2. **Cloudflare.** Create a free account, then from this folder:

   ```sh
   npm install
   npx wrangler login
   npx wrangler secret put RESEND_API_KEY   # paste the Resend key
   npx wrangler secret put TO_EMAIL         # the inbox that should receive messages
   npx wrangler deploy
   ```

   `deploy` prints the Worker's URL, such as `https://joel-murphy-contact.<account>.workers.dev`.
3. **GitHub.** In the repository's Settings → Secrets and variables → Actions → Variables,
   add `CONTACT_ENDPOINT` with that URL. The next deploy turns the form on.

### Optional: Turnstile

If spam gets through, add a Turnstile widget in the Cloudflare dashboard for `joel-murphy.co.uk`, then:

- `npx wrangler secret put TURNSTILE_SECRET` (the widget's secret key), and
- add a GitHub repository variable `TURNSTILE_SITE_KEY` (the site key).

## Local testing

```sh
cp .dev.vars.example .dev.vars   # DRY_RUN=true: logs the email instead of sending it
npm run dev                      # http://127.0.0.1:8787
```

Then run the site with the endpoint set, e.g. in PowerShell:
`$env:PUBLIC_CONTACT_ENDPOINT='http://127.0.0.1:8787'; npm run dev` from the repository root.
