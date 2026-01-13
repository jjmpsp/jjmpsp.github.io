---
title: "Foundation vs Bootstrap: Why I Chose Foundation for my Latest Project"
description: "Bootstrap is everywhere, but Foundation gives me more semantic control."
date: "2016-02-28"
tags: ["CSS", "Frontend", "Responsive Design", "Foundation", "Bootstrap"]
archived: true
---

**Bootstrap** is the de facto standard for responsive design. If you see a website with a specific shade of blue button and a 12-column grid, you know it's Bootstrap. It's fast to develop with, but everything ends up looking the same.

For my latest project, I decided to try **Zurb Foundation**.

### Semantic Grid

What I love about Foundation (specifically using the SCSS version) is the ability to create semantic grids easily.

Instead of littering my HTML with `<div class="small-6 medium-4 large-3 columns">`, I can write:

```scss
.sidebar {
  @include grid-column(3);
}
```

My HTML stays clean.

### Accessibility

Foundation also seems to take accessibility (a11y) extremely seriously out of the box, pushing hard on ARIA attributes.

Bootstrap is great for admin dashboards, but for a custom design, I feel Foundation fights me less. The default styles are more minimal, meaning I spend less time overwriting `!important` rules.

What's your CSS framework of choice in 2016?
