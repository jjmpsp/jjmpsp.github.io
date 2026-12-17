---
title: "Learning Objectives for Quarter 3 of 2023"
description: "My learning goals for Q3 2023 - building a demo app with GitHub Copilot as a pair programmer, and how to get the best out of AI coding tools."
date: "2023-07-01"
tags: ["Learning", "Goals", "OpenAI", "Python"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about using **Python** to automate everyday tasks. This quarter, I want to turn the AI on my own code.

### Focus for Q3 2023

For this quarter, my primary focus is shifting towards **AI & Automation**.

1. **Mastering OpenAI:** I want to go beyond the basics and understand the internals.
2. **Exploring Python:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: the demo app, with GitHub Copilot

The practical project for this year is a small demo application built with **GitHub Copilot** as a pair programmer. Copilot suggests code as you type in your editor, from a single line to a whole function.

What I want to find out:

- **Where it genuinely saves time.** Boilerplate, tests, regular expressions, and "how do I do X in a language I don't use often" all seem like good candidates.
- **Where it gets things wrong.** Suggestions can look perfectly reasonable and still be subtly broken, use outdated APIs, or introduce security issues.
- **How to steer it.** Clear function names, a good comment describing what you want, and having related files open all seem to give it better context.

For example, writing a descriptive comment and a function signature is often enough for it to suggest the rest:

```python
def slugify(title: str) -> str:
    """Convert a blog post title into a URL-friendly slug.
    Lowercase, replace spaces with hyphens, remove anything that
    isn't a letter, number or hyphen."""
```

### My ground rules

- **I review every line** before accepting it, as if a junior developer had written it.
- **Tests first** where I can, so I know whether a suggestion actually works.
- **If I don't understand it, I don't commit it.**

### How I'm going to do it

- The [GitHub Copilot documentation](https://docs.github.com/en/copilot).
- Building the demo app with Copilot switched on, and keeping notes on what helped and what didn't.

### Practical Projects

I plan to build a small demo application using **GitHub Copilot** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
