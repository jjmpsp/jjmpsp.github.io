/**
 * Short overviews for the blog archive pages: one per year ("2019") and one per month ("2019-11").
 * Plain sentences on what I was writing about then, and the context behind it.
 * A year or month without an entry falls back to the functions at the bottom.
 */
export const yearDescriptions: Record<string, string> = {
	'2013':
		'The year the blog began, while I was still a student in Cardiff. It covers my first steps towards structured JavaScript with Backbone.js, and two events that shaped how I think about building things: a startup weekend at Launch48 and mentoring young developers at Young Rewired State.',
	'2014':
		'A year of learning web development in public. I moved from CodeIgniter to Laravel and from Grunt to Gulp, wrote about the security flaws I kept seeing in websites, and learned some hard lessons about losing work and building side projects.',
	'2015':
		'A mixed year, from AngularJS data binding and front-end package managers to a joke Chrome extension and Snapchat\'s Snapcodes. It ends with the PHP 7 upgrade, a migration that broke plenty but made everything noticeably faster.',
	'2016':
		'A quiet year on the blog, with two posts about front-end tooling. One compares the Foundation and Bootstrap CSS frameworks, the other wrestles with Webpack after years of simpler Gulp builds.',
	'2017':
		'The quietest year on the blog, with a single post on why I picked Vue.js. It captures the moment front-end frameworks settled into components, and why Vue\'s HTML-like approach suited me.',
	'2018':
		'The year I moved this site from WordPress to Jekyll and looked back on whether my Computer Science degree was worth it. The posts get broader, from database migrations and PHP debugging to Kubernetes, scaling, GDPR and the ethics of automation.',
	'2019':
		'My busiest year of writing, much of it written up from problems I was solving at work. It is full of practical tutorials on Windows, Docker, PHP and website speed, plus a trip to Cloud Native London and the start of my quarterly learning objectives.',
	'2020':
		'The year containers took over my learning, from Docker basics to running apps on Kubernetes behind a Traefik reverse proxy. Quarterly learning objectives became a regular habit, and the year closes with a look at PHP 8.',
	'2021':
		'A year focused on React and its ecosystem, from Redux to testing, alongside scraping with Python and Beautiful Soup. I also wrote about knowledge management and using feedback loops to design better systems.',
	'2022':
		'A year spent in the cloud, learning AWS from core services to Lambda and serverless apps. Outside that, I made the case that modern PHP deserves a second look, and that every team needs a wiki.',
	'2023':
		'The year AI arrived in my learning plans, with goals built around the OpenAI API, prompting and using AI responsibly at work. I also switched from Puppeteer to Playwright, rolled out Snipe-IT for asset tracking and started on Terraform.',
	'2024':
		'A year of learning Rust and compiling it to WebAssembly, then measuring performance and practising system design. I also wrote about adding AI to my coding workflow and how web scraping has changed under modern bot protection.',
	'2025':
		'A year about leadership as much as technology, with learning goals on microservices, event sourcing, team management and architecture decisions. Other posts urge young people to learn the basics before relying on AI, and deal with two Windows-world headaches: PowerShell 2.0 being removed and SSIS deployments.',
};

