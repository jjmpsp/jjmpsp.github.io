---
title:  How to avoid scope creep in I.T projects
date: 2019-11-13
tags: ["Project Management", "Scope Creep", "Software Development", "Career"]
description: What scope creep is, why it happens, and seven practical ways to stop it taking over your IT and software projects.
---

If you've ever worked on an IT project, you'll already know that one of the most difficult parts of managing technical projects is avoiding 'scope creep'. This post aims to demystify 'scope creep' and give you a better understanding of how to manage scope creep in IT projects.

<!--more-->

## What is scope creep?

If you're unaware of what the term 'scope creep' is then chances are that you're very early on in your software development career.

Scope creep is when a project slowly grows beyond what was originally agreed. It rarely happens all at once. It's a "could you just add..." here, and a "wouldn't it be nice if..." there. Each request seems small on its own, but together they push back deadlines, blow budgets, and burn out the people doing the work.

Common causes:

- requirements that were never written down properly,
- no clear agreement on what is *out* of scope,
- stakeholders who weren't involved at the start turning up halfway through, and
- nobody feeling able to say "not in this phase".

## Stand your ground

You'll often find that business managers, and higher up managers like to feel like they're in charge of developers but the truth is they should have more respect for developers as they're the workers who write the code that's powering applications and business logic for the products they manage. Without you they wouldn't have a job in the first place. With that in mind, it's important that you stand your ground in making sure you make yourself comfortable with the project before jumping straight to writing code.

## 1. Identify stakeholders

If you're a software developer, contractor, or project manager then the first thing you should do is sit in the shoes of the project stakeholders. If you're having a hard time finding out who this is then ask yourself "who wants software built for them?" - is it a neighbour, a different department at a company, or maybe your parents.

Then ask who else is affected: the people who'll use it every day, the people who'll support it, and whoever is paying for it. A stakeholder you forget about at the start is the one most likely to turn up with new requirements later.

## 2. Identify the complete product requirements

Listing absolutely every feature is a challenging, yet rewarding task. The more of an understanding you have of a requirement, the easier it is to estimate the effort involved and prevent "just one more thing" from being added later.

A simple way to prioritise them is **MoSCoW**:

- **Must have:** the project fails without it.
- **Should have:** important, but there's a workaround.
- **Could have:** nice to have, if there's time.
- **Won't have (this time):** agreed and written down as out of scope.

## 3. Set project deliverables

This is the most important rule of them all. Outline exactly what you're going to be creating for your client and, more importantly, what you are NOT going to be creating. Having a clear boundary is your best defence against scope creep.

## 4. Write a contract early on

Whether it's a formal contract with a client or a signed-off project brief inside your organisation, get the scope, deliverables, and timescales agreed in writing before the work starts. Include how changes will be handled: who can request them, how they'll be estimated, and who approves the extra time or cost.

That last part matters. Scope *changing* isn't the problem (projects should adapt as you learn more). The problem is scope changing without anyone agreeing what it costs.

## 5. Use project management tools to track your progress

Tools such as Trello are perfect for outlining project requirements. A board with columns like *To do*, *In progress* and *Done* makes it obvious to everyone what was agreed and what's been added since. When a new request comes in, it goes on the board as a new card, so it's visible, discussed, and prioritised rather than quietly squeezed in.

## 6. Label "nice to have" work in your branch names

Prefix your git branch names with 'dsc' so you can easily identify which branches are 'nice to have' features:

```text
feature/21-dsc-social-share
```

DSC = Development Scope Creep

Depending on your software development lifecycle, you may disagree with the above naming convention. Personally, it's an approach I like taking as it allows me to give a lower priority focus on features that contain the DSC prefix. It also makes it easy to search for branches directly from a command line or git client:

```bash
git branch --list "*dsc*"
```

## 7. Make your code modular in the first place

Writing code that is modular not only means you can use it in future projects, but making changes becomes a quicker process. If you're wondering how you can write modular code then you probably need to read up on design patterns, Object Orientated code, and reflection to get a better idea of how to write software with a pluggable architecture.

Modular code won't stop scope creep, but it does make the changes you *do* agree to a lot less painful.

## Summary

1. Identify your stakeholders.
2. Write down the complete requirements, and prioritise them.
3. Agree what you will (and won't) deliver.
4. Put it in a contract, including how changes are handled.
5. Track everything in a project management tool.
6. Label the nice-to-haves.
7. Keep your code modular.

By following the above guidance you should instantly start to become a more successful developer and make your job a lot easier than it once was.
