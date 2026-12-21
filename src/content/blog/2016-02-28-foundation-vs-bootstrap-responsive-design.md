---
title: "Foundation vs Bootstrap: Why I Chose Foundation for my Latest Project"
description: "Bootstrap is everywhere, but Foundation gives me more semantic control."
date: "2016-02-28"
tags: ["CSS", "Frontend", "Responsive Design", "Foundation", "Bootstrap", "Web Development"]
archived: true
---

**Bootstrap** is the de facto standard for responsive design. If you see a website with a specific shade of blue button and a 12-column grid, you know it's Bootstrap. It's fast to develop with, but everything ends up looking the same.

For my latest project, I decided to try **Zurb Foundation**.

<!--more-->

## The two frameworks at a glance

Both frameworks do the same basic job: a responsive grid, a set of ready-made components (buttons, navigation, modals, and so on) and some JavaScript to make them work. Where they differ is in how much they decide for you.

| | Bootstrap 3 | Foundation 6 |
|---|---|---|
| Default look | Very styled, very recognisable | Minimal, meant to be customised |
| Source | LESS (with an official Sass port) | Sass |
| Best for | Admin panels, prototypes, internal tools | Custom designs |
| Community | Huge | Smaller, but solid |

## Semantic Grid

What I love about Foundation (specifically using the SCSS version) is the ability to create semantic grids easily.

Instead of littering my HTML with `<div class="small-6 medium-4 large-3 columns">`, I can write:

```scss
.sidebar {
  @include grid-column(3);
}
```

My HTML stays clean. The markup describes *what* something is, and the styles decide how it's laid out:

```html
<div class="page">
  <main class="content">...</main>
  <aside class="sidebar">...</aside>
</div>
```

If the design changes and the sidebar needs to be 4 columns wide, I change one line of SCSS instead of hunting through every template. (To be fair, you can do something similar with Bootstrap's mixins, but Foundation feels like it was designed to be used this way.)

## Only include what you need

Because Foundation is Sass from top to bottom, I can switch off the components I'm not using in the settings file. No modals on the site? Don't include them. The final CSS file ends up a lot smaller than if I'd dropped the whole framework in.

## Accessibility

Foundation also seems to take accessibility (a11y) extremely seriously out of the box, pushing hard on ARIA attributes. Its components come with the right roles and keyboard support built in, and the docs explain *why* each attribute is there, which is a nice way to learn.

## So which one should you use?

Bootstrap is great for admin dashboards, but for a custom design, I feel Foundation fights me less. The default styles are more minimal, meaning I spend less time overwriting `!important` rules.

My rule of thumb:

- **Need something working by Friday and it doesn't need to look unique?** Bootstrap.
- **Got a designer's mock-up that looks nothing like Bootstrap?** Foundation.

What's your CSS framework of choice in 2016?
