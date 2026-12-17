---
title: GDPR - Was it a waste of time?
date: 2018-10-11
tags: ["GDPR", "Privacy", "Web Development", "Legal"]
description: Reflecting on the first year of GDPR and its impact on the user experience of the web.
archived: true
---

It's been a few months since the European General Data Protection Regulation (GDPR) came into force in May 2018, and I have mixed feelings about the impact it's had on the web.

Back when it was first being implemented, you'll probably remember seeing absolutely dozens of emails from every service you've ever signed up for, pleading with you to "update your preferences" or stay subscribed to their mailing list. It was a chaotic few weeks for everyone's inbox.

<!--more-->

### What GDPR actually asks for

In a nutshell, GDPR says that if you collect personal data about people in the EU, you need a lawful reason for doing it, you have to be upfront about what you're collecting and why, and people have rights over their data: to see it, to correct it, and to have it deleted. For anything that isn't strictly necessary, like tracking and advertising cookies, that usually means asking for *consent*, and consent has to be freely given and as easy to withdraw as it was to give.

The goals are good. It's the way the web has implemented them that bugs me.

### The Rise of the Cookie Banner

One of the most visible changes has been the constant stream of "Double Opt-in" requests and, more annoyingly, the cookie notice pop-ups. Pretty much every site I visit now gives me a plethora of overlays and banners. 

This isn't just a minor annoyance for the user; it's also a technical burden. It's a waste of mobile data for visitors, as additional cookie libraries and asset files have to be loaded just to ask if you're okay with things being loaded. It adds friction to the user experience and, in many cases, people just click "Accept All" without reading anything, just to get the banner out of the way - which arguably defeats the entire purpose of the regulation.

### A Better Way?

Personally, I believe this is a feature that should be handled at the browser level rather than the website level. Imagine if privacy preferences were part of a standardized meta tag in the `<head>` section of websites, or defined in a machine-readable file like `favicon.ico` or `robots.txt`.

We could have a `cookies.meta.json` file that looks something like this:

```json
{
  "tracking": false,
  "functional": true,
  "analytics": true,
  "third_party": false
}
```

The browser could then automatically negotiate these settings based on the user's global privacy profile. This would eliminate the need for every single developer to re-invent their own (often broken or obtrusive) consent banner. Assuming nobody else has ever thought of the idea before, maybe I should submit an RFC!

### Has this been tried before?

Okay, so it turns out people have had similar ideas. Kind of. Back in 2002 the W3C created P3P, a machine-readable format for privacy policies that browsers could read, but hardly anyone used it properly and it quietly died. More recently there's the "Do Not Track" header, which browsers can send with every request. The problem is that sites are free to ignore it, and most do.

Both ideas failed for the same reason: there was nothing forcing websites to respect them. With GDPR now making privacy a legal requirement rather than a nice-to-have, maybe the time is right to try again.

### Final Thoughts

What are your thoughts on GDPR? Do you feel like it's made your life easier and your data safer? Or has it just caused even more of a strain on small startup companies and an annoyance for website visitors?

It's definitely a step in the right direction for privacy, but as a web developer, I can't help but feel that the implementation across the industry has left a lot to be desired.