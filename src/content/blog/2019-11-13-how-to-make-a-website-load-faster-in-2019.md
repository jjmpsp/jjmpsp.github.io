---
title: "How to Make a Website Load Faster in 2019"
date: 2019-11-13
tags: ["Performance", "Optimization", "Web Development", "Tutorial"]
description: Practical ways to make a website load faster in 2019 - better hosting, caching, compression, lighter JavaScript, mobile-friendly images, and how to measure it all.
archived: true
---

Optimising your website isn't just about speed; it's about saving money on hosting, saving your visitors' bandwidth, and respecting their time.

In 2019, web development is easier than ever, but that often leads to "bloat." Here are some modern techniques to keep your site lean and mean.

<!--more-->

### Measure first

Before you change anything, find out where the time is going. Google's **Lighthouse** (built into Chrome DevTools, under the Audits tab) is an incredible resource for testing your webpages and getting actionable advice on performance, accessibility, and SEO. [WebPageTest](https://www.webpagetest.org/) is great for seeing a waterfall of every request your page makes.

Run a test, make one change, and test again. That way you know what actually helped.

### The Hosting Environment

Are you using shared hosting? If so, you're sharing resources with hundreds of other sites. Consider moving to your own instance (VPS) to ensure dedicated resources for your application.

Also think about *where* your server is. If most of your visitors are in the UK, a server in the UK will respond faster than one on the other side of the world.

### Use a CDN

A Content Delivery Network (like Cloudflare) keeps copies of your images, CSS and JavaScript on servers all over the world, so visitors download them from somewhere nearby. Many CDNs have a free tier, and it takes a lot of load off your own server.

### Use a Caching Layer

RAM is much faster than disk. Storing frequently accessed data in a caching layer (like Redis or Memcached) can drastically reduce load times.

Don't forget the browser's cache, either. Tell browsers to keep static files for a long time, so returning visitors don't download them again:

```apache
# .htaccess (Apache)
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

### Compress everything

Turn on gzip (or Brotli, where your server supports it) for text files like HTML, CSS and JavaScript. It's usually a one-line change and can cut their size by 70% or more. Minifying your CSS and JavaScript helps too.

### Do You Need jQuery?

I'm a sucker for jQuery, but many sites today don't actually need it. Vanilla JavaScript is more capable than ever. Check out [youmightnotneedjquery.com](http://youmightnotneedjquery.com/) to see if you can shed that extra weight.

The same goes for any library: every script you add has to be downloaded, parsed and run. And add `defer` to scripts that don't need to run straight away, so they don't block the page from showing:

```html
<script src="/js/app.js" defer></script>
```

### Mobile-First Performance

A massive portion of web traffic is now on mobile. In the UK and elsewhere, mobile data can be expensive. As developers, we have a responsibility to optimise for these users.

- **Lazy loading:** only load images as they are needed. Chrome now supports this natively with `loading="lazy"`.
- **Responsive images:** serve lower-resolution versions for smaller screens, using `srcset`.
- **Modern formats:** WebP images are often much smaller than JPEG or PNG at the same quality.
- **Avoid autoplay videos:** these can drain a user's data allowance in minutes.

```html
<img src="photo-800.jpg"
srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
sizes="(max-width: 600px) 400px, 800px"
loading="lazy"
alt="A description of the photo">
```

### Do you need a server at all?

If your content doesn't change on every request, a static site might be the fastest option of all. It's the reason I [switched from WordPress to Jekyll](/blog/2018-05-10-why-i-ditched-wordpress-for-jekyll.html).

### Checklist

1. Measure with Lighthouse.
2. Get decent hosting, close to your visitors.
3. Add a CDN.
4. Cache on the server and in the browser.
5. Compress and minify.
6. Cut unnecessary JavaScript.
7. Optimise images for mobile.

What's your Lighthouse score?
