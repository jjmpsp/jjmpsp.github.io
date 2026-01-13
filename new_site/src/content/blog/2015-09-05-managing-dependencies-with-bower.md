---
title: "Managing Frontend Dependencies: Bower vs npm"
description: "Why we need a dedicated package manager for the web."
date: "2015-09-05"
tags: ["Tooling", "Bower", "npm", "Dependencies"]
archived: true
---

We use **Composer** for PHP. We use **npm** for Node.js tools (like Gulp). But for frontend assets - jQuery, Bootstrap, FontAwesome - I used to just download zip files and commit them to my repo.

That stops today. I've started using **Bower**.

### Why Bower?

The argument is that npm is for nested server-side dependencies (commonJS), while Bower keeps a flat dependency tree, which is better for the browser where you don't want to load five different versions of jQuery.

Running `bower install bootstrap --save` and seeing it pull in jQuery automatically is great.

### The Problem

The folder structure `bower_components` is massive. I'm now having to configure my build pipeline to cherry-pick the distribution files out of these folders. It feels a bit messy, but it's better than manually checking for updates on vendor websites.

I hear some people are trying to use npm for frontend code too via Browserify. That seems complicated. I think I'll stick with Bower for now.
