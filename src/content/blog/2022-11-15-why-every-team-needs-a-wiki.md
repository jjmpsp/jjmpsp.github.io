---
title: "If You Work in a Team, You Need a Wiki"
date: 2022-11-15
tags: ["Documentation", "Teamwork", "Business Continuity", "Knowledge Management", "Management"]
description: Why internal documentation saved my team after a massive organizational collapse and why you should start yours today.
---

In 2022, I started a new role at a company with a massive, vibrant workforce. We had hundreds of talented people across multiple departments, and the pace of development was breakneck. But within months, the landscape shifted dramatically. 

A series of company insolvencies, combined with the subsequent redundancies and people quitting for more stable shores, brought the team down from a crowd to just a few individuals. 

<!--more-->

### The Dark Side of Institutional Knowledge

When the workforce shrunk, we didn't just lose colleagues; we lost **decades** of institutional knowledge. Because so few processes were documented properly, simple tasks suddenly became insurmountable hurdles. 

"How do we deploy to the legacy staging server?" 
"Who has the master key for the SSL certificates?" 
"What is the specific workaround for that weird bug in the payroll integration?"

The answers to these questions had walked out the door. We were left with "tribal knowledge" that had finally run out of tribe members. It was a wake-up call for business continuity.

### The Wiki Rescue

We realized that if we were going to survive, and eventually thrive again, we needed a single source of truth. We implemented a team wiki (using a simple, searchable tool) and made it a mandatory part of our culture. Every time we figured out a "lost" process, it went into the wiki. Every new bug fix, server configuration, and administrative workflow was documented immediately.

The results were transformative:
1. **Business Continuity Restored**: Even as more people left during the transition, the knowledge stayed. New hires (when we eventually started growing again) could be onboarded in days instead of weeks.
2. **Reduced Cognitive Load**: No more "pestering" the one person who knows how a system works. The answer is in the wiki.
3. **Consistency**: Processes were followed the same way every time, reducing human error.
4. **Empowerment**: Junior members felt more confident taking on tasks because they had a clear guide to follow.

### What to Put in It

If you're starting from nothing, these are the pages that pay off fastest:

- **How to get set up:** accounts, access, software and the first-day checklist for a new starter.
- **Systems and services:** what each one does, where it runs, who owns it, and who supports it.
- **Runbooks:** step-by-step instructions for routine and emergency tasks, like deployments, restarts, certificate renewals and restoring from backup.
- **Suppliers and contracts:** who to call, account numbers, renewal dates.
- **Known issues and workarounds:** that "weird bug in the payroll integration" goes here.
- **Decisions:** what was decided, when, and *why*. Future you will want to know.

And a few things that should **not** go in it: passwords, API keys and other secrets. Point to where they're kept (a password manager or secrets vault) instead.

### Keeping It Alive

A wiki that nobody updates is almost worse than no wiki, because people stop trusting it. A few habits help:

- **Every page has an owner** and a "last reviewed" date.
- **"Did you update the wiki?"** becomes part of finishing any piece of work.
- **Link to it instead of answering.** When someone asks a question that's already documented, send them the link. If it isn't documented, answer it, then write it up.
- **Keep pages short and searchable.** One topic per page, with a clear title, beats a 40-page manual.
- **Use templates** for common page types, so pages look the same and nothing gets missed.

### Why You Should Start Yours Today

If you're reading this and thinking, "My team is stable, we don't need this," you're exactly the person who needs it most. Documentation is an insurance policy for your team's intelligence. 

Don't wait for a crisis, a round of redundancies, or your lead developer to win the lottery and disappear. Start your wiki today. It doesn't have to be perfect; it just has to exist. 

Your future self (and your future team) will thank you.
