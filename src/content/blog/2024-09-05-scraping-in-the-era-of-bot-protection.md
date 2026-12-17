---
title: "Scraping in 2024: Proxies, Headers, and Anti-Bots"
description: "The cat-and-mouse game has escalated. Here is how I avoid the 403 Forbidden."
date: "2024-09-05"
tags: ["Scraping", "Security", "Proxies", "Bot Protection"]
---

It used to be easy. Send a GET request, get HTML.

Now, everyone uses Cloudflare, Akamai, or DataDome. "403 Forbidden" is the nightmare of every data engineer.

<!--more-->

### Why sites block bots

It's worth remembering why this happens. A huge share of web traffic is automated, and a lot of it is bad: credential stuffing, ticket scalping, inventory hoarding, content theft and denial-of-service attacks. Bot protection services look at a whole range of signals (your IP address and its reputation, your headers, your browser's fingerprint, how fast you make requests, and how you move around a page) and score how likely you are to be a human.

Legitimate scrapers get caught in the same net.

### My Survival Kit

1. **Header Rotation:** You can't just send a request. You need a valid `User-Agent`, `Referer`, and realistic `Accept-Language` headers.
2. **Residential Proxies:** Datacenter IPs (AWS, DigitalOcean) are flagged instantly. I've had to start using residential proxy providers to route traffic through real devices.
3. **Behavioural Mimicry:** Simple things like adding random delays between clicks and moving the mouse cursor (in headless mode) are now requirements to pass the "Are you a robot?" checks.

The technical challenge has shifted from "parsing HTML" to "pretending to be human."

### Before you reach for any of that

Honestly, the best way to avoid a 403 is often not to need to scrape at all:

- **Look for an API.** Many sites have an official API, or the page loads its data from a JSON endpoint you're allowed to use. It's faster and far more reliable than parsing HTML.
- **Ask.** If you need data from a site for a legitimate reason, contact the owner. You might get an export, an API key or permission.
- **Check the terms and `robots.txt`.** They tell you what the site owner is (and isn't) happy with. Getting around protections a site has deliberately put in place can breach its terms, and depending on what you're doing and where, the law too (in the UK, think the Computer Misuse Act and, for personal data, GDPR).
- **Be gentle.** Cache what you've already fetched, only request what you need, keep your request rate low, and scrape outside peak hours. A scraper that behaves well is less likely to get blocked in the first place.
- **Identify yourself** where you can, with a `User-Agent` that says who you are and how to contact you.
- **Never touch CAPTCHAs or logins you're not entitled to.** If a site is explicitly asking "are you a human?", that's a clear signal it doesn't want automated access.

Scraping is a great tool for research, monitoring and data you can't get any other way. Just make sure it's the right tool before you start the arms race.
