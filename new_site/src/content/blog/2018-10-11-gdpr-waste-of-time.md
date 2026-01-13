title: GDPR - Was it a waste of time?
date: 2018-10-11
tags: ["GDPR", "Privacy", "Web Development", "Legal"]
description: Reflecting on the first year of GDPR and its impact on the user experience of the web.
archived: true
---

It's been just over a year since the European General Data Protection Rules (GDPR) came into place, and I have mixed feelings about the impact it's had on the web.

Back when it was first being implemented, you'll probably remember seeing absolutely dozens of emails from every service you've ever signed up for, pleading with you to "update your preferences" or stay subscribed to their mailing list. It was a chaotic few weeks for everyone's inbox.

<!--more-->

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

### Final Thoughts

What are your thoughts on GDPR? Do you feel like it's made your life easier and your data safer? Or has it just caused even more of a strain on small startup companies and an annoyance for website visitors?

It's definitely a step in the right direction for privacy, but as a web developer, I can't help but feel that the implementation across the industry has left a lot to be desired.