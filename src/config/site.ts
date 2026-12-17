// Site-wide facts used for <meta> tags, Open Graph and schema.org structured data.
import { socials } from '../data/socials';

export const SITE = {
	url: 'https://joel-murphy.co.uk',
	name: 'Joel Murphy',
	title: 'Joel Murphy | Personal Website',
	description:
		'The personal website of Joel Murphy, a senior IT and digital leader from Cardiff. Writing on software development, DevOps, cloud, leadership and travel.',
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
	description: 'Developer, leader and lifelong learner from Cardiff, Wales, currently working at Data Integration Works.',
	worksFor: { name: 'Data Integration Works', url: 'https://dataintegrationworks.co.uk/' },
	alumniOf: { name: 'Cardiff University', url: 'https://www.cardiff.ac.uk/' },
	locality: 'Cardiff',
	region: 'Wales',
	country: 'GB',
	knowsAbout: [
		'Software development',
		'DevOps',
		'Cloud computing',
		'Microsoft Azure',
		'Kubernetes',
		'Docker',
		'PHP',
		'JavaScript',
		'IT leadership',
		'Web accessibility',
	],
	sameAs: socials.map((s) => s.href),
};
