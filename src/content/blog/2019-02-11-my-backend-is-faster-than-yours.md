---
title: My backend is faster than yours...
date: 2019-02-11
tags: ["Backend", "PHP", "Architecture", "Frameworks", "Laravel", "Web Development"]
description: Choosing a backend in 2019, why PHP is still a strong contender, and twelve things to look for in a backend framework.
archived: true
---

*Warning:* Dirty minded people have probably read this title wrong 🍑

As a full stack developer, something I've been thinking about for a long time is that there are just so many combinations of tech stacks this day and age.

Evaluating different frameworks for a website's front-end is pretty easy. My train of thought usually goes something like the following:

<!--more-->

- Ease of development and don't care about speed? jQuery
- Speed but lack of ease of development and a lot of re-inventing the wheel? Vanilla JavaScript
- Cutting edge, component driven? React
- etc..

But evaluating a backend has become somewhat more difficult.

## Why is the backend so hard to choose?

On the front-end, everything ends up as JavaScript running in a browser. On the backend, you've got PHP, Node.js, Python, Ruby, Go, Java, C#... and each of those has several popular frameworks. They all handle HTTP requests and talk to databases, so on paper they can all do the job.

A project that intends to solve some of this divergence is GraphQL. No, not a database technology, but instead a way of querying an API for data. The client asks for exactly the fields it needs, in one request, and the server works out how to fetch them. It doesn't care what language the backend is written in, which makes the front-end a little less tied to whatever is running behind it.

## How do real companies choose?

Interestingly, a lot of companies' reasons have very little to do with raw speed. Here are a couple of explanations from [StackShare](https://stackshare.io/karlbecker/decisions/102255183769595112):

> We use PHP because we started as a startup and this was the fastest way to prototype our ideas back when we started.

> We use Node.js because it allows our full-stack developers to have less context-switching when working on different areas of our systems. Whether it's frontend or backend, there's no major syntax changes. Every single member of our team is experienced with a variety of languages, but reducing the cognitive overhead that comes with switching languages lets us more smoothly switch between front-end and back-end development.
> It was a pretty hot new technology when we adopted it at the company's inception in 2011, and we're glad it's progressed and matured so much since then... and of course, still has more maturing to go, but we'll keep adopting new versions and features and fixes as they come!

Speed of development, the skills your team already has, and how the technology fits with everything else. That's what actually drives most decisions.

## So which backend to use?

Disclaimer:
I have been a PHP fan for years. Some HATE the language but for me it's always worked well and served its purpose well.

If you're one of those people who hate PHP, then I recommend you check out PHP 7 and its new features. Combine that with some understanding of basic security and data sanitisation, and you've now got a half decent language which can scale to hundreds of thousands of users with some small configuration changes. This is why I think it's pretty neat.

## What to look for in a framework

As a developer who has created a PHP framework in the past and worked with several different technologies, these are the things you should be looking out for in a framework:

1. **CLI support.** Does the framework support running commands from the CLI as well as a webserver? You'll want it for scheduled tasks, database migrations, queue workers, and one-off scripts.

2. **API support.** Can you create an API easily? Look for routing that handles different HTTP methods, JSON responses out of the box, and some help with versioning and authentication.

3. **CSRF support.** Do you need to implement a custom CSRF (Cross Site Request Forgery) mechanism within the framework? Or is there a built-in form builder which makes building CSRF-protected forms automatic? You really don't want to be rolling your own.

4. **Service driven.** Does the framework support dependency injection and a service container, so that your code is split into small services that can be swapped out and tested on their own?

5. **Is there an admin dashboard?** Some frameworks even generate a basic admin panel from your data models, which can save days of work on a client project.

6. **ORM system.** Does the framework support an ORM (Object Relational Mapper) system 'out of the box'? ORMs can significantly improve the ease of development if used correctly and can simplify the code you write for everyday database queries. Just keep an eye on the queries they generate.

7. **Middleware support.** If you need to run some code on every request (or a group of requests), like checking a user is logged in, logging, or adding headers, middleware lets you do it in one place instead of copying it into every controller.

8. **Hooks support.** Similar to the point I made above about middleware, having the option to hook into data events (such as "a user was created" or "an order was saved") can simplify how you think of the data flow within your application.

9. **Cache service.** Caching is one of those things that developers often overlook. Unless you're writing your backend in pure machine code (which I hope not for the sake of your sanity!!) then chances are your application is already running on some layers of abstraction that cost time on every request. A built-in cache (with support for Redis or Memcached) makes it easy to avoid doing the same expensive work twice.

10. **Helper methods.** Does the framework include helper methods for the boring stuff: string and array manipulation, dates, URLs, validation? Small things, but they add up.

11. **Authentication support.** Logging in, registration, password resets, and "remember me" are easy to get subtly wrong. A framework that gives you a well-tested version is worth a lot.

12. **Plugin support.** As a developer, you shouldn't need to be constantly writing software from scratch. In fact, you should be reusing other people's well-maintained code wherever it makes sense. A healthy package ecosystem (via Composer, npm, and so on) means somebody has probably already solved your problem.

## Do you even need a backend?

Sometimes we have to think if a backend is even required for the content we want to publish to the web. In fact, this is the exact situation I hit last year when I decided to [ditch WordPress in favour of Jekyll](/blog/2018-05-10-why-i-ditched-wordpress-for-jekyll.html). Personally, the speed increase was my main reason for wanting to switch to using static pages, but another main benefit is that I now no longer need to support yet another server and save money from doing so.

The fastest backend, after all, is no backend at all.
