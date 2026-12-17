---
title: "Playwright: Puppeteer but Better?"
description: "Why I've switched from Puppeteer to Microsoft's Playwright: multiple browsers, auto-waiting, codegen and locators, with examples for scraping and testing."
date: "2023-02-20"
tags: ["Tooling", "Playwright", "Scraping", "Testing"]
---

I used [Puppeteer](/blog/2019-11-15-puppeteer-headless-chrome-automation.html) for years, but recently I've switched almost exclusively to **Playwright**.

<!--more-->

Playwright comes from Microsoft, and was started by some of the same engineers who originally built Puppeteer at Google. So if you know Puppeteer, it'll feel very familiar.

### Why?

1. **Multi-browser:** It isn't just Chrome. It supports WebKit (Safari) and Firefox out of the box.
2. **Auto-waiting:** This is the killer feature. Playwright automatically waits for elements to be actionable before clicking. No more manual `await page.waitForTimeout(1000)` hacks.
3. **Codegen:** You can literally click around a website and it records the script for you.

### Getting started

```bash
npm init playwright@latest
```

That installs Playwright, downloads the browsers, and sets up an example test.

### Auto-waiting in action

Before clicking, Playwright checks that the element is attached to the page, visible, stable (not animating), enabled, and not covered by something else. If it isn't yet, it waits. Compare that with my old Puppeteer scripts:

```javascript
// Puppeteer: wait, then hope
await page.waitForSelector('#load-more');
await page.waitForTimeout(1000); // because sometimes it still wasn't ready...
await page.click('#load-more');

// Playwright: just click
await page.getByRole('button', { name: 'Load more' }).click();
```

That `getByRole` is a **locator**. Locators find elements the way a user would (by role, label or text) rather than by fragile CSS classes that change every time someone redesigns the page.

### Codegen

This one still feels like magic:

```bash
npx playwright codegen https://example.com
```

A browser opens, and as you click and type, Playwright writes the script in a window next to it. It's not perfect, but it's a brilliant starting point, and a great way to find good locators.

### Scraping example

```javascript
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://example.com/products');

  const names = await page.locator('.product .name').allTextContents();
  console.log(names);

  await browser.close();
})();
```

Swap `chromium` for `firefox` or `webkit` and the same script runs in another browser.

### It's a test runner too

Playwright Test runs your tests in all three browsers in parallel, and the trace viewer lets you step through a failed test afterwards, with screenshots and network requests for every step:

```javascript
import { test, expect } from '@playwright/test';

test('homepage has a title', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

For scraping complex dynamic sites, Playwright is remarkably stable. I'm finding my scripts fail far less often due to race conditions.

Have you made the switch?
