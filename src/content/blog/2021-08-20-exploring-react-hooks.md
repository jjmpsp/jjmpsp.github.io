---
title: "Trying out React Hooks: Goodbye Class Components?"
description: "I finally refactored my old class-based components to functional components with Hooks. Here is why `useEffect` is both magic and confusing."
date: "2021-08-20"
# heroImage: "/static/img/blog/react-hooks.jpg"
tags: ["JavaScript", "React", "Frontend", "Refactoring", "Web Development"]
---

I've been resisting the hype train for **React Hooks** for a while. My Class components worked fine. `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` made sense to my OOP-wired brain.

But after seeing some incredibly clean code snippets on Twitter (X?), I decided to give it a shot. I picked a messy "User Profile" component from a side project (one that was over 300 lines long) and tried to rewrite it using `useState` and `useEffect`.

<!--more-->

## The "Aha!" Moment

The first thing I noticed was how much boilerplate just *vanished*. No more `constructor(props)`, no more `this.state = ...`, and definitely no more standard binding of `this`.

```javascript
// Old me
this.state = { count: 0 };

// New me
const [count, setCount] = useState(0);
```

It feels simpler. Purer.

Here's a fuller before and after. The class version:

```javascript
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.increment = this.increment.bind(this);
  }

  increment() {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return <button onClick={this.increment}>Clicked {this.state.count} times</button>;
  }
}
```

And with Hooks:

```javascript
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}
```

## The `useEffect` Learning Curve

Replacing lifecycle methods was... interesting. `useEffect` is powerful, but it tries to do the job of mounting, updating, and unmounting all in one API. 

I definitely caused a few infinite loops by forgetting to include a dependency array `[]`. And understanding when the cleanup function runs (the return of the effect) took a bit of trial and error.

The dependency array is the key to the whole thing:

| Dependency array | When the effect runs |
|---|---|
| None: `useEffect(fn)` | After **every** render |
| Empty: `useEffect(fn, [])` | Once, after the first render (like `componentDidMount`) |
| With values: `useEffect(fn, [userId])` | After the first render, and whenever `userId` changes |

The infinite loop happens when an effect with no dependency array sets state: setting state causes a render, the render runs the effect, the effect sets state... and round we go.

The cleanup function runs before the effect runs again, and when the component is removed. That's where you clear timers, remove event listeners, and cancel requests:

```javascript
useEffect(() => {
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize); // cleanup
}, []);
```

The [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks) package warns you about missing dependencies, which would have saved me a few of those loops.

## Custom Hooks are the Game Changer

The real power unlocked when I extracted some logic into my own custom hook, `useFetchData`. Suddenly, I could share stateful logic between components without Higher-Order Components (HOCs) or Render Props hell.

A custom hook is just a function whose name starts with `use` and that calls other hooks. Something like this:

```javascript
function useFetchData(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch(url)
      .then(res => res.json())
      .then(json => { if (!cancelled) setData(json); })
      .catch(err => { if (!cancelled) setError(err); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; }; // ignore the result if the url changes
  }, [url]);

  return { data, loading, error };
}

// Any component can now do this:
const { data: user, loading } = useFetchData(`/api/users/${id}`);
```

I'm officially a convert. I don't think I'll be writing `class extends React.Component` anytime soon unless I absolutely need an error boundary.

What was your experience switching to Hooks? Did you find it intuitive?
