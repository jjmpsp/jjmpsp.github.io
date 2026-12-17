---
title: "Adding AI to My Workflow: It's Not Cheating, It's Efficient"
description: "How CoPilot and LLMs have changed the way I write boilerplate code."
date: "2024-03-01"
tags: ["AI", "Coding", "CoPilot", "Productivity"]
---

There is a lot of doom and gloom about AI replacing developers. I don't see it that way.

I've been using **GitHub Copilot** for a month now.

<!--more-->

### It's a Super-Powered Autocomplete

It doesn't "solve" the architectural problems. It doesn't know *why* I want to build a specific feature.

But when I type:

```javascript
function calculateDaysBetweenDates(date1, date2)
```

It fills in the implementation instantly. Something like:

```javascript
function calculateDaysBetweenDates(date1, date2) {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round(Math.abs((date2 - date1) / oneDay));
}
```

I didn't have to Google syntax. I didn't have to look up the `Date` API. I just kept flowing.

### Where it helps (and where it doesn't)

**Good at:**
- **Boilerplate:** config files, DTOs, form validation, API clients.
- **Tests:** give it a function and it'll suggest the obvious test cases (and occasionally one you hadn't thought of).
- **Unfamiliar syntax:** a regex, a bash one-liner, or a language you only touch once a year.
- **Explaining code:** asking Copilot Chat "what does this do?" on a gnarly legacy function is surprisingly useful.

**Not so good at:**
- **The big picture:** architecture, trade-offs and *why*.
- **Your business rules:** it doesn't know your users or your domain.
- **Being up to date:** it can suggest APIs that have since been deprecated.

### Getting better suggestions

- **Name things clearly.** `calculateDaysBetweenDates` gets a better suggestion than `calc`.
- **Write the comment first.** Describe what the function should do, then let it suggest the code.
- **Keep related files open.** It uses your open tabs as context.
- **Accept less.** Taking a suggestion line by line (rather than a whole 40-line block) keeps you in control.

### The Risk

The risk is complacency. Sometimes it suggests code that *looks* right but uses a deprecated library or has a subtle bug. Code Review is more important than ever, even for your own code. And be careful with what you paste into any AI tool: keep secrets, credentials and personal data out of it, and check your organisation's policy first.

I think of it like a Junior Developer pair programming with me. Fast, eager to help, but needs supervision.

Are you embracing the AI tools or blocking them?
