---
title: "Learning Objectives for Quarter 1 of 2021"
description: "My learning goals for Q1 2021 - going beyond the basics of React, how it works under the hood, and why I'm learning it after Vue."
date: "2021-01-01"
tags: ["Learning", "Goals", "React", "Redux"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

I spent a lot of time digging into **Vue.js** last quarter. It was challenging, but I feel much more confident using it in production environments now.

### Focus for Q1 2021

For this quarter, my primary focus is shifting towards **React & Frontend**.

1. **Mastering React:** I want to go beyond the basics and understand the internals.
2. **Exploring Redux:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### Why React, after Vue?

I'm still a big fan of Vue (I wrote about [why I picked Vue.js](/blog/2017-06-15-why-i-picked-vue-js.html) a few years ago). But React is everywhere: in job adverts, in open source projects, and in the codebases I end up looking at. Learning both makes me a better front-end developer, because I can see which ideas are React's and which are just good ideas.

### This quarter: React internals

I can build things in React already. This quarter, I want to understand *why* it works the way it does:

- **The virtual DOM and reconciliation.** React builds a lightweight copy of the page in memory, compares it with the previous one, and only touches the real DOM where something changed.
- **Why keys matter in lists.** Keys tell React which item is which between renders. Using the array index as a key can cause some very odd bugs when items are reordered.
- **Hooks.** Since React 16.8, function components can have state and side effects through hooks like `useState` and `useEffect`. Understanding the "rules of hooks" (only call them at the top level, never inside conditions) means understanding how React keeps track of them.

```jsx
import { useState, useEffect } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id); // clean up when the component goes away
  }, []);

  return <p>The time is {time.toLocaleTimeString()}</p>;
}
```

### How I'm going to do it

- The official [React documentation](https://reactjs.org/docs/getting-started.html), especially the "Main Concepts" and "Hooks" sections.
- Dan Abramov's [Overreacted](https://overreacted.io/) blog, which explains a lot of React's design decisions.
- Rebuilding a small Vue component of mine in React to compare the two.

### Practical Projects

I plan to build a small demo application using **Tailwind CSS** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
