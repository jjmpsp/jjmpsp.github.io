---
title: "Systematic Thinking: How to Design Better Systems Through Feedback"
description: "A practical guide to systematic thinking, expanding on ideas, and using feedback loops to build more effective systems."
date: "2021-11-15"
tags: ["System Design", "Architecture", "Best Practices", "Engineering"]
---

The difference between a good system and a great system isn't just the code. It's the **thinking** that went into it.

I've seen brilliant developers build systems that fall apart under real-world use. I've also seen average developers build systems that scale beautifully and last for years. The difference? **Systematic thinking** and a relentless focus on **feedback**.

Let me explain what I mean.

<!--more-->

## What is Systematic Thinking?

Systematic thinking is the ability to see a system as a whole, not just a collection of parts. It's understanding:

- How components interact with each other
- What happens when things go wrong
- How changes in one part affect the rest
- Where bottlenecks and failure points exist

It's the difference between building a feature and building a **system** that can evolve.

### Example: Building a User Authentication System

**Without systematic thinking:**
- "I need to store passwords. I'll use bcrypt and save them in the database."

**With systematic thinking:**
- "Users need to authenticate. What happens when:
  - The database is down?
  - Someone forgets their password?
  - We need to add 2FA later?
  - We scale to millions of users?
  - We need to comply with GDPR?
  - An attacker tries to brute-force logins?"

See the difference? The first approach solves the immediate problem. The second approach **thinks through the system**.

## The Process: How to Think Systematically

Here's the framework I use when designing any system:

### 1. **Start with the Problem, Not the Solution**

Don't jump straight to "I'll use Redis for this" or "Let's build a microservice."

Ask:
- What problem am I actually solving?
- Who are the users?
- What are the constraints? (performance, cost, time, team size)
- What does success look like?

Write this down. Seriously. If you can't articulate the problem clearly, you can't design a good solution.

### 2. **Map Out the System**

Draw a diagram. It doesn't have to be fancy: whiteboard sketches work fine.

Identify:
- **Inputs**: What data comes into the system?
- **Outputs**: What does the system produce?
- **Components**: What are the major pieces?
- **Dependencies**: What external systems do you rely on?
- **Data flow**: How does information move through the system?

This visual map helps you spot problems before you write a single line of code.

### 3. **Identify Failure Points**

Every system fails. The question is: how does it fail?

For each component, ask:
- What happens if this fails?
- How will we detect the failure?
- How will we recover?
- What's the impact on users?

**Example**: If your payment processing service goes down, can users still browse products? Can they add items to their cart? Or does the entire site crash?

Design for graceful degradation, not catastrophic failure.

### 4. **Think in Layers**

Good systems are built in layers, each with a clear responsibility:

- **Presentation layer**: UI, API responses
- **Business logic layer**: Core rules and workflows
- **Data layer**: Storage and retrieval
- **Infrastructure layer**: Servers, databases, queues

When you separate concerns, you can:
- Test each layer independently
- Replace components without rewriting everything
- Scale different parts of the system separately

### 5. **Plan for Change**

Requirements change. Technologies change. Your system needs to adapt.

Ask:
- What's likely to change in the next 6 months? 2 years?
- How can I make those changes easier?
- What should be configurable vs. hard-coded?

**Example**: Don't hard-code API endpoints. Use environment variables. Don't tightly couple your business logic to a specific database. Use an abstraction layer.

## The Power of Feedback Loops

Here's the secret to great system design: **feedback loops**.

A feedback loop is any mechanism that gives you information about how your system is performing, so you can adjust and improve.

### Types of Feedback Loops

#### 1. **Monitoring and Observability**

You can't improve what you can't measure.

Implement:
- **Metrics**: Response times, error rates, throughput
- **Logs**: What's happening in the system?
- **Alerts**: When something goes wrong, know immediately
- **Dashboards**: Visualise system health at a glance

**Example**: If your API response time suddenly spikes, you need to know *why*. Is it a database query? A third-party service? A memory leak? Without feedback, you're flying blind.

#### 2. **User Feedback**

Your users will tell you what's broken, if you listen.

Collect:
- Error reports
- Feature requests
- Usage analytics
- Support tickets

**Example**: If 80% of your users abandon the checkout process at the same step, that's feedback. Something is wrong. Fix it.

#### 3. **Code Reviews and Pair Programming**

Other developers are a feedback loop. They'll spot issues you missed.

Ask:
- Is this code clear?
- Are there edge cases I didn't consider?
- Is this the right approach?

