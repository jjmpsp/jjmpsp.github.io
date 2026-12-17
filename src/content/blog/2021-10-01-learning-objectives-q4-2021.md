---
title: "Learning Objectives for Quarter 4 of 2021"
description: "My learning goals for Q4 2021 - testing React apps properly with React Testing Library, and finding and fixing performance problems."
date: "2021-10-01"
tags: ["Learning", "Goals", "React", "Redux"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about building my demo app with **React and Tailwind CSS**. This quarter, I want to make sure it's built *well*.

### Focus for Q4 2021

For this quarter, my primary focus is shifting towards **React & Frontend**.

1. **Mastering React:** I want to go beyond the basics and understand the internals.
2. **Exploring Redux:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: testing and performance

Two things that tend to get skipped on side projects (and plenty of real projects too).

**Testing.** [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) encourages you to test components the way a user uses them: find things by their text or label, click them, and check what appears. It doesn't care about a component's internal state, so tests don't break every time you refactor.

```jsx
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('increments when clicked', () => {
  render(<Counter />);
  fireEvent.click(screen.getByRole('button', { name: /add one/i }));
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
```

A nice side effect: if a test can't find a button by its accessible name, a screen reader probably can't either. (I've written about [accessibility](/blog/2019-10-03-wcag-accessibility-training.html) before.)

**Performance.** React is fast by default, but it's easy to make it re-render far more than it needs to. The tools I want to get comfortable with:

- The **React DevTools Profiler**, to see which components re-render and how long they take.
- **`React.memo`**, `useMemo` and `useCallback`, to skip work that hasn't changed. (Only where the profiler says it helps. They're not free!)
- **Code splitting** with `React.lazy`, so users only download the code for the page they're on.

### How I'm going to do it

- Writing tests for every component in my demo app.
- Profiling the app before and after each change, rather than guessing.
- Running Lighthouse on it, the same way I'd test any [website for speed](/blog/2019-11-13-how-to-make-a-website-load-faster-in-2019.html).

### Practical Projects

I plan to build a small demo application using **Tailwind CSS** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
