---
title: "Learning Objectives for Quarter 4 of 2025"
description: "My learning goals for Q4 2025 - bringing architecture and leadership together with architecture decision records, and good technical decision-making as a team."
date: "2025-10-01"
tags: ["Learning", "Goals", "Microservices", "Team Management"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about **team management**. For the final quarter of the year, I want to bring the two halves of this year's theme together.

### Focus for Q4 2025

For this quarter, my primary focus is shifting towards **Architecture & Leadership**.

1. **Mastering Microservices:** I want to go beyond the basics and understand the internals.
2. **Exploring Team Management:** I want to get better at this, and put what I learn into practice with my own team.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: making decisions together

Architecture decisions affect everyone who works on a system, often for years. But the reasoning behind them usually lives in someone's head, or in a meeting nobody wrote up. When that person leaves, the team is left with a decision nobody understands, and nobody dares to change.

**Architecture Decision Records (ADRs)** fix this. An ADR is a short document, kept alongside the code, that records one decision:

```markdown
# ADR 007: Use event sourcing for the orders service

## Status
Accepted

## Context
We need a full audit history of every change to an order,
and other services need to react when orders change.

## Decision
The orders service will store events rather than current state,
and publish them for other services to subscribe to.

## Consequences
+ Complete audit trail, and other services can subscribe to changes.
- Read models need to be built as projections.
- The team needs time to learn the pattern.
```

What I like about this approach:

- **It's lightweight.** A page per decision, written in Markdown, reviewed like code.
- **It shows the trade-offs.** The "Consequences" section forces you to be honest about the downsides.
- **It includes the team.** Anyone can propose an ADR, and the discussion happens in the open, which ties back into last quarter's work on team management.
- **New starters can catch up.** Reading the ADRs is a quick way to understand why things are the way they are.

### How I'm going to do it

- Michael Nygard's original blog post on documenting architecture decisions, and the templates at [adr.github.io](https://adr.github.io/).
- Writing ADRs for the decisions in my event-sourced demo app.
- Using it alongside the [team wiki](/blog/2022-11-15-why-every-team-needs-a-wiki.html), so the "why" is never lost.

### Practical Projects

I plan to build a small demo application using **Event Sourcing** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
