// Site-wide facts used for <meta> tags, Open Graph and schema.org structured data.
import { socials } from '../data/socials';

export const SITE = {
	url: 'https://joel-murphy.co.uk',
	name: 'Joel Murphy',
	title: 'Joel Murphy | IT Leader & Software Engineer, Cardiff',
	description:
		'Joel Murphy is a Cardiff-based IT leader and software engineer working across enterprise applications, systems integration, and software delivery.',
	locale: 'en_GB',
	language: 'en-GB',
	twitter: '@jjmpsp',
	themeColor: '#2d3035',
	// Default share image (1200×630), made by scripts/make-og-image.mjs.
	image: { src: '/static/img/og-default.png', width: 1200, height: 630, alt: 'Joel Murphy, Senior IT and Digital Leader' },
};

export const PERSON = {
	name: 'Joel Murphy',
	givenName: 'Joel',
	familyName: 'Murphy',
	jobTitle: 'Senior IT and Digital Leader',
	image: '/static/img/joel-murphy.jpg',
	description: 'Cardiff-based IT leader and software engineer with experience in enterprise applications, systems integration, IT leadership, and software engineering. Currently at Peacocks and Data Integration Works; previously NHS Wales and Dickies.',
	worksFor: [
		{ name: 'Peacocks', url: 'https://www.peacocks.co.uk/' },
		{ name: 'Data Integration Works', url: 'https://dataintegrationworks.co.uk/' },
	],
	alumniOf: { name: 'Cardiff University', url: 'https://www.cardiff.ac.uk/' },
	// Previous employers (schema.org lists these under alumniOf as organisations).
	previousEmployers: [
		{ name: 'NHS Wales Informatics Service', url: 'https://dhcw.nhs.wales/' },
		{ name: 'Dickies Workwear', url: 'https://www.dickiesworkwear.com/' },
	],
	locality: 'Cardiff',
	region: 'Wales',
	country: 'GB',
	knowsAbout: [
		'Enterprise applications',
		'Systems integration',
		'Data integration',
		'IT leadership',
		'Software engineering',
		'Cloud computing',
		'DevOps',
		'Microsoft Azure',
		'Docker',
		'Kubernetes',
		'PHP',
		'JavaScript',
		'Web accessibility',
	],
	sameAs: socials.map((s) => s.href),
};

// When the "Now" section on the home page was last checked. Change it whenever you edit that section.
export const NOW_UPDATED = new Date('2026-12-21');
