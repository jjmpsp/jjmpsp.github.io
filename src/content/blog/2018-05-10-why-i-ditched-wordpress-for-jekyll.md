---
title: Why I ditched WordPress for Jekyll
date: 2018-05-10
tags: ["Jekyll", "WordPress", "Migration", "Static Site Generators", "Web Development"]
description: Comparing WordPress and Jekyll, and explaining why I moved my website to a static site generator.
archived: true
---

If you've been thinking of moving away from WordPress and using a static website generator instead, then this is probably the post for you... In this post I will discuss my reasons for migrating my old WordPress website to Jekyll.

<!--more-->

## WordPress is so stupidly bloated

I used to be a WordPress developer myself, but sometimes I asked myself 'why'.

WordPress and its huge plugin system can be a handful to maintain. Don't get me wrong, it's amazing that there are so many plugins actively developed for WordPress, but with every plugin you install you're trusting someone else's code with your whole website.

Sometimes websites can have in excess of 10, 20, 50, to 100+ plugins installed. All it takes is for one of those plugins to have one single security vulnerability and this is enough to completely take down your website. Some WordPress security vulnerabilities can go unseen for months, or even years.

What if a plugin developer decides to abandon their masterpiece of a plugin because they've taken on other projects? You're pretty much screwed and the only option you're left with is to fork and maintain a version of the plugin yourself, or use an alternative plugin. The issue with this is it can take up a lot of time, and time is exactly what I don't have for a personal website.

Then there's the constant stream of updates: WordPress core, the theme, every plugin, and PHP itself. Skip them and you're a sitting duck. Apply them and there's always the chance one of them breaks something.

## My website is now completely managed with git

This is absolutely fantastic. In a matter of minutes and from pretty much any device I can make changes to my website, and GitHub Pages will automatically deploy those changes for me when pushed to a specified branch. How cool is this?

Every change is a commit, so I've got a full history of my site for free. Broke something? Roll it back. Want to try a redesign? Do it on a branch.

## Markdown makes writing faster

Just like any other page on the internet, HTML is used to write the structure and content of webpages. However, Jekyll has support for rendering content using Markdown. This is a nice little extra as it allows you to do things such as writing lists much faster than before. E.g. why write 11 lines of HTML when you can achieve the same thing in 3?

```markdown
* Point 1
* Point 2
* Point 3
```

```html
<ul>
    <li>
        Point 1
    </li>
    <li>
        Point 2
    </li>
    <li>
        Point 3
    </li>
</ul>
```

What's even cooler about Markdown is that it can be combined with HTML in Jekyll, so you have the best of both worlds for typing up webpage markup and content.

## You can customise a lot more than you think

You can customise a lot more than you think, just by using Jekyll's Liquid templates and configuration defined in a YAML file. Layouts, includes, collections for different types of content, data files for things like navigation menus... all without a single plugin or database query.

## Static websites are a lot faster

When someone visits a WordPress page, the server has to run PHP, query the database, build the page, and only then send it back. Every. Single. Time. (Unless you add yet another caching plugin.)

With Jekyll, all of that work happens once, when the site is built. Visitors are just served plain HTML files, which any web server or CDN can send out incredibly quickly. There's no PHP to run and nothing to wait for.

## There's no need for maintaining a database

This point kind of goes hand-in-hand as being a positive and a negative when developing websites. Managing a database has become pretty easy nowadays thanks to the numerous backup scripts and dozens of storage providers available to us. But why even bother managing a database unless you have to?

By having a static website you can focus on the content instead of the infrastructure. There's no database to back up, no database to get hacked, and no "Error establishing a database connection" page at 2am.

The flip side is that anything dynamic, like comments, contact forms, or search, needs another solution, usually a third-party service or a bit of JavaScript.

## Is Jekyll for everyone?

Probably not. If you're not comfortable with a text editor and a terminal, WordPress's admin panel is hard to beat, and for things like online shops it still makes a lot of sense.

But for a personal website or a blog written by a developer? Faster, more secure, free to host, and no plugins to babysit. I'm not looking back.
