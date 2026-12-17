// Contact form settings. The form posts to a Cloudflare Worker (see worker/README.md),
// which emails the message on, so no email address appears anywhere on the site.

/** The Worker's URL, e.g. https://joel-murphy-contact.<account>.workers.dev. Set in the deploy workflow. */
export const CONTACT_ENDPOINT: string = import.meta.env.PUBLIC_CONTACT_ENDPOINT ?? '';

/** Optional Cloudflare Turnstile site key. When set, the form shows Turnstile's spam check. */
export const TURNSTILE_SITE_KEY: string = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '';

/** With no endpoint (local development), the form only pretends to send, and says so. */
export const CONTACT_TEST_MODE = !CONTACT_ENDPOINT;
