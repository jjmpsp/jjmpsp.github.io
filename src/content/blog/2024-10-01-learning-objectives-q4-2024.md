---
title: "Learning Objectives for Quarter 4 of 2024"
description: "My learning goals for Q4 2024 - applying system design principles to a small demo app, from requirements to scaling, caching and failure."
date: "2024-10-01"
tags: ["Learning", "Goals", "Rust", "WebAssembly"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about **measuring performance**. This quarter, I want to zoom out from single programs to whole systems.

### Focus for Q4 2024

For this quarter, my primary focus is shifting towards **Rust & Performance**.

1. **Mastering Rust:** I want to go beyond the basics and understand the internals.
2. **Exploring WebAssembly:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: system design

The practical project for this year is a small demo application, designed properly using **system design** principles. That means thinking about the whole system before writing code, which is something I've written about before in [systematic thinking and system design](/blog/2021-11-15-systematic-thinking-system-design-feedback.html).

The questions I want to work through for the demo app:

- **Requirements.** What does it need to do? How many users? How much data? How fast does it need to respond?
- **Components.** What are the main parts (web servers, databases, caches, queues), and how do they talk to each other?
- **Scaling.** What happens with ten times the traffic? Where's the bottleneck? (I touched on this years ago in [scaling: how the tech giants do it](/blog/2018-03-10-scaling-how-the-tech-giants-do-it.html).)
- **Data.** SQL or NoSQL? How is data partitioned and replicated? What happens if two people update the same thing at once?
- **Failure.** What happens when each part goes down? What's the impact, and how does it recover?
- **Trade-offs.** Every decision has one. Writing them down is half the value.

This is where *Designing Data-Intensive Applications* finally earns its place on my reading list every quarter. It's widely recommended for understanding the trade-offs behind databases, replication and distributed systems.

### How I'm going to do it

- Drawing the design before building it, and updating the diagram as it changes.
- Writing down each big decision and why I made it.
- Building a small part in Rust, and load testing it to see if the design holds up.

### Practical Projects

I plan to build a small demo application, designed using **System Design** principles, to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
