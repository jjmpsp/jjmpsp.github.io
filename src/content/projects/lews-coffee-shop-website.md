---
title: Lew’s Coffee Shop Website
description: A website and blogging system built from scratch for a local Cardiff coffee shop, as university coursework that scored 100% in the Web Applications module.
tags: ["PHP", "MySQL", "CSS", "University"]
problem: "A local coffee shop needed a website, and my university coursework needed a full blogging system built from scratch."
outcome: "Lew got a free website, and the coursework scored 100% in the Web Applications module."
---

## Introduction to Lew’s Coffee Shop Website

Lew’s Coffee Shop is a small coffee shop based near my local area. I decided to make Lew a website free of charge, providing I was allowed to submit the full source code of the website as an assignment.

The design and typography of the website isn’t an example of my best work, but I managed to get 100% in the Web Applications module at University from this piece of coursework, along with a nicely written report, so that’s why I’m showcasing it here. Oh and Lew also got a free website out of it :)

## The assignment

The assignment was to build a full blogging system from scratch, and it had to:

- Make use of a varying amount of CSS properties.
- Be compatible with IE6+.
- Contain a print stylesheet.
- Make use of CSS media queries.

"Compatible with IE6+" was the tricky one. Internet Explorer 6 didn't understand a lot of modern CSS (including media queries), so the site had to look sensible without them and only add the extras for browsers that could handle them. That idea, building a solid base that works everywhere and then layering improvements on top, is called **progressive enhancement**, and it's still good practice today.

A **print stylesheet** is a separate set of CSS rules that only applies when someone prints the page: hiding the navigation, sidebars, and adverts, and making the text black on white so it's easy to read and doesn't waste ink.

## Screenshot of Lew’s Coffee Shop Website

<figure class="shot">
<a href="/static/img/projects/lews-coffee-shop/screenshot.jpg"><img src="/static/img/projects/lews-coffee-shop/screenshot.jpg" alt="The Lew's Coffee Shop website running locally, with a brown header, navigation for blog, price list, the wall, reviews, and about us, and a sidebar with social links" loading="lazy" /></a>
<figcaption>The site in development, with placeholder text still in place.</figcaption>
</figure>

The site had a blog, a price list, reviews, and "The Wall", with an "image of the week" from The Wall shown in the sidebar.
