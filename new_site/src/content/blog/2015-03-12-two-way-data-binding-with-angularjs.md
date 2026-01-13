---
title: "Understanding Two-Way Data Binding in AngularJS"
description: "The magic of ng-model and why I might never touch jQuery for forms again."
date: "2015-03-12"
tags: ["JavaScript", "AngularJS", "Frontend", "Frameworks"]
archived: true
---

I finally took the plunge into **AngularJS** (the Google framework everyone is talking about).

The first time I typed into an input field with `ng-model="name"` and saw `{{name}}` update instantly on the screen without writing a single event listener... my mind was blown.

### MVC within the Browser

Directives like `ng-repeat` make displaying lists incredibly easy compared to the concatenation loops I used to write. Dependency Injection for services feels robust (very reminiscent of my backend PHP/Java work).

### Performance Concerns?

I've heard people mention "digest cycles" and performance issues if you have too many watchers. I haven't hit that yet, but I'm building a relatively small CRUD app. The productivity boost relative to manually syncing the DOM with my data object is undeniable.

I'm officially putting jQuery on the shelf for application logic. It's still useful for plugins, but Angular owns the DOM now.
