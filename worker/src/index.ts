/**
 * Contact form endpoint for joel-murphy.co.uk.
 *
 * The site is static (GitHub Pages), so the contact form POSTs here. This Worker checks
 * the submission and emails it on through Resend (https://resend.com). The destination
 * address is a Worker secret, so it never appears in the website or in this repository.
 *
 * Secrets (wrangler secret put NAME):
 *   RESEND_API_KEY    Resend API key
 *   TO_EMAIL          where messages are delivered
 *   TURNSTILE_SECRET  optional; when set, a Cloudflare Turnstile token is required
 * Vars (wrangler.toml):
 *   FROM_EMAIL        sender on a domain verified in Resend, e.g. "Website <contact-form@joel-murphy.co.uk>"
 *   ALLOWED_ORIGINS   comma-separated origins allowed to post, e.g. "https://joel-murphy.co.uk"
 */

export interface Env {
	RESEND_API_KEY: string;
	TO_EMAIL: string;
	FROM_EMAIL: string;
	ALLOWED_ORIGINS: string;
	TURNSTILE_SECRET?: string;
	/** Set to "true" in local development to log the email instead of sending it. */
	DRY_RUN?: string;
}

interface Submission {
	name: string;
	email: string;
	subject: string;
	message: string;
	/** Honeypot: a hidden field that people leave empty and bots fill in. */
	website: string;
	/** When the form was rendered (ms since epoch). Submissions faster than this are bots. */
	started: number;
	turnstileToken: string;
}

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };
const MIN_FILL_MS = 3000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const origin = request.headers.get('Origin') ?? '';
		const allowed = env.ALLOWED_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean);
		const cors = allowed.includes(origin)
			? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' }
			: undefined;

		if (request.method === 'OPTIONS') {
			if (!cors) return new Response(null, { status: 403 });
			return new Response(null, {
				status: 204,
				headers: { ...cors, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' },
			});
		}

		const reply = (status: number, body: { ok: boolean; error?: string }) =>
			new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...cors } });

		if (request.method !== 'POST') return reply(405, { ok: false, error: 'Method not allowed.' });
		if (!cors) return reply(403, { ok: false, error: 'This origin may not use the contact form.' });

		let sub: Submission;
		try {
			sub = await readSubmission(request);
		} catch {
			return reply(400, { ok: false, error: 'Could not read the form.' });
		}

		// Bots: report success so they move on, but send nothing.
		if (sub.website || (sub.started && Date.now() - sub.started < MIN_FILL_MS)) {
			return reply(200, { ok: true });
		}

		const problem = validate(sub);
		if (problem) return reply(422, { ok: false, error: problem });

		if (env.TURNSTILE_SECRET) {
			const human = await verifyTurnstile(env.TURNSTILE_SECRET, sub.turnstileToken, request.headers.get('CF-Connecting-IP'));
			if (!human) return reply(422, { ok: false, error: 'Please complete the spam check and try again.' });
		}

		const email = {
			from: env.FROM_EMAIL,
			to: [env.TO_EMAIL],
			reply_to: `${sub.name} <${sub.email}>`,
			subject: `[Website] ${sub.subject || `Message from ${sub.name}`}`,
			text: [
				`Name: ${sub.name}`,
				`Email: ${sub.email}`,
				...(sub.subject ? [`Subject: ${sub.subject}`] : []),
				'',
				sub.message,
				'',
				'--',
				`Sent from the contact form on ${origin}`,
			].join('\n'),
		};

		if (env.DRY_RUN === 'true') {
			console.log('DRY_RUN: would send', JSON.stringify(email, null, 2));
			return reply(200, { ok: true });
		}

		const res = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
			body: JSON.stringify(email),
		});
		if (!res.ok) {
			console.error('Resend error', res.status, await res.text());
			return reply(502, { ok: false, error: 'Sorry, your message could not be sent right now. Please try again later.' });
		}
		return reply(200, { ok: true });
	},
};

async function readSubmission(request: Request): Promise<Submission> {
	const type = request.headers.get('Content-Type') ?? '';
	const data: Record<string, unknown> = type.includes('application/json')
		? await request.json()
		: Object.fromEntries(await request.formData());
	const str = (key: string) => (typeof data[key] === 'string' ? (data[key] as string).trim() : '');
	return {
		name: str('name'),
		email: str('email'),
		subject: str('subject').replace(/[\r\n]+/g, ' '),
		message: str('message'),
		website: str('website'),
		started: Number(str('started')) || 0,
		turnstileToken: str('cf-turnstile-response'),
	};
}

function validate(s: Submission): string | undefined {
	if (!s.name) return 'Please enter your name.';
	if (!EMAIL_RE.test(s.email)) return 'Please enter a valid email address.';
	if (s.message.length < 10) return 'Please write a slightly longer message.';
	for (const [field, max] of Object.entries(LIMITS)) {
		if (s[field as keyof typeof LIMITS].length > max) return `The ${field} is too long (maximum ${max} characters).`;
	}
	if (/[\r\n<>]/.test(s.name)) return 'Please enter a valid name.';
	return undefined;
}

async function verifyTurnstile(secret: string, token: string, ip: string | null): Promise<boolean> {
	if (!token) return false;
	const body = new FormData();
	body.append('secret', secret);
	body.append('response', token);
	if (ip) body.append('remoteip', ip);
	const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
	const result = (await res.json()) as { success: boolean };
	return result.success === true;
}
