---
title: Top resources for Jekyll Website Development
date: 2019-02-02
tags: ["Jekyll", "Liquid", "Static Site Generators", "Development", "Web Development"]
description: The resources I'd recommend for learning Liquid and building websites with Jekyll, from the official docs to themes and hosting.
archived: true
---

Since [ditching WordPress for Jekyll](/blog/2018-05-10-why-i-ditched-wordpress-for-jekyll.html), I've picked up a list of resources that I keep coming back to. If you're just getting started with Jekyll (or you're stuck on something Liquid-related), this should save you some Googling.

<!--more-->

## A little bit about Jekyll

Jekyll is powered by a templating language called Liquid. If you've ever done any Shopify development, or Mailchimp newsletter development in the past then you may be aware of what the Liquid templating language is.

To keep things simple, Liquid allows you to perform operations on your site's content and data: output a variable, loop over a list of posts, or show something only if a condition is true. Values can be 'piped through' to other functions, called filters, to change them before they're output:

```liquid
{{ page.title | upcase }}
{{ post.date | date: "%-d %B %Y" }}
{{ post.content | strip_html | truncatewords: 30 }}
```

There are really only three things to learn:

- **Objects** in double curly braces, `{{ like_this }}`, output a value.
- **Tags** in curly braces and per cent signs, `{% like_this %}`, do the logic: `if`, `for`, `assign` and so on.
- **Filters** after a pipe, `| like_this`, change a value.

## The resources

### The official docs

- **[Jekyll documentation](https://jekyllrb.com/docs/)**. Start with the step-by-step tutorial, then keep the "Variables" page bookmarked. You'll be on it constantly.
- **[Liquid documentation](https://shopify.github.io/liquid/)**. Shopify's reference for every tag and filter. Jekyll also adds a few filters of its own (like `relative_url` and `jsonify`), which are listed in the Jekyll docs.

### Hosting

- **[GitHub Pages](https://pages.github.com/)**. Free hosting that builds your Jekyll site for you every time you push. This is what I use. Just be aware that it only supports a whitelist of plugins.

### Learning by example

- **Other people's sites.** Loads of Jekyll sites are open source on GitHub. If you like how a site does something, go and read its source code.
- **Themes.** Even if you build your own design, browsing themes on sites like [Jekyll Themes](http://jekyllthemes.org/) is a great way to see how layouts and includes are put together.

### Getting help

- **[Jekyll Talk](https://talk.jekyllrb.com/)**, the official forum.
- **Stack Overflow**, using the `jekyll` and `liquid` tags.

## My top tips

1. **Run it locally** with `bundle exec jekyll serve` so you can see changes before you push them.
2. **Use `--incremental`** on big sites to speed up rebuilds (it's still marked as experimental, so if something looks odd, do a full build).
3. **Use collections** for anything that isn't a blog post. I've written about [looping over all collections](/blog/2018-03-10-looping-over-all-collections-in-jekyll.html) if you want to see what you can do with them.
4. **Put repeated data in `_data` files** (YAML, JSON, or CSV), such as navigation menus or a list of links, instead of hard-coding it in templates.

Got a resource I've missed? Let me know!