export const monthDescriptions: Record<string, string> = {
	'2013-08':
		'The first post on the blog: moving from loose jQuery code to structured single-page apps with Backbone.js and Marionette.',
	'2013-11':
		'Two weekends of building things fast. One was a startup weekend at Launch48 Cardiff, the other was mentoring a team of young developers at Young Rewired State.',
	'2014-02':
		'Leaving CodeIgniter for Laravel, and with it the "include everything" style of PHP for a proper dependency injection container.',
	'2014-03':
		'The five website security flaws I kept running into, from SQL injection to cross-site scripting, and how to prevent each one.',
	'2014-04':
		'Why I switched my front-end builds from Grunt\'s configuration files to Gulp\'s code and streams.',
	'2014-06':
		'A near-disaster: how I recovered a lost web project from Chrome\'s cache after a git mishap, and how to avoid needing to.',
	'2014-08':
		'Lessons from my first real side project, a dashboard that pulled together Twitter, Facebook and Instagram feeds.',
	'2014-11': 'Was CoffeeScript\'s cleaner syntax worth adding a compile step to JavaScript? My verdict at the time.',
	'2015-03': 'How AngularJS\'s two-way data binding works, and why it made hand-wiring forms with jQuery feel obsolete.',
	'2015-04': 'A lighter month: a joke Chrome extension that added a beard to every face on the web.',
	'2015-05': 'Snapchat\'s new Snapcodes, the lack of an official API for them, and how to use yours on a website anyway.',
	'2015-09': 'Why the web needed its own package manager, and how Bower compared with npm for front-end libraries.',
	'2015-12': 'Upgrading a legacy application from PHP 5.6 to 7.0: everything that broke, and the speed that made it worthwhile.',
	'2016-02': 'Choosing Foundation over Bootstrap for a project, and why more control over semantic markup won out.',
	'2016-10': 'Getting to grips with Webpack\'s loaders, plugins and hot reloading after years of Gulp.',
	'2017-06': 'Why I picked Vue.js for my front-end work, and how its single-file components feel closer to HTML than React.',
	'2018-03':
		'A burst of five posts as I moved the blog to Jekyll. They cover Liquid collections, migrating MySQL to SQL Server by hand, how the tech giants scale, a PHP OpenSSL error and old-school scraping in PHP.',
	'2018-05':
		'One post asks whether a Computer Science degree is worth the money and maps out what it covers. The other explains why I moved this site from WordPress to Jekyll.',
	'2018-06': 'An argument for using individual Symfony components in PHP instead of a whole framework.',
	'2018-10':
		'Three quite different posts: the core concepts of Kubernetes, why git is not a backup, and whether GDPR\'s first year was worth it.',
	'2018-11': 'A look at how far automation should go, from smart light bulbs to people\'s jobs.',
	'2019-01': 'A love letter to my home city: ten reasons why Cardiff is the best city in the world.',
	'2019-02':
		'Four posts on the tools and platforms around me: Jekyll resources, the new emoji for 2019, choosing a backend framework and Facebook\'s influence on open source.',
	'2019-03': 'A PowerShell script that sorts backups into year and month folders automatically.',
	'2019-04': 'Exporting VS Code extensions to a new machine, and finally giving in to TypeScript after years of resisting it.',
	'2019-05':
		'The technologies I thought were most worth learning in 2019, plus a PowerShell script for pinning apps to the Windows taskbar.',
	'2019-06': 'A friendly guide to ITIL and to doing a great job on the IT service desk.',
	'2019-07': 'How to install Google Chrome on a server with no internet access, using Google\'s offline installer.',
	'2019-08': 'Why "Learn Azure in a Month of Lunches" went on my reading list, and what I hoped to learn from it.',
	'2019-09':
		'My first quarterly learning objectives, aimed at data science and machine learning, plus my plans for and review of the Cloud Native London conference.',
	'2019-10': 'Practical notes from a WCAG 2.1 accessibility workshop, organised by the needs of different users.',
	'2019-11':
		'The busiest month on the blog, with seven practical guides. They cover Windows Docker containers, SQL Server drivers for PHP, GitHub Pages environments, faster websites, Puppeteer, scope creep and getting started in software development.',
	'2020-01': 'Learning objectives for the first quarter of 2020: going beyond Docker basics and making a start on Kubernetes.',
	'2020-04': 'Learning objectives for the second quarter of 2020: moving from Docker to Kubernetes and running a local cluster.',
	'2020-05': 'A weekend hack moving a Laravel app from Docker Compose to a local Kubernetes cluster with Minikube.',
	'2020-07': 'Learning objectives for the third quarter of 2020: a CI/CD pipeline that builds, tests and deploys to Kubernetes.',
	'2020-08': 'Comparing Nginx, Traefik and HAProxy as a reverse proxy, and why I chose Traefik.',
	'2020-10': 'Learning objectives for the last quarter of 2020: running containers well in production.',
	'2020-12': 'A tour of PHP 8.0\'s new features, from attributes and the JIT compiler to constructor promotion.',
	'2021-01': 'Learning objectives for the first quarter of 2021: going beyond the basics of React, after years with Vue.',
	'2021-04': 'Learning objectives for the second quarter of 2021: state management with Redux and Redux Toolkit.',
	'2021-06': 'Why Python became my language of choice for scraping, with a Requests, Beautiful Soup and pandas pipeline.',
	'2021-07': 'Learning objectives for the third quarter of 2021: building a demo front end with React and Tailwind CSS.',
	'2021-08':
		'The books that changed how I manage knowledge, and refactoring old React class components to Hooks.',
	'2021-10': 'Learning objectives for the last quarter of 2021: testing React apps properly and fixing performance problems.',
	'2021-11': 'A practical guide to systematic thinking and using feedback loops to design better systems.',
	'2022-01': 'Learning objectives for the first quarter of 2022: going beyond the basics of AWS.',
	'2022-02': 'An experiment replacing a backend with serverless functions on Vercel and AWS Lambda.',
	'2022-04': 'Learning objectives for the second quarter of 2022: getting hands-on with AWS Lambda.',
	'2022-07': 'Learning objectives for the third quarter of 2022: a serverless demo app with API Gateway and DynamoDB.',
	'2022-09': 'A tour of modern PHP 8.1, and why the "PHP is dead" jokes are out of date.',
	'2022-10': 'Learning objectives for the last quarter of 2022: keeping serverless apps observable and affordable.',
	'2022-11': 'Why every team needs a wiki, learned the hard way after an organisational shake-up.',
	'2023-01': 'Learning objectives for the first quarter of 2023: the OpenAI API, how language models work and how to prompt them.',
	'2023-02': 'Why I switched from Puppeteer to Playwright for scraping and testing.',
	'2023-04': 'Learning objectives for the second quarter of 2023: automating everyday tasks with Python and the OpenAI API.',
	'2023-07':
		'Learning objectives built around GitHub Copilot as a pair programmer, and why we rolled out Snipe-IT for IT asset management at work.',
	'2023-10': 'Learning objectives for the last quarter of 2023: using AI responsibly at work, and how retrieval (RAG) works.',
	'2023-11': 'Getting started with Terraform on AWS and leaving manual "ClickOps" behind.',
	'2024-01': 'Learning objectives for the first quarter of 2024: learning Rust properly, starting with ownership and borrowing.',
	'2024-03': 'How Copilot and large language models changed the way I write boilerplate code.',
	'2024-04': 'Learning objectives for the second quarter of 2024: compiling Rust to WebAssembly for the browser.',
	'2024-07': 'Learning objectives for the third quarter of 2024: measuring performance with benchmarks and profilers before optimising.',
	'2024-09': 'How web scraping changed under modern bot protection, and the proxies and headers needed to avoid a 403.',
	'2024-10': 'Learning objectives for the last quarter of 2024: applying system design to a small demo app.',
	'2025-01': 'Learning objectives for the first quarter of 2025: where to draw microservice boundaries, and when not to.',
	'2025-04': 'Learning objectives for the second quarter of 2025: building a small event-sourced app.',
	'2025-06': 'A message to teenagers: learn the STEM basics before relying on AI tools.',
	'2025-07': 'Learning objectives for the third quarter of 2025: getting better at team management.',
	'2025-08':
		'Two posts from the Windows world: what to do now PowerShell 2.0 has been removed, and why SSIS packages are easier to deploy as plain files.',
	'2025-10': 'Learning objectives for the last quarter of 2025: architecture decision records and good technical decisions.',
};

export function yearDescription(year: string, count: number): string {
	return (
		yearDescriptions[year] ??
		`Everything I published in ${year}: ${count === 1 ? 'one post' : `${count} posts`} of notes, lessons and opinions from real projects.`
	);
}

export function monthDescription(year: string, month: string, monthName: string, count: number): string {
	return (
		monthDescriptions[`${year}-${month}`] ??
		`What I wrote in ${monthName} ${year}: ${count === 1 ? 'one post' : `${count} posts`} of notes and lessons from real projects.`
	);
}
