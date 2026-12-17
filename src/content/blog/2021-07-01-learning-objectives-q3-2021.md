---
title: "Learning Objectives for Quarter 3 of 2021"
description: "My learning goals for Q3 2021 - building a demo front-end with React and Tailwind CSS, and why utility-first CSS is worth a try."
date: "2021-07-01"
tags: ["Learning", "Goals", "React", "Redux"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about **Redux** and state management. This quarter, it's time to put it all together into something I can actually look at.

### Focus for Q3 2021

For this quarter, my primary focus is shifting towards **React & Frontend**.

1. **Mastering React:** I want to go beyond the basics and understand the internals.
2. **Exploring Redux:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: the demo app, with Tailwind CSS

The practical project for this year is a small demo application styled with **Tailwind CSS**. Tailwind takes a different approach to CSS: instead of writing classes like `.card` and then styling them in a separate file, you build designs directly in your markup from small "utility" classes:

```html
<div class="max-w-sm rounded-lg shadow-md p-6 bg-white">
<h2 class="text-xl font-bold text-gray-900">Hello!</h2>
<p class="mt-2 text-gray-600">Built entirely with utility classes.</p>
<button class="mt-4 px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Click me</button>
</div>
```

The first reaction most people have (mine included) is "that's just inline styles!". But there are some real benefits:

- **No naming things.** No more agonising over `.card-wrapper-inner`.
- **A design system for free.** Spacing, colours and font sizes come from a fixed scale, so things stay consistent.
- **Tiny CSS files.** Tailwind removes every class you don't use from the final build.
- **It fits components.** In React, the component *is* the reusable unit, so you don't need reusable CSS classes as much.

It's an interesting contrast to [Foundation and Bootstrap](/blog/2016-02-28-foundation-vs-bootstrap-responsive-design.html), which give you ready-made components to customise.

### How I'm going to do it

- The [Tailwind CSS documentation](https://tailwindcss.com/docs), which is honestly one of the best sets of docs around.
- Building the demo app's pages with React function components and hooks (I'm also [exploring React hooks](/blog/2021-08-20-exploring-react-hooks.html) in more depth).
- Resisting the urge to write custom CSS unless I really have to.

### Practical Projects

I plan to build a small demo application using **Tailwind CSS** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
