---
title: "Learning Objectives for Quarter 2 of 2025"
description: "My learning goals for Q2 2025 - building a small event-sourced demo app, how event sourcing works, and the trade-offs that come with it."
date: "2025-04-01"
tags: ["Learning", "Goals", "Microservices", "Team Management"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about **microservices** and where to draw service boundaries. This quarter, I'm starting the practical project.

### Focus for Q2 2025

For this quarter, my primary focus is shifting towards **Architecture & Leadership**.

1. **Mastering Microservices:** I want to go beyond the basics and understand the internals.
2. **Exploring Team Management:** I want to get better at this, and put what I learn into practice with my own team.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: the demo app, with event sourcing

The practical project for this year is a small demo application built with **event sourcing**. Most applications store the *current* state: a bank account has a balance of £50. An event-sourced application stores *every change* that happened instead:

1. Account opened
2. £100 deposited
3. £30 withdrawn
4. £20 withdrawn

The current balance is worked out by replaying the events. Events are never changed or deleted, only added.

```javascript
const events = [
  { type: 'AccountOpened' },
  { type: 'Deposited', amount: 100 },
  { type: 'Withdrawn', amount: 30 },
  { type: 'Withdrawn', amount: 20 },
];

const balance = events.reduce((total, event) => {
  switch (event.type) {
    case 'Deposited': return total + event.amount;
    case 'Withdrawn': return total - event.amount;
    default: return total;
  }
}, 0);

console.log(balance); // 50
```

### Why bother?

- **A complete audit trail**, for free. You can see exactly how you got to the current state.
- **Time travel.** You can rebuild the state as it was at any point in the past.
- **Events fit microservices.** Other services can subscribe to events, which ties in nicely with last quarter.

### The trade-offs I want to understand

- **Projections:** read-friendly views built from events, and keeping them up to date.
- **Snapshots:** so you don't have to replay millions of events every time.
- **Changing event formats** once you've already stored a load of them.
- **Eventual consistency**, and explaining it to users.

It's often paired with **CQRS** (Command Query Responsibility Segregation), which separates the code that changes data from the code that reads it.

### Practical Projects

I plan to build a small demo application using **Event Sourcing** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
