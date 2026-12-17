---
title: "Controlling Chrome with Code: My First Puppeteer Script"
description: "How Google's Puppeteer uses headless Chrome to scrape Single Page Applications, with a full working example, waiting for content, and tips."
date: "2019-11-15"
tags: ["JavaScript", "Puppeteer", "Scraping", "Node.js"]
archived: true
---

Parsing raw HTML is fine, until the website is built with React/Angular and the data you want only appears *after* the JavaScript runs.

I spent hours trying to reverse-engineer an internal API call before giving up and installing **Puppeteer**.

<!--more-->

### Why normal scraping fails on SPAs

A traditional scraper (like [PHP Simple HTML DOM](/blog/2018-03-22-scraping-with-php-simple-html-dom.html)) downloads the HTML the server sends back and reads it. On a Single Page Application, that HTML is often little more than an empty `<div id="root"></div>` and a big JavaScript file. The actual content is built in the browser afterwards, so the scraper never sees it.

### Headless Chrome

Puppeteer is a Node.js library from the Chrome team. It controls a full version of Chrome, but runs it "headless" (without a UI window). This means it executes all the JavaScript, renders the page, and allows you to interact with the DOM as if you were a user.

Install it with npm (it downloads its own copy of Chromium, so it takes a minute):

```bash
npm install puppeteer
```

### My first script

The classic first example opens a page and takes a screenshot:

```javascript
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://example.com');
  await page.screenshot({ path: 'example.png' });
  await browser.close();
})();
```

Puppeteer's methods all return promises, hence the `async` wrapper and all the `await`s.

### Getting data out

Screenshots are fun, but scraping is about the data. The trick is to **wait** for the content to appear, then read it with `page.$$eval`, which runs a function against every element matching a selector:

```javascript
await page.goto('https://example.com/products', { waitUntil: 'networkidle2' });
await page.waitForSelector('.product');

const products = await page.$$eval('.product', items =>
  items.map(item => ({
    name: item.querySelector('.name').textContent.trim(),
    price: item.querySelector('.price').textContent.trim(),
  }))
);

console.log(products);
```

`waitUntil: 'networkidle2'` waits until the page has (more or less) stopped making network requests, and `waitForSelector` waits until the elements you want actually exist.

You can also act like a user: `page.click()`, `page.type()` and `page.keyboard.press()` let you log in, fill in search boxes and click "Load more" buttons.

### Tips

- **Watch it work.** `puppeteer.launch({ headless: false })` opens a real Chrome window, so you can see what your script is doing. Brilliant for debugging.
- **Always close the browser**, ideally in a `finally` block, or you'll end up with a load of Chrome processes eating your memory.
- **Be polite.** Don't hammer a site with requests, check its terms of use, and respect its `robots.txt`.

It uses way more RAM than a simple HTTP request, but it's the only way to scrape the modern web confidently. I'm already thinking of ways to use this for automated UI testing, not just scraping.