**Example**: I once wrote a caching layer that I thought was brilliant. A colleague pointed out it would break under concurrent writes. Feedback saved me from a production disaster.

#### 4. **Testing as Feedback**

Tests aren't just for catching bugs. They're feedback on your design.

If your code is hard to test, it's probably poorly designed:
- Too many dependencies?
- Too tightly coupled?
- Doing too much in one function?

**Example**: If you need to mock 10 different services to test a single function, that function is doing too much. Refactor it.

#### 5. **Post-Mortems and Retrospectives**

When something goes wrong (and it will), learn from it.

After an incident, ask:
- What happened?
- Why did it happen?
- How can we prevent it next time?
- What early warning signs did we miss?

**Example**: Your database ran out of disk space and crashed the site. Why didn't you have alerts for disk usage? Why didn't you have automated backups? Fix the process, not just the symptom.

## Expanding on Ideas: The Iterative Approach

You don't need to design the perfect system on day one. In fact, you can't.

Here's how to expand on ideas systematically:

### Start Small, Then Iterate

1. **Build the simplest version that works** (MVP - Minimum Viable Product)
2. **Deploy it and gather feedback**
3. **Identify the biggest pain point**
4. **Fix it**
5. **Repeat**

**Example**: 
- V1: A simple form that saves data to a database
- Feedback: "It's too slow"
- V2: Add caching
- Feedback: "I can't edit my submissions"
- V3: Add edit functionality
- Feedback: "I need to export this data"
- V4: Add CSV export

Each iteration is informed by real feedback, not guesswork.

### Ask "What If?" Questions

Challenge your assumptions:
- What if traffic increases 10x?
- What if this third-party API goes down?
- What if we need to support multiple languages?
- What if regulations change?

These questions force you to think beyond the immediate problem.

### Use Prototypes and Experiments

Don't commit to a design until you've tested it.

Build a quick prototype:
- Does this approach work?
- Is it fast enough?
- Is it maintainable?

If not, try a different approach. Fail fast, learn quickly.

## Practical Tips for Better System Design

### ✅ **Do:**

- **Document your decisions**: Why did you choose this approach? Future you (or your team) will thank you.
- **Keep it simple**: Complexity is the enemy of reliability. Use the simplest solution that works.
- **Build in observability from day one**: You can't debug what you can't see.
- **Plan for failure**: Assume everything will break eventually.
- **Iterate based on real data**: Don't guess. Measure and improve.

### ❌ **Don't:**

- **Over-engineer**: Don't build for problems you don't have yet.
- **Ignore feedback**: If users are complaining, listen.
- **Skip documentation**: "The code is self-documenting" is a lie.
- **Optimise prematurely**: Make it work, then make it fast.
- **Design in isolation**: Get feedback early and often.

## A Real-World Example

Let me walk you through a real system I designed:

**Problem**: We needed a job queue to process background tasks (sending emails, generating reports, etc.).

**Initial Design**:
- Use Redis as a queue
- Workers pull jobs and process them
- Store results in the database

**Feedback Loop 1 (Monitoring)**:
- Jobs were piling up during peak hours
- **Action**: Added more workers and implemented auto-scaling

**Feedback Loop 2 (User Reports)**:
- Some jobs were failing silently
- **Action**: Added retry logic and failure notifications

**Feedback Loop 3 (Code Review)**:
- A colleague pointed out we had no way to prioritise urgent jobs
- **Action**: Implemented priority queues

**Feedback Loop 4 (Post-Mortem)**:
- Redis crashed and we lost all queued jobs
- **Action**: Added job persistence and dead-letter queues

Each iteration made the system more robust. We didn't design the perfect system on day one. We built it incrementally based on feedback.

## Final Thoughts

Systematic thinking isn't about being perfect. It's about:
- **Seeing the big picture**
- **Planning for failure**
- **Building feedback loops**
- **Iterating based on real data**

The best systems aren't built by lone geniuses who get everything right the first time. They're built by teams who think systematically, gather feedback, and continuously improve.

So next time you're designing a system:
1. Understand the problem deeply
2. Map out the components and interactions
3. Identify failure points
4. Build in feedback loops
5. Start simple and iterate

Your future self (and your team) will thank you.

---

**Further Reading:**
- *Thinking in Systems* by Donella Meadows
- *The Design of Everyday Things* by Don Norman
- *Release It!* by Michael Nygard (on designing for failure)
- *Site Reliability Engineering* by Google (on feedback loops and observability)
