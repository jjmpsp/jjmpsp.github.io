// Joel's career, for the timeline on /career.html and the homepage.
// Every fact here comes from Joel's CVs (v12, and the 2023 version for extra detail) or his own pages (portfolio, About, original blog posts).
// Dates are shown only where a page states them; `confirm` notes what still needs Joel's input
// and is never shown on the site.

export interface Role {
	org: string;
	role?: string;
	when?: string; // shown as written; leave out rather than guess
	current?: boolean; // highlights the timeline dot
	image?: { src: string; alt: string; caption?: string; width: number; height: number };
	url?: string; // a page on this site, or the organisation's site
	summary: string;
	highlights?: string[];
	confirm?: string;
}

/** Employed roles, newest first. Titles and dates follow Joel's CV (v12). */
export const roles: Role[] = [
	{
		org: 'Data Integration Works',
		role: 'Founder',
		when: 'Since March 2026',
		current: true,
		url: 'https://dataintegrationworks.co.uk/',
		summary: 'A small, independent data integration consultancy I founded in Cardiff. We connect the systems businesses already own and help them make better use of their data.',
		highlights: [
			'Systems integration across ERP, e-commerce, finance, and warehouse systems',
			'Data engineering, database consultancy, and reporting with SQL Server, SSIS, SSRS, and Power BI',
			'Business automation and managed integration services',
			'Working with retail, e-commerce, wholesale and distribution, manufacturing, logistics, and healthcare',
		],
		// Founding date: a month before the first DIW blog post (7 April 2026), as Joel asked. Role and services come from the DIW website.
	},
	{
		org: 'Peacocks',
		role: 'Enterprise Applications and Integrations Lead (internal title: DevOps Engineer)',
		when: 'Since January 2022',
		current: true,
		url: 'https://www.peacocks.co.uk/',
		summary: 'I look after the applications and integrations behind a multi-brand retailer: its stores, warehouses, and head office. My work covers the group’s other brands too: Bon Marche, Edinburgh Woollen Mill, and Ponden.',
		highlights: [
			'Responsible for 150+ enterprise applications, written in C#, VB.NET, Node, PHP, SQL Server, Java, Python, PowerShell, and VBA',
			'Led the integration work across ERP, PLM, finance, e-commerce, and CRM platforms',
			'The escalation point for business-critical incidents',
			'Delivered projects including a Click & Collect tablet app with a stock-check API, the CyberTill till system rollout, and a payroll application',
				'Built management reporting and automation with SSRS, SSIS, and Power BI, including KPI reports for around 350 stores sent out through Metro RMS',
			'Found and reduced operational and cyber risks across the IT estate, while balancing new change with live support',
		],
	},
	{
		org: 'Test, Trace, Protect (Welsh Government / NHS Wales)',
		role: 'National Team Manager',
		when: 'January – September 2021',
		summary: 'Part of the national public health response in Wales.',
		highlights: [
			'Managed delivery across a remote team of 120+ people',
			'Produced daily performance, capacity, and risk reports from a data collection platform built with Power Apps and Power BI',
			'Wrote standard operating procedures and training that were adopted nationally',
		],
	},
	{
		org: 'NHS Wales Informatics Service',
		role: 'Senior Software Developer and Platform Engineer, Learning@Wales',
		when: 'February 2019 – March 2020',
		url: '/portfolio/learning-at-wales.html',
		summary: 'Led Learning@Wales, the Moodle-based e-learning platform used across NHS Wales by around 500,000 people.',
		highlights: [
			'Responsible for the platform’s reliability, automation, and reporting',
				'Also worked as its system administrator and infrastructure design architect',
				'Supported 500,000+ users by phone, video, and tickets',
			'Made security improvements to the PHP hosting environment',
			'Reported on how the platform was used, so its management board could make informed decisions',
			'Built Windows Docker containers to recreate parts of the infrastructure locally',
		],
	},
	{
		org: 'Dickies Workwear (VF Corporation)',
		role: 'Lead Developer',
		when: 'July 2016 – May 2018',
		url: '/portfolio/dickies-workwear.html',
		summary: 'Led development at the global workwear brand, based in Bristol.',
		highlights: [
			'Looked after 13 Dickies e-commerce websites',
			'Led the design and delivery of a service-driven PHP 7 framework built on Slim, which powers sites generating £4M+ a year',
				'Set the PHP coding standards, and troubleshot issues across the sites',
			'Led a team of mid-level and senior developers, and interviewed new candidates',
			'Migrated legacy platforms, and cleansed, migrated and normalised 14 years of e-commerce data',
		],
	},
];

