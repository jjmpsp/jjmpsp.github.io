---
title: "Learning Objectives for Quarter 1 of 2025"
description: "My learning goals for Q1 2025 - going beyond the basics of microservices, where to draw service boundaries, and when not to use them."
date: "2025-01-01"
tags: ["Learning", "Goals", "Microservices", "Team Management"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

I spent a lot of time digging into **Distributed Systems** last quarter. It was challenging, but I feel much more confident using it in production environments now.

### Focus for Q1 2025

For this quarter, my primary focus is shifting towards **Architecture & Leadership**.

1. **Mastering Microservices:** I want to go beyond the basics and understand the internals.
2. **Exploring Team Management:** I want to get better at this, and put what I learn into practice with my own team.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### Why architecture and leadership?

As my career moves further into leading teams and making decisions about technology, the hard problems are less about which framework to use and more about how systems (and the people who build them) fit together. So this year, I'm splitting my time between the technical side (architecture) and the people side (leadership).

### This quarter: microservices

Microservices split an application into small services that can be built, deployed and scaled on their own, usually by separate teams. Done well, teams can move quickly without treading on each other's toes. Done badly, you get a "distributed monolith": all the complexity of a distributed system, with none of the benefits.

What I want to understand properly:

- **Where to draw the boundaries.** Domain-Driven Design's *bounded contexts* are the usual guide: split by business capability (orders, payments, customers), not by technical layer.
- **Data ownership.** Each service owns its own data. Other services ask for it through an API or listen for events, rather than reading another service's database.
- **Communication.** Synchronous calls (HTTP, gRPC) are simple but couple services together. Asynchronous messaging is more resilient, but harder to reason about.
- **When *not* to use them.** For a small team, a well-structured monolith is often the better choice. A common piece of advice is to start with a monolith and split it up only when you have a good reason.

### How I'm going to do it

- *Building Microservices* by Sam Newman (who I saw give a keynote at [Cloud Native London](/blog/2019-09-29-cloud-native-london-review.html) back in 2019).
- Sketching how the systems I work with could be split, and where the boundaries would really be.

### Practical Projects

I plan to build a small demo application using **Event Sourcing** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
