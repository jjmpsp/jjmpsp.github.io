---
title: "Playwright: Puppeteer but Better?"
description: "Microsoft's Playwright is faster, supports multiple browsers, and feels more robust."
date: "2023-02-20"
tags: ["Tooling", "Playwright", "Scraping", "Testing"]
---

I used Puppeteer for years, but recently I've switched almost exclusively to **Playwright**.

Why?
1.  **Multi-browser:** It isn't just Chrome. It supports WebKit (Safari) and Firefox out of the box.
2.  **Auto-waiting:** This is the killer feature. Playwright automatically waits for elements to be actionable before clicking. No more manual `await page.waitForTimeout(1000)` hacks.
3.  **Codegen:** You can literally click around a website and it records the script for you.

For scraping complex dynamic sites, Playwright is remarkably stable. I'm finding my scripts fail far less often due to race conditions.
