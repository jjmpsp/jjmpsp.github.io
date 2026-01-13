---
title: "Taming JavaScript Structure with Backbone.js and Marionette"
description: "My experience moving from jQuery soup to structured MVC applications using Backbone and Marionette."
date: "2013-08-15"
tags: ["JavaScript", "Backbone.js", "Marionette", "MVC", "Frontend"]
archived: true
---

I've been building websites with **jQuery** for years. It's great for simple DOM manipulation - `$('.my-div').hide()`, `$('.btn').click(...)` - it gets the job done. But recently, as my client projects have grown into full-blown web applications, my `scripts.js` file has turned into a 2,000-line monster of spaghetti code.

Enter **Backbone.js**.

It promises to bring *Model-View-Controller (MVC)* structure to the frontend. I must admit, trying to manually manage Views and avoid memory leaks ("zombie views") was a nightmare at first.

### Why Marionette?

Then I found **Marionette.js**. It sits on top of Backbone and solves so many boilerplate issues.
- **Regions:** Finally, a logical way to manage where views render.
- **ItemView vs CollectionView:** Makes rendering lists trivial.
- **Garbage Collection:** It automatically cleans up event listeners when a view is destroyed. Thank goodness.

I'm currently rebuilding a dashboard for a client using this stack. It feels overkill for a simple site, but for this complex app, having a dedicated 'Model' for my data and a 'View' for the UI logic is a lifesaver.

Is anyone else using this? Or are you all moving to this new thing called **AngularJS**?
