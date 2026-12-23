/**
 * A short overview for each tag page, keyed by tag slug (see `slugifyTag` in utils/urls.ts),
 * so tags that differ only by case ("Security", "security") share one entry.
 * Two or three plain sentences: what the tag covers on this site, and why it matters.
 * A tag without an entry falls back to `fallbackTagDescription`.
 */
export const tagDescriptions: Record<string, string> = {
	// Languages and runtimes
	javascript:
		'JavaScript is the language of the browser, and these posts follow how writing it changed over a decade: from jQuery and Backbone to AngularJS, Vue, React and TypeScript, plus the build tools in between. They are honest first impressions of each wave, written while the choices were still live.',
	typescript:
		'TypeScript adds static types to JavaScript, catching whole classes of bugs before the code ever runs. This is where I explain why I resisted the extra build step for years, and what finally changed my mind.',
	coffeescript:
		'CoffeeScript was a popular language that compiled to JavaScript, offering a cleaner, Python-like syntax. This post weighs whether that sugar was worth the transpilation step, a question that still applies to every compile-to-JS tool today.',
	'node-js':
		'Node.js runs JavaScript outside the browser, on servers and in command-line tools. Here it powers browser automation with Puppeteer, a good example of how one language can drive both a web page and the tools that test it.',
	php: 'PHP still runs a large share of the web, and these posts cover it from both ends: migrating legacy apps from PHP 5 to 7, debugging OpenSSL and SQL Server drivers on Windows, and the modern PHP 8 features that make it a very different language from its reputation.',
	'php-8':
		'PHP 8 was the release that brought attributes, named arguments, match expressions, constructor promotion and a JIT compiler. It is worth knowing about because it changed how everyday PHP code is written, not just how fast it runs.',
	'modern-php':
		'Modern PHP means typed properties, enums, readonly classes, Composer packages and proper tooling. This tag is about how far the language has come and why the old "PHP is dead" jokes no longer hold.',
	python: 'Python is the language I reach for when a job is mostly about data: scraping, cleaning, analysing and automating everyday tasks. Most posts here are learning goals for data science and AI scripting, plus a practical Beautiful Soup scraping guide.',
	rust: 'Rust is a systems language that guarantees memory safety without a garbage collector, through its ownership and borrowing rules. These posts track a year of learning it properly, including compiling it to WebAssembly for the browser.',
	webassembly:
		'WebAssembly (Wasm) lets code written in languages like Rust run in the browser at close to native speed. These posts explore what it is good for, and when plain JavaScript is still the better choice.',
	dotnet:
		'.NET is Microsoft\'s cross-platform framework for building web, desktop and cloud applications in C#. It appears here as one of the technologies I thought most worth learning in 2019, when .NET Core was taking off.',
	'syntactic-sugar':
		'Syntactic sugar is syntax that makes code shorter or nicer to read without adding new capabilities. This tag asks when that convenience is worth the cost of another layer between you and the code that actually runs.',
	types:
		'Type systems describe what kind of data a value can hold, letting tools catch mistakes before they reach production. Here they come up in the context of modern PHP, where union types, enums and readonly properties have made the language much stricter.',
	typing:
		'Typing here means static types in code, not keyboards: declaring what shape your data takes so the compiler can check it. It is the heart of the argument for TypeScript over plain JavaScript.',

	// Front end
	frontend:
		'Frontend development is everything that runs in the visitor\'s browser: structure, styling, state and interactivity. These posts compare the frameworks I have used over the years, from Backbone and AngularJS to Vue, React and TypeScript, and what each one taught me.',
	'web-development':
		'Web development is the site\'s biggest technical theme, covering both front end and back end: frameworks, build tools, PHP, static sites, performance, security and accessibility. The posts span more than a decade, so they double as a record of how building for the web has changed.',
	'backbone-js':
		'Backbone.js was one of the first libraries to give JavaScript apps a proper structure of models, views and collections. This post covers moving from jQuery spaghetti to Backbone, a step that set up ideas still used in frameworks today.',
	marionette:
		'Marionette sat on top of Backbone.js and took away much of its boilerplate, adding layouts, regions and application structure. It shows up here as part of the move from loose jQuery code to organised single-page apps.',
	mvc: 'MVC (model, view, controller) is a pattern for separating an app\'s data, its display and the logic that connects them. This post looks at how it was applied to JavaScript in the browser through Backbone and Marionette.',
	angularjs:
		'AngularJS was Google\'s first major front-end framework, best known for two-way data binding through ng-model. This post explains how that binding works and why it felt like magic after years of wiring up forms by hand with jQuery.',
	'vue-js':
		'Vue.js is a front-end framework built around single-file components that look a lot like plain HTML. Here I explain why it felt more natural to me than React at the time, and what makes it approachable for people coming from markup.',
	react:
		'React is Facebook\'s library for building user interfaces from components, and it has shaped front-end development for years. Posts here cover React Hooks, Redux, testing and performance, along with how Facebook\'s open source work changed the wider ecosystem.',
	redux:
		'Redux is a library for managing shared application state in a predictable way, most often alongside React. These posts cover when you actually need it and how Redux Toolkit made it far less verbose.',
	refactoring:
		'Refactoring is restructuring existing code without changing what it does, usually to make it easier to read or extend. Here it means moving class-based React components over to functional components and Hooks.',
	css: 'CSS is the language that controls how web pages look and adapt to different screens. This tag covers choosing between the big CSS frameworks of the day and what each one means for semantic, maintainable markup.',
	'responsive-design':
		'Responsive design means building one site that adapts to any screen size, from phones to wide monitors. This post compares how Foundation and Bootstrap approach it and why I picked Foundation for a project.',
	foundation:
		'Foundation is a responsive CSS framework from Zurb, an alternative to Bootstrap that gave more control over semantic markup. This post explains why I chose it over the far more popular option.',
	bootstrap:
		'Bootstrap is the most widely used CSS framework, with ready-made grids and components that make sites quick to build. It appears here in a comparison with Foundation, including the cost of every site starting to look the same.',
	accessibility:
		'Accessibility is about making sure people with disabilities can use a website, whether they rely on screen readers, keyboards or zoom. These are practical notes from WCAG 2.1 training, organised by the needs of different users.',
	wcag: 'WCAG (Web Content Accessibility Guidelines) is the international standard for accessible websites, and many organisations are legally required to meet it. This post turns version 2.1 into practical HTML and ARIA tips.',
	ux: 'User experience (UX) is how easy and pleasant a product is to use. Here it is approached through accessibility, because a site that works for everyone is usually better for everyone.',

	// Build tools and tooling
	tooling:
		'Developer tooling is the set of task runners, package managers, bundlers, editors and test tools that sit around the code itself. These posts compare the options as they appeared, from Grunt and Bower to Webpack, VS Code and Playwright.',
	'build-tools':
		'Build tools automate the repetitive steps between writing code and shipping it: compiling, minifying, bundling and reloading. This post captures the shift from configuration-heavy Grunt to code-driven Gulp.',
	grunt:
		'Grunt was one of the first popular JavaScript task runners, driven by large configuration files. It appears here as the tool I moved away from, and why.',
	gulp: 'Gulp is a JavaScript task runner that uses code and streams rather than configuration to build front-end assets. This post explains why that approach won me over from Grunt.',
	webpack:
		'Webpack bundles JavaScript, CSS and images into files a browser can load efficiently, using loaders and plugins. This post is an honest account of its learning curve after years of simpler Gulp builds.',
	bundling:
		'Bundling combines many source files and their dependencies into a few optimised files for the browser. It matters because how code is bundled has a direct effect on how fast a site loads.',
	bower:
		'Bower was a package manager built just for front-end libraries, before npm took over that job. This post looks at why the web needed dedicated dependency management at all.',
	npm: 'npm is the package manager for JavaScript and Node.js, and today it handles both server and browser dependencies. It appears here in a comparison with Bower from the time when that was still an open question.',
	dependencies:
		'Dependencies are the third-party libraries a project relies on. Managing them well, with versions pinned and updates tracked, is one of the quiet foundations of a maintainable codebase.',
	composer:
		'Composer is PHP\'s dependency manager, and it made it practical to pull in individual libraries instead of whole frameworks. Here it is the tool that makes using standalone Symfony components easy.',
	'vs-code':
		'Visual Studio Code is Microsoft\'s free, extensible code editor. This is a quick tip for exporting your list of extensions and reinstalling them on another machine from the command line.',
	plugins:
		'Plugins and extensions add features to a tool without changing its core. This tag covers keeping your VS Code extensions portable between machines.',

	// Frameworks
	frameworks:
		'Frameworks give you a ready-made structure for building an application, at the cost of some flexibility. These posts compare frameworks on both sides of the stack, from CodeIgniter and Laravel to AngularJS and Vue, and what to look for when choosing one.',
	laravel:
		'Laravel is a popular PHP framework known for its expressive syntax, dependency injection container and rich ecosystem. Posts here cover moving to it from CodeIgniter, and running Laravel-based tools like Snipe-IT in production.',
	codeigniter:
		'CodeIgniter was a lightweight PHP framework that was popular in the early 2010s. This post explains why I moved on from it to Laravel and a more modern way of structuring PHP apps.',
	symfony:
		'Symfony is a PHP framework made of reusable, standalone components that many other projects, including Laravel, are built on. This post argues for using just the parts you need instead of the whole framework.',
	backend:
		'The back end is the server side of an application: the code, databases and APIs that users never see. These posts cover choosing a backend framework, moving between PHP frameworks and replacing a server entirely with serverless functions.',

	// Databases
	database:
		'Databases store and organise an application\'s data, and moving between them is rarely as simple as it looks. This post covers migrating from MySQL to Microsoft SQL Server by hand.',
	mysql:
		'MySQL is a widely used open source relational database and the default for much of the PHP world. It appears here as the starting point of a manual migration to SQL Server.',
	mssql:
		'MSSQL is short for Microsoft SQL Server, the relational database common in enterprise and Windows environments. This post covers the syntax differences that catch people out when moving to it from MySQL.',
	'sql-server':
		'Microsoft SQL Server is a relational database widely used in enterprise environments, especially alongside Windows. Posts here cover migrating to it from MySQL, connecting to it from PHP on Apache and deploying SSIS packages.',
	ssis: 'SSIS (SQL Server Integration Services) is Microsoft\'s tool for moving and transforming data between systems. This post is about the pain of deploying packages into msdb, and why plain files on a share can be simpler.',

	// Static sites
	jekyll:
		'Jekyll is a static site generator that turns Markdown and Liquid templates into a plain HTML website. These posts cover why I moved my site from WordPress to Jekyll, looping over collections in Liquid and the best resources for learning it.',
	liquid:
		'Liquid is the templating language used by Jekyll and Shopify to pull content into pages. These posts include practical examples, like iterating over every collection on a site.',
	'static-site-generators':
		'Static site generators build a website as plain HTML files ahead of time instead of on every request. That makes sites faster, cheaper to host and harder to hack, which is why I moved this site to one.',
	wordpress:
		'WordPress is the world\'s most popular content management system. It appears here as the platform I left behind for a static site, and the trade-offs that made me do it.',
	'github-pages':
		'GitHub Pages hosts static websites straight from a GitHub repository for free. This tutorial shows how to run separate staging and production environments for a Pages site.',

	// Infrastructure and operations
	devops:
		'DevOps brings development and operations together so software can be built, tested and released quickly and reliably. Posts here cover Docker, Kubernetes, reverse proxies, Terraform and CI/CD, much of it learned by building and breaking things at home.',
	docker:
		'Docker packages an application and everything it needs into a container that runs the same way anywhere. These posts cover building Windows containers, moving beyond Docker Compose and the learning goals that took me from Docker into Kubernetes.',
	containers:
		'Containers bundle an application with its dependencies so it runs identically on a laptop, a server or in the cloud. This tag covers both building them with Docker and running them at scale with Kubernetes.',
	kubernetes:
		'Kubernetes is the standard platform for running containers at scale, handling scheduling, scaling and recovery for you. Posts here explain its core concepts, a hands-on move from Docker Compose and my notes from Cloud Native London.',
	k8s: 'K8s is the common shorthand for Kubernetes. Posts with this tag are my 2020 learning goals, which took me from Docker basics to running and deploying apps on a cluster.',
	orchestration:
		'Container orchestration is the automation of deploying, scaling and healing containers across many machines. This post explains how Kubernetes does it with nodes, pods, deployments and services.',
	infrastructure:
		'Infrastructure is the servers, networks and platforms that applications run on. These posts cover how large companies scale, how Kubernetes works and how to choose a reverse proxy for your own setup.',
	nginx:
		'Nginx is a fast, widely used web server and reverse proxy. It appears here in a comparison with Traefik and HAProxy for routing traffic to containerised apps.',
	traefik:
		'Traefik is a reverse proxy designed for containers, discovering services automatically from Docker or Kubernetes. This post explains why I chose it over Nginx and HAProxy for my own infrastructure.',
	apache:
		'Apache is one of the longest-running web servers and is still common on Windows and shared hosting. This tutorial covers installing Microsoft\'s SQL Server drivers for PHP on Apache.',
	terraform:
		'Terraform lets you describe cloud infrastructure in code, so servers and services can be created, reviewed and rebuilt reliably. This post covers getting started with it on AWS and leaving manual "ClickOps" behind.',
	'ci-cd':
		'CI/CD (continuous integration and continuous delivery) automatically builds, tests and deploys code whenever it changes. Here it is used to run separate staging and production environments for a GitHub Pages site.',
	deployment:
		'Deployment is the step of getting finished code or packages onto the servers where they will run. This post covers the specific headaches of deploying SSIS packages and a simpler way to do it.',
	sysadmin:
		'System administration is the day-to-day work of keeping servers and desktops configured, updated and running. These posts cover PowerShell scripts for Windows admins and what to do now PowerShell 2.0 has been removed.',
	'cloud-native':
		'Cloud native is an approach to building software around containers, microservices and automation so it can run and scale anywhere. These posts are my preparation for, and review of, the Cloud Native London conference in 2019.',

	// Cloud
	cloud:
		'Cloud computing means renting servers, storage and services on demand instead of running your own hardware. These posts touch on how cloud platforms let companies scale, and on learning Microsoft Azure.',
	aws: 'Amazon Web Services is the largest cloud platform, offering hundreds of services from virtual servers to databases. Posts here follow a year of learning AWS, from core services to Lambda, serverless apps and Terraform.',
	azure:
		'Microsoft Azure is Microsoft\'s cloud platform and a natural fit for organisations already using Windows and SQL Server. It appears here as a technology worth learning and as the subject of a book on my reading list.',
	lambda:
		'AWS Lambda runs your code in response to events without you managing any servers, charging only for the time it runs. These posts follow my 2022 learning goals, from first functions to observability and cost control.',
	serverless:
		'Serverless means running code as on-demand functions while the cloud provider handles the servers. This post shares an experiment with an image-resizing API on Vercel and Lambda, and the trade-offs I found.',

	// Architecture
	architecture:
		'Software architecture is about how the parts of a system fit together and the trade-offs behind those choices. These posts cover scaling, choosing a backend, using framework components on their own, serverless and designing better systems through feedback.',
	'system-design':
		'System design is the practice of planning how a system\'s components, data and feedback loops work together before building it. This post is a practical guide to thinking about systems as a whole.',
	scalability:
		'Scalability is a system\'s ability to handle growing traffic without slowing down or falling over. This post looks at the theory behind how the tech giants serve millions or billions of users.',
	reliability:
		'Reliability is how consistently a system keeps working, even when parts of it fail. It appears here alongside scalability, as the other half of how large services stay online.',
	microservices:
		'Microservices split an application into small, independently deployable services. These posts are my 2025 learning goals, covering where to draw service boundaries and when a single app is the better choice.',
	engineering:
		'Engineering here means the discipline of building systems deliberately, with feedback, measurement and iteration. This post is about applying systematic thinking to everyday technical work.',
	performance:
		'Performance is about how fast software runs and how quickly pages load. Posts here cover the speed gains from PHP 7 and practical ways to make a website load faster.',
	optimisation:
		'Optimisation is making something faster or lighter without changing what it does. This post collects practical ways to speed up a website, from hosting and caching to images and JavaScript.',
	jit: 'A JIT (just-in-time) compiler turns code into machine instructions while the program runs, which can speed up heavy computation. This post looks at what PHP 8\'s JIT does and where it actually helps.',
	'new-features':
		'Posts tagged new features look at what a new language release adds and whether it matters day to day. Here that means PHP 8 and its attributes, JIT and constructor promotion.',
	ecosystem:
		'A language\'s ecosystem is everything around it: package managers, frameworks, tooling and community. This post argues that PHP\'s modern ecosystem is one of its biggest strengths.',

	// Scraping and automation
	scraping:
		'Web scraping is extracting data from websites automatically when there is no API to ask. These posts trace how it has changed, from PHP HTML parsers to Puppeteer, Beautiful Soup and Playwright, and on to dealing with proxies and bot protection.',
	puppeteer:
		'Puppeteer is Google\'s library for controlling Chrome from Node.js, which makes it possible to scrape and test pages built with JavaScript. This post walks through my first working script.',
	playwright:
		'Playwright is Microsoft\'s browser automation library, supporting Chromium, Firefox and WebKit with built-in auto-waiting. This post explains why I switched to it from Puppeteer for both scraping and testing.',
	beautifulsoup:
		'Beautiful Soup is a Python library for parsing HTML and pulling out the data you need. Here it is paired with Requests and pandas in a simple scraping and analysis pipeline.',
	proxies:
		'Proxies route requests through other IP addresses, which scrapers use to avoid being blocked. This post covers how proxies, headers and request patterns fit into modern scraping.',
	'bot-protection':
		'Bot protection services try to tell automated traffic from real visitors and block scrapers. This post looks at how that arms race has escalated and what it means for legitimate scraping.',
	automation:
		'Automation is getting computers to do repetitive work for you, whether that is scraping data, sorting backups or building infrastructure. These posts cover practical scripts and tools, and a look at how far automation should go.',
	powershell:
		'PowerShell is Microsoft\'s scripting language and shell for automating Windows administration. Posts here include scripts for organising backups and pinning apps to the taskbar, and what the removal of PowerShell 2.0 means.',
	testing:
		'Testing is how you prove code works and keeps working as it changes. This tag covers browser-based testing with Playwright, where the same tools that scrape pages can also check them.',

	// Windows
	windows:
		'Windows is still the operating system behind most workplaces, and these posts are practical fixes for running it: PowerShell scripts, Docker containers on Windows, SQL Server drivers for PHP and installing Chrome on offline machines. Most come from real problems at work.',
	'google-chrome':
		'Google Chrome is the world\'s most used web browser. Posts here range from a joke extension that adds beards to every face on the web to installing Chrome on a server with no internet access.',
	offline:
		'Some machines, like locked-down servers, have no internet access but still need software installed. This post shows where to find Chrome\'s official offline installer and how to use it.',

	// Security and privacy
	security:
		'Security is about keeping systems and data safe from people who should not have them. Posts here cover common website flaws like SQL injection and XSS, debugging OpenSSL errors, scraping past bot defences and retiring the insecure PowerShell 2.0.',
	hacking:
		'Hacking, in the security sense, is finding and exploiting weaknesses in software. This post looks at the flaws attackers most often use against websites so you can close them first.',
	pentesting:
		'Penetration testing is deliberately attacking your own systems to find weaknesses before someone else does. This post covers the website flaws a basic pentest should always check for.',
	openssl:
		'OpenSSL is the library behind most encrypted connections and certificate handling on the web. This post explains a common PHP OpenSSL error, 02001003, and how to fix its file path problems.',
	gdpr: 'GDPR is the European data protection law that came into force in 2018. This post looks back on its first year and its effect on the everyday experience of browsing the web.',
	privacy:
		'Privacy is about who gets to collect your personal data and what they can do with it. It comes up here through GDPR and the cookie banners it brought to almost every website.',
	legal:
		'Some technology decisions are driven by law rather than engineering. This tag covers how regulations like GDPR change the way websites are built and used.',

	// Version control and backups
	git: 'Git is the version control system most developers use to track changes to code. Posts here cover recovering lost work after a git mishap, and why git on its own is not a backup.',
	'version-control':
		'Version control records every change to a project so you can see its history and roll back mistakes. This post explains why that is not the same thing as a backup.',
	backup:
		'A backup is a separate copy of your data that you can restore when something goes wrong. These posts cover recovering a lost web project and why relying on git alone is a bad idea.',
	backups:
		'Backups only help if they are organised well enough to find what you need. This post shares a PowerShell script that sorts files into year and month folders automatically.',
	recovery:
		'Data recovery is getting back work you thought was lost. This post shows how I rescued a web project from Chrome\'s cache, and how to avoid needing to.',
	'business-continuity':
		'Business continuity is making sure an organisation can keep working when people, systems or suppliers disappear. This post shows how a team wiki kept knowledge from walking out the door.',

	// Debugging and legacy
	debugging:
		'Debugging is tracking down why something is not working, often from a cryptic error message. These posts walk through real cases, from PHP OpenSSL errors to SSIS deployment failures.',
	errors:
		'Error messages are often the only clue to what went wrong, but they are not always clear. This post decodes a confusing OpenSSL error in PHP.',
	legacy:
		'Legacy technology is the older tools and code that still run in production long after newer options appear. These posts look at old-school scraping in PHP and the removal of PowerShell 2.0 from Windows.',
	'legacy-code':
		'Legacy code is existing code that is hard to change, often because it was written for older versions of a language. This post covers what broke when upgrading a legacy app from PHP 5.6 to 7.',
	migration:
		'Migrations move an application, database or website from one platform to another, and they rarely go entirely to plan. Posts here cover PHP 5 to 7, MySQL to SQL Server, and WordPress to Jekyll.',

	// APIs, data and side projects
	api: 'An API (application programming interface) lets one program talk to another. These posts cover pulling social media feeds into a dashboard and working around Snapchat\'s lack of an official Snapcode API.',
	data: 'Data is the raw material that scraping collects and analysis turns into something useful. This post covers gathering web data in Python and cleaning it up with pandas.',
	'data-science':
		'Data science uses statistics and programming to find patterns and answers in data. It appears here as part of my 2019 learning goals, starting with Python and IBM\'s courses.',
	'machine-learning':
		'Machine learning is teaching computers to make predictions from data instead of following hand-written rules. These were my first steps into it, as part of a 2019 learning plan.',
	'side-projects':
		'Side projects are things built in spare time for fun or to learn. This post shares what I learned building a social media dashboard that pulled together Twitter, Facebook and Instagram.',
	'social-media':
		'Social media platforms are where many brands and people reach their audience. This tag covers using Snapchat\'s Snapcodes to connect a website with followers on the app.',
	snapchat:
		'Snapchat is a mobile messaging app built around disappearing photos. This post looks at Snapcodes, its QR-style profile codes, and how to use yours on a website without an official API.',
	mobile:
		'Mobile covers apps and features made for phones first. This post looks at bridging the web and a mobile app through Snapchat\'s Snapcodes.',
	marketing:
		'Marketing is how businesses reach and grow an audience. This tag covers using Snapchat Snapcodes as a simple way to win followers from your website.',

	// AI
	ai: 'Artificial intelligence, especially large language models, is changing how code gets written and how people learn. Posts here cover using AI tools productively at work, and why the basics still matter for anyone starting out.',
	openai:
		'OpenAI makes the GPT models and the API many AI tools are built on. These posts are my 2023 learning goals, from prompting and how language models work to plugging the API into scripts and using AI responsibly.',
	copilot:
		'GitHub Copilot is an AI pair programmer that suggests code as you type. This post covers how it, and LLMs more widely, changed the way I write boilerplate.',
	coding:
		'Coding is the hands-on craft of writing software. This tag looks at how AI assistants are changing that craft, and where they help most.',

	// Learning and career
	learning:
		'Learning is the thread running through this whole site, with more posts than any other tag. Most are quarterly learning objectives covering everything from Docker and React to Rust and team management, alongside reading lists and advice for people starting out.',
	goals:
		'Every quarter since 2020 I have written down what I want to learn next and how I plan to learn it. Read in order, these posts show a learning path from containers and front-end frameworks through AWS, AI and Rust to architecture and leadership.',
	education:
		'Education posts look at the routes into technology, formal and otherwise. They cover what a Computer Science degree really teaches and why young people should learn the fundamentals before leaning on AI.',
	'computer-science':
		'Computer science is the study of computation, algorithms and how software works underneath. This post maps out what a three-year degree covers, with free resources to learn it yourself.',
	stem: 'STEM (science, technology, engineering and maths) is the foundation of most technical careers. This post argues that those fundamentals matter more, not less, now that AI can write code.',
	career:
		'Career posts are about building a working life in technology: what to learn, how to get started and how to do the job well. They range from degree advice and technology picks to being great at the IT service desk and keeping projects on track.',
	'career-advice':
		'Career advice for people starting out in tech. This post is aimed at teenagers, on why to learn the basics before relying on AI tools.',
	'software-development':
		'Software development is the whole process of turning an idea into working software. These posts cover how to get started and how to stop scope creep derailing a project.',
	development:
		'Development posts cover the practical side of building websites and software. They include recovering lost project files, resources for Jekyll sites and deploying SSIS packages.',
	tutorial:
		'Tutorials are step-by-step guides for solving a specific problem. These cover Windows Docker containers, SQL Server drivers for PHP, GitHub Pages environments, offline Chrome installs, faster websites and getting started with development.',
	books:
		'Books are still one of the best ways to learn a subject in depth. These posts share what is on my reading list, from Azure to knowledge management, and what I hoped to get from each.',
	'best-practices':
		'Best practices are the habits that make technical work safer and easier to maintain. Posts here cover website security, proper backups, IT service desk work and designing systems with feedback in mind.',

	// Knowledge and productivity
	productivity:
		'Productivity posts are about getting more done with less friction. They cover syncing VS Code setups, organising knowledge and using AI to skip the boilerplate.',
	'knowledge-management':
		'Knowledge management is how a person or team captures, organises and shares what it knows. These posts cover the books that shaped my approach and why every team needs a wiki.',
	pkm: 'PKM (personal knowledge management) is building your own system for capturing notes and ideas so you can find and use them later. This post covers the reading that shaped mine.',
	documentation:
		'Documentation is the written record of how things work and why. This post explains how a team wiki saved my team after an organisational shake-up.',
	teamwork:
		'Teamwork depends on people being able to share what they know. This tag covers why a shared wiki is one of the simplest ways to make that happen.',
	management:
		'Management here is about keeping a team working well, especially through change. This post covers how documentation protects a team when people leave.',
	'team-management':
		'Team management is leading people well: one-to-ones, feedback, structure and decisions. These posts are my 2025 learning goals as I moved further into leadership.',
	mentoring:
		'Mentoring is helping someone less experienced learn by doing. This post covers mentoring a team of young developers at Young Rewired State 2013.',

	// IT management
	itil: 'ITIL is a widely used framework of best practices for running IT services. This guide explains it in plain English for people working on a service desk.',
	'it-management':
		'IT management is the work of running an organisation\'s technology day to day, from service desks to hardware. These posts cover ITIL basics and replacing spreadsheets with Snipe-IT for asset tracking.',
	'service-desk':
		'The IT service desk is the first point of contact when technology goes wrong. This post is a friendly guide to ITIL and to being great at that job.',
	'project-management':
		'Project management is keeping work on time, on budget and focused on what was agreed. This post covers how to avoid scope creep in IT projects.',
	'scope-creep':
		'Scope creep is when a project slowly grows beyond what was originally agreed, eating time and budget. This post explains why it happens and seven ways to keep it under control.',

	// Open source
	'open-source':
		'Open source software is code anyone can use, study and improve. These posts look at Facebook\'s influence through projects like React and GraphQL, and at using the open source Snipe-IT for asset management.',
	oss: 'OSS is short for open source software. This post looks at how Facebook\'s open source projects reshaped modern web development.',
	facebook:
		'Facebook (now Meta) has released some of the most influential open source tools in web development. This post looks at React, GraphQL and their impact on the wider ecosystem.',
	graphql:
		'GraphQL is a query language for APIs that lets clients ask for exactly the data they need. It appears here as one of Facebook\'s most significant open source projects.',

	// Events
	hackathon:
		'Hackathons are events where teams build a working product in a very short time. This post covers Launch48 Cardiff 2013, where our team built a startup idea in a weekend.',
	startups:
		'Startups are new businesses trying to find a product people want, fast. This post covers the startup weekend format at Launch48 Cardiff.',
	entrepreneurship:
		'Entrepreneurship is turning an idea into a business. This post looks at testing that process in a single weekend at Launch48 Cardiff.',
	'young-rewired-state':
		'Young Rewired State was a UK programme that brought young programmers together to build projects with open data. This post covers mentoring Team Growify at its 2013 event.',
	conferences:
		'Conferences are a chance to hear from practitioners and catch up with where an industry is heading. This post sets out my plan for Cloud Native London 2019.',
	london:
		'London hosts many of the UK\'s biggest tech events. These posts cover my trip to Cloud Native London 2019, before and after.',

	// Hardware
	hardware:
		'Hardware projects connect code to the physical world through sensors and boards. This post covers a plant-care tool built with a Raspberry Pi and an Arduino.',
	arduino:
		'Arduino is a simple, affordable microcontroller board for reading sensors and controlling electronics. It appears here in a plant management project at Young Rewired State.',
	'raspberry-pi':
		'The Raspberry Pi is a small, cheap computer that is popular for learning and hobby projects. Here it powers a plant management tool built by young developers.',

	// Fun and lifestyle
	humour:
		'Not everything has to be serious. This is a joke post about a Chrome extension that added a beard to every face on the web.',
	fun: 'Posts tagged fun are the lighter side of the site. This one covers a silly browser extension that put beards on the internet.',
	extension:
		'Browser extensions add features to a web browser, from the useful to the ridiculous. This post covers one firmly in the second camp.',
	emoji:
		'Emoji are the small pictures we use in everyday messages, and new ones are added every year. This post looks at the 2019 set and how an emoji gets approved.',
	unicode:
		'Unicode is the standard that gives every character, including emoji, a code that works on every device. This post explains how new emoji get through the Unicode approval process.',
	apple:
		'Apple designs the iPhone and its emoji artwork, which many people see first. It appears here in a look at when new emoji reach your phone.',
	ios: 'iOS is the operating system on iPhones and iPads. This post covers when the 2019 emoji arrived on Apple devices.',
	'smart-home':
		'Smart home devices let you control lights, heating and more from your phone or voice. This post asks whether that convenience comes with hidden costs.',
	ethics:
		'Technology ethics asks whether we should build something, not just whether we can. This post weighs the upsides and downsides of automating more of everyday life.',
	future:
		'Posts about the future look at where technology is heading and what it could mean for jobs and daily life. This one focuses on automation.',
	cardiff:
		'Cardiff is the capital of Wales and my home city. These posts cover why I think it is a great place to live, and the Launch48 hackathon held there in 2013.',
	wales:
		'Wales is a small country with a big personality, and home to this site. This post makes the case for its capital, Cardiff.',
	travel:
		'Travel posts on the blog are about places I know well. For trips further afield, see the travel section of this site.',
	lifestyle:
		'Lifestyle posts step away from technology to talk about places and everyday life. This one is all about living in Cardiff.',
};

/** Overview for a tag with no written description. */
export function fallbackTagDescription(tag: string, count: number): string {
	const posts = count === 1 ? 'one post' : `${count} posts`;
	return `Everything I've written about ${tag}: ${posts} of notes, lessons and opinions from real projects.`;
}

export function tagDescription(slug: string, tag: string, count: number): string {
	return tagDescriptions[slug] ?? fallbackTagDescription(tag, count);
}
