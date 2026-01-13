title: "Controlling Chrome with Code: My First Puppeteer Script"
description: "Google's Puppeteer changes the game for scraping Single Page Applications (SPAs)."
date: "2019-11-15"
tags: ["JavaScript", "Puppeteer", "Scraping", "Node.js"]
archived: true
---

Parsing raw HTML is fine, until the website is built with React/Angular and the data you want only appears *after* the JavaScript runs.

I spent hours trying to reverse-engineer an internal API call before giving up and installing **Puppeteer**.

### Headless Chrome

Puppeteer controls a full version of Chrome, but runs it "headless" (without a UI window). This means it executes all the JavaScript, renders the page, and allows you to interact with the DOM as if you were a user.

```javascript
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.goto('https://example.com');
await page.screenshot({path: 'example.png'});
```

It uses way more RAM than a simple HTTP request, but it's the only way to scrape the modern web confidently. I'm already thinking of ways to use this for automated UI testing, not just scraping.
