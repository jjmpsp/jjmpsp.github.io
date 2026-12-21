---
title: "Managing Frontend Dependencies: Bower vs npm"
description: "Why we need a dedicated package manager for the web."
date: "2015-09-05"
updated: 2026-12-17
tags: ["Tooling", "Bower", "npm", "Dependencies", "Web Development"]
archived: true
---

We use **Composer** for PHP. We use **npm** for Node.js tools (like Gulp). But for frontend assets - jQuery, Bootstrap, FontAwesome - I used to just download zip files and commit them to my repo.

That stops today. I've started using **Bower**.

<!--more-->

## What's wrong with downloading zip files?

It works, but it's a pain to maintain:

- **No idea what version you're on.** Is that `jquery.min.js` 1.11 or 2.1? Good luck finding out.
- **Updating is a manual job.** Go to the website, download the new zip, copy the right files over, hope nothing breaks.
- **Dependencies aren't tracked.** Bootstrap's JavaScript needs jQuery. Nothing in your project says so, apart from that one `<script>` tag you hope nobody removes.
- **Your repo fills up with other people's code.**

## Why Bower?

Bower is a package manager built specifically for the frontend. You list what you need in a `bower.json` file, and Bower downloads it for you:

```json
{
  "name": "my-website",
  "dependencies": {
    "bootstrap": "~3.3.5",
    "font-awesome": "~4.4.0"
  }
}
```

The argument is that npm is for nested server-side dependencies (CommonJS), while Bower keeps a flat dependency tree, which is better for the browser where you don't want to load five different versions of jQuery. With npm, each package gets its own copy of its dependencies. With Bower, there's only ever one copy of each library, and if two packages want different versions, Bower asks you to pick one.

Running `bower install bootstrap --save` and seeing it pull in jQuery automatically is great.

Now anyone who clones the project just runs:

```bash
npm install -g bower
bower install
```

and they've got exactly the same versions as me. I've added `bower_components` to my `.gitignore`, so none of it gets committed.

## The Problem

The folder structure `bower_components` is massive. Every package comes with its source files, docs, tests, and whatever else the author decided to include. I'm now having to configure my build pipeline to cherry-pick the distribution files out of these folders.

In Gulp, that looks something like this:

```javascript
gulp.task('vendor', function () {
  return gulp.src([
      'bower_components/jquery/dist/jquery.js',
      'bower_components/bootstrap/dist/js/bootstrap.js'
    ])
    .pipe(concat('vendor.js'))
    .pipe(uglify())
    .pipe(gulp.dest('dist/js'));
});
```

It feels a bit messy, but it's better than manually checking for updates on vendor websites.

## What about npm for everything?

I hear some people are trying to use npm for frontend code too via Browserify. You `require('jquery')` in your JavaScript just like you would in Node, and Browserify bundles it all into a single file for the browser. That seems complicated. I think I'll stick with Bower for now.

How are you managing your frontend libraries?

---

**Update (2026):** the "npm for everything" crowd won. Bower's own maintainers now recommend moving to npm or Yarn with a bundler like webpack or Vite, so please don't start a new project with Bower today.
