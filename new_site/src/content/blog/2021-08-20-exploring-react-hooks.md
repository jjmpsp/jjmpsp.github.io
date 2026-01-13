---
title: "Trying out React Hooks: Goodbye Class Components?"
description: "I finally refactored my old class-based components to functional components with Hooks. Here is why `useEffect` is both magic and confusing."
date: "2021-08-20"
# heroImage: "/static/img/blog/react-hooks.jpg"
tags: ["JavaScript", "React", "Frontend", "Refactoring"]
---

I've been resisting the hype train for **React Hooks** for a while. My Class components worked fine. `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` made sense to my OOP-wired brain.

But after seeing some incredibly clean code snippets on Twitter (X?), I decided to give it a shot. I picked a messy "User Profile" component from a side project—one that was over 300 lines long—and tried to rewrite it using `useState` and `useEffect`.

### The "Aha!" Moment

The first thing I noticed was how much boilerplate just *vanished*. No more `constructor(props)`, no more `this.state = ...`, and definitely no more standard binding of `this`.

```javascript
// Old me
this.state = { count: 0 };

// New me
const [count, setCount] = useState(0);
```

It feels simpler. Purer.

### The `useEffect` Learning Curve

Replacing lifecycle methods was... interesting. `useEffect` is powerful, but it tries to do the job of mounting, updating, and unmounting all in one API. 

I definitely caused a few infinite loops by forgetting to include a dependency array `[]`. And understanding when the cleanup function runs (the return of the effect) took a bit of trial and error.

### Custom Hooks are the Game Changer

The real power unlocked when I extracted some logic into my own custom hook, `useFetchData`. Suddenly, I could share stateful logic between components without Higher-Order Components (HOCs) or Render Props hell.

I'm officially a convert. I don't think I'll be writing `class extends React.Component` anytime soon unless I absolutely need an error boundary.

What was your experience switching to Hooks? Did you find it intuitive?
