---
title: "Why I'm Picking Vue.js (It just feels like HTML)"
description: "React feels like programming, but Vue feels like designing. Here is why I love the single file component."
date: "2017-06-15"
tags: ["JavaScript", "Vue.js", "Frontend", "Frameworks"]
archived: true
---

I've been using React for about a year. I like it, but I miss HTML.

JSX is fine, but `className` instead of `class`? Mapping over arrays to output lists? It feels very... heavy.

### Enter Vue.js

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

It keeps my structure, behavior, and style in one place, but separates them cleanly.

### Directives are Back

Vue brings back the directives I loved in Angular 1 (`v-if`, `v-for`), but without the digest cycle performance nightmares.

I think for my next fast-paced client project, I'm going with Vue. It lowers the barrier to entry for my junior devs significantly compared to the "everything is JavaScript" mental model of React.
