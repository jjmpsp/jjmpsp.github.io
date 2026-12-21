---
title: "Why I'm Picking Vue.js (It just feels like HTML)"
description: "React feels like programming, but Vue feels like designing. Here is why I love the single file component."
date: "2017-06-15"
tags: ["JavaScript", "Vue.js", "Frontend", "Frameworks", "Web Development"]
archived: true
---

I've been using React for about a year. I like it, but I miss HTML.

JSX is fine, but `className` instead of `class`? Mapping over arrays to output lists? It feels very... heavy.

<!--more-->

## What I mean by "heavy"

Here's a simple list of users in React:

```jsx
class UserList extends React.Component {
  render() {
    return (
      <ul className="users">
        {this.props.users.map(user =>
          <li key={user.id} className={user.active ? 'active' : ''}>
            {user.name}
          </li>
        )}
      </ul>
    );
  }
}
```

It's not bad, but for anyone who comes from HTML and CSS rather than JavaScript, there's a lot going on: a class, a `render()` method, curly braces inside angle brackets inside curly braces...

## Enter Vue.js

I tried **Vue 2.0** this week, and the **Single File Component (.vue)** is a masterpiece.

```html
<template>
  <div class="user-card">
    <h1>{{ name }}</h1>
  </div>
</template>

<script>
export default {
  data() {
    return { name: 'Joel' }
  }
}
</script>

<style scoped>
.user-card { border: 1px solid #ccc; }
</style>
```

It keeps my structure, behaviour, and style in one place, but separates them cleanly. The `scoped` attribute on the style block is a lovely touch too: those styles only apply to this component, so no more worrying about `.user-card` clashing with something else on the page.

## Directives are Back

Vue brings back the directives I loved in Angular 1 (`v-if`, `v-for`), but without the digest cycle performance nightmares. Here's that same user list in Vue:

```html
<template>
  <ul class="users">
    <li v-for="user in users" :key="user.id" :class="{ active: user.active }">
      {{ user.name }}
    </li>
  </ul>
</template>

<script>
export default {
  props: ['users']
}
</script>
```

It's just HTML with a few extra attributes. Anyone on the team who knows HTML can read it straight away.

Under the hood, Vue tracks which data each part of the template uses. When that data changes, it knows exactly which bits of the page need updating, so it doesn't have to check everything like Angular 1's digest cycle did.

## Other things I like so far

- **Computed properties.** Values that are worked out from other data and cached until that data changes. Perfect for things like filtered lists or totals.
- **You can start small.** Drop a single `<script>` tag on an existing page and use Vue for one widget. No build step required until you want one.
- **`vue-cli`.** When you *do* want a proper build setup, `vue init webpack my-project` gives you Webpack, hot reloading, and single file components, all configured. After my [Webpack adventures](/blog/2016-10-10-webpack-configuration-hell.html), that's a real relief.
- **The docs are excellent.** Honestly some of the best I've read for any framework.

## Decision time

I think for my next fast-paced client project, I'm going with Vue. It lowers the barrier to entry for my junior devs significantly compared to the "everything is JavaScript" mental model of React.

React isn't going anywhere, and for big apps with big teams it's a great choice. But if you've been put off by JSX, give Vue an afternoon. It might just feel like home.