/** Client, contract and founder work. Dates aren't reliable on the source pages, so none are shown. */
export const otherWork: Role[] = [
	{
		org: 'IT contractor',
		role: 'Contract work between permanent roles',
		summary: 'WordPress and Laravel sites, database migrations, and work with Power Apps, Power BI, PowerShell, and Python.',
	},
	{
		org: 'Unilink Technology Services',
		role: 'GDPR consultancy',
		url: '/portfolio/unilink-technology-services.html',
		summary: 'Advised a prison communications company on making its Python websites and background processes GDPR compliant: audited infrastructure, data flows, and data handling, and wrote a contingency plan for a data breach.',
		confirm: 'Dates (the portfolio entry repeats a placeholder date).',
	},
	{
		org: 'Nott Development Studios',
		role: 'Co-founder, developer, and server administrator',
		url: '/portfolio/nott-development-studios.html',
		summary: 'Co-founded a development studio. Most of my time went on working out requirements with clients and building the right solution for them.',
		confirm: 'Dates (the portfolio entry repeats a placeholder date).',
	},
	{
		org: 'Box UK',
		role: 'Part-time developer',
		url: '/portfolio/box-uk.html',
		summary: 'Found and made improvements to the company’s WordPress site, including changes that helped its SEO.',
		confirm: 'Dates.',
	},
	{
		org: 'Seekrs',
		role: 'Developer',
		url: '/portfolio/seekrs.html',
		summary: 'Hired to build a complete prototype of the platform.',
		confirm: 'Dates, and what the platform was for.',
	},
	{
		org: 'Promixx, Hybu Pobl Ifanc, and Dickies Life',
		role: 'Web development',
		url: '/portfolio.html',
		summary: 'Website builds for clients. The portfolio has screenshots of each.',
		confirm: 'A sentence on each: what the client needed and what you built. These pages are currently screenshots only.',
	},
];

export const education: Role[] = [
	{
		org: 'Cardiff University',
		role: 'BSc Computer Science with Business Information Systems (second class)',
		when: '2012 – 2015',
		url: 'https://www.cardiff.ac.uk/',
		summary: 'My dissertation was on virtualisation, containerisation, language runtimes, and code security. Along the way I got 100% for Web Applications coursework, took a university project to Kickstarter, and won Jisc funding for UniSaver.',
	},
	{
		org: 'Certifications',
		role: 'PRINCE2 Foundation, ITIL Foundation, Microsoft Azure Fundamentals (AZ-900), Oracle Cloud Infrastructure Architect (Associate and Professional)',
		summary: 'Also Power BI Advanced Reporting, Cyber Security Essentials, First Aid, and Fire Marshal, and earlier a Level 3 Cisco Certified technician.',
		confirm: 'Years, if you want them shown. Cisco comes from the old About page and is not on the CV: keep or drop?',
	},
	{
		org: 'Languages',
		role: 'English and Welsh',
		summary: 'Fluent in both, with Welsh to Level 5 in writing.',
	},
	{
		org: 'Ysgol Gyfun Gymraeg Glantaf',
		role: 'A-Levels',
		when: '2005 – 2012',
		url: 'http://www.glantaf.cymru/',
		summary: 'Design, Technology & Product Development; Computing; Leisure & Management Studies. I also built the school a Welsh-language web app.',
	},
];

/** Voluntary work, from the 2023 CV. Lengths are shown in place of dates, which the CV doesn't give. */
export const voluntary: Role[] = [
	{
		org: 'Hybu Pobl Ifanc',
		role: 'Volunteer (Pudsey Bear)',
		when: '2½ years',
		url: '/portfolio/hybu-pobl-ifanc.html',
		summary: 'Raised thousands of pounds for BBC Children in Need with a Welsh charity, much of it as Pudsey Bear.',
	},
	{
		org: 'Young Rewired State',
		role: 'Mentor',
		when: '6 years',
		url: '/blog/2013-11-12-young-rewired-state-growify-team.html',
		summary: 'Taught and mentored young coders.',
	},
	{
		org: 'Open source',
		role: 'Contributor',
		when: '8 years',
		url: 'https://github.com/jjmpsp',
		summary: 'Contributed code to open-source projects.',
	},
	{
		org: 'Cardiff University',
		role: 'Student rep',
		when: '2 years',
		summary: 'Represented my course mates’ views to the university.',
	},
	{
		org: 'Local businesses and communities',
		role: 'Free websites',
		when: '10 years',
		summary: 'Built websites for free for local businesses and community groups.',
	},
];

/** Dated events and community work, newest first. */
export const events: Role[] = [
	{
		org: 'Digital Accessibility Centre training',
		when: 'October 2019',
		url: '/blog/2019-10-03-wcag-accessibility-training.html',
		summary: 'WCAG accessibility training, including seeing first-hand how people with disabilities use assistive technology to navigate the web.',
	},
	{
		org: 'Cloud Native London',
		when: 'September 2019',
		url: '/blog/2019-09-29-cloud-native-london-review.html',
		summary: 'Three days on containers, Kubernetes, and cloud native practice, after getting into the Cloud Native Wales meetup in Cardiff.',
	},
	{
		org: 'Cloud Native Wales meetup',
		when: 'Spring 2019',
		url: '/blog/2019-09-22-cloud-native-london-preparation.html',
		summary: 'Found the Cloud Native Wales meetup in Cardiff, which got me into containers and cloud native, and led on to Cloud Native London.',
		image: {
			src: '/static/img/joel-cloud-native-wales.jpg',
			alt: 'An audience seated in rows watching a speaker present code on two large screens at the Cloud Native Wales meetup',
			caption: 'At the Cloud Native Wales meetup in Cardiff.',
			width: 900,
			height: 572,
		},
	},
	{
		org: 'Launch48 Cardiff',
		when: 'October 2013',
		url: '/blog/2013-11-11-launch-cardiff-hackathon.html',
		summary: 'Built a working prototype, business plan, and pitch for WannaBeASpaceman in one weekend with a team of strangers.',
	},
	{
		org: 'Young Rewired State',
		when: 'August 2013',
		url: '/blog/2013-11-12-young-rewired-state-growify-team.html',
		summary: 'My third Young Rewired State and my first as a mentor. Our team built Growify, a plant-care tool using a Raspberry Pi and an Arduino.',
	},
];
