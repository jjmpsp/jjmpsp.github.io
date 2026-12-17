---
title: Snapchat QR codes / snapcodes API?
date: 2015-05-25
updated: 2026-12-17
tags: ["snapchat", "api", "mobile", "marketing", "social-media"]
description: Exploring Snapchat's Snapcode feature, the lack of an official API in 2015, and how to use your Snapcode on a website anyway.
archived: true
---

So recently I've been working on a website where one of the requirements is that it must have a strong connection with the brand's social media presence. This means that a user coming to the website must be able to explore and interact with the brand's social media content without having to leave the current page.

<!--more-->

### Every network except one

I've currently implemented:

- the [Instagram image embed widget](https://instagram.com/developer/embedding/) to interact with individual posts,
- the [Facebook Graph API to get information about a page](https://developers.facebook.com/docs/graph-api),
- [Facebook's embeddable plugins](https://developers.facebook.com/docs/plugins) for Facebook page interactions, and
- [Google's embeddable badges](https://developers.google.com/+/web/badge/) for interacting with Google Plus entities.

But one major social media service appears to be missing - Snapchat.

### Why bother with Snapchat?

Now although Snapchat is a social media for mobile devices only, it is still dominating the market with over 100 million active users. 400 million snaps are sent daily through the service, and 71% of its users are under 25 - making it essential for reaching out to the average teenager by marketers (as seen in Gary Vaynerchuk's presentation [6 Snapchat Hacks Too Easy To Ignore](https://www.slideshare.net/vaynerchuk/6-snapchat-hacks-too-easy-to-ignore)).

But what does this mean for webmasters? Should we simply ignore any social interaction with Snapchat as there isn't an official Snapchat API available? Before, the answer to this would have been **Yes!** But now the answer to this is **No**!

### Enter the Snapcode

A few months ago, Snapchat added a new feature to its mobile apps where users could add friends by scanning their unique 'Snapcode'. A Snapcode is essentially Snapchat's own take on the QR code: a yellow square with the Snapchat ghost in the middle, surrounded by a pattern of dots that encodes your username.

If you scan my Snapcode with the Snapchat app, a friend request will be sent to my personal Snapchat account. This could potentially save users from having to manually search for my username using the app.

### Putting your Snapcode on a website

So how could this be implemented on a website? Well, all you'd need to do is include an image of your Snapcode within your webpage. Sure, you could go ahead and do this manually by taking a screenshot of your Snapcode in the Snapchat app, but this isn't really ideal if you want a higher resolution image.

This is why Snapchat have now simplified this process by creating [a website dedicated to generating Snapchat QR codes, or Snapcodes](https://accounts.snapchat.com/accounts/snapcodes).

Snapchat's new website is far from being an API to be able to generate Snapcodes for any user just yet, but you can freely [download your own Snapcode from Snapchat's new Snapcode website](https://accounts.snapchat.com/accounts/snapcodes?type=packaged).

After downloading your Snapcode, you'll have a zipped file which contains PNG and SVG versions of your Snapcode. I'd recommend using the SVG on the web, as it stays sharp at any size and on retina screens:

```html
<a href="https://www.snapchat.com/add/yourusername">
  <img src="/images/snapcode.svg" alt="Add us on Snapchat: scan this Snapcode" width="200" height="200">
</a>
```

Wrapping it in a link to your "add" page is a nice touch too. Someone already on their phone can't exactly scan their own screen!

### Customising your Snapcode

You are then able to make customisations to your own Snapcode, but be sure to follow Snapchat's guidelines and best practices for modifying the image containing the Snapcode. This is to ensure that the tag still works properly before it is printed or embedded on a website or anywhere else. There will be a PDF specification document inside the zipped folder which can help you with this.

When I edited mine, I added my own content inside the ghost of the Snapchat icon and my unique Snapcode data was still intact inside the image. This could be used for putting your own brand inside the image so users of your service can identify that you exist on Snapchat and add you as a friend if they wish.

The golden rule: leave the dots alone. They're the bit the app actually reads.

### What next?

This is just one of the ways Snapchat has started to expand to reach out to new users. I'm sure the Snapchat team will be adding plenty more features like this in the future, and an official Snapchat API may soon become available. But for now, we'll have to sit back and play the waiting game for anything more to be announced.

I hope this post has inspired you to start including Snapchat as a social media on your own websites / posters / videos or whatever you're creating. I'm sure we'll start seeing stickers put up in shop windows soon enough if this really catches on!

---

**Update (2026):** Google+ (and its badges) closed down in 2019, and Snapchat did eventually release official developer tools, called Snap Kit, in 2018.
