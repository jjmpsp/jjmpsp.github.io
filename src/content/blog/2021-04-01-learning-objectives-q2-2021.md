---
title: "Learning Objectives for Quarter 2 of 2021"
description: "My learning goals for Q2 2021 - state management with Redux, when you actually need it, and the modern Redux Toolkit way of writing it."
date: "2021-04-01"
tags: ["Learning", "Goals", "React", "Redux"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about understanding how **React** works under the hood. This quarter, I'm moving on to the next item on my list.

### Focus for Q2 2021

For this quarter, my primary focus is shifting towards **React & Frontend**.

1. **Mastering React:** I want to go beyond the basics and understand the internals.
2. **Exploring Redux:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: Redux

As a React app grows, passing data down through layers of components ("prop drilling") gets painful. Redux solves this by keeping your application's state in one central **store**:

- The UI **dispatches actions** (plain objects describing what happened, like "item added to basket").
- **Reducers** take the current state and an action, and return the new state.
- Components **subscribe** to the bits of state they need.

Because every change goes through the same path, you can see exactly what happened and when. The Redux DevTools even let you step back and forward through every action ("time travel debugging"). How cool is that?

The old Redux had a reputation for boilerplate. [Redux Toolkit](https://redux-toolkit.js.org/) is now the recommended way to write it, and cuts most of that out:

```javascript
import { createSlice, configureStore } from '@reduxjs/toolkit';

const basketSlice = createSlice({
  name: 'basket',
  initialState: { items: [] },
  reducers: {
    addItem(state, action) {
      state.items.push(action.payload); // safe: Toolkit uses Immer under the hood
    },
    clear(state) {
      state.items = [];
    },
  },
});

export const { addItem, clear } = basketSlice.actions;
export const store = configureStore({ reducer: { basket: basketSlice.reducer } });
```

### Do you even need Redux?

That's one of the questions I want to answer this quarter. React's own Context API and `useReducer` hook cover a lot of simple cases, and data from a server is often better handled by a data-fetching library. I want to understand where the line is.

### How I'm going to do it

- The official Redux "Essentials" tutorial.
- Adding Redux Toolkit to a small demo app, then trying the same thing with Context to compare.

### Practical Projects

I plan to build a small demo application using **Tailwind CSS** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
