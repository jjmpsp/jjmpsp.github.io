---
title: "Goodbye CodeIgniter, Hello Laravel"
description: "Why I'm finally moving away from the 'include everything' pattern to a modern dependency injection container."
date: "2014-02-15"
tags: ["PHP", "Laravel", "CodeIgniter", "Frameworks", "Backend"]
archived: true
---

I've built dozens of sites with **CodeIgniter**. It was fast, simple, and the documentation was excellent. But lately, it feels... old.

The lack of namespacing (PHP 5.3 is standard now, come on!), the singleton pattern abuse, and the difficulty in unit testing controllers has pushed me to look for alternatives.

### Enter Laravel 4

I tried **Laravel** this week, and it feels like a breath of fresh air.
- **Composer:** Finally, proper package management. No more downloading zip files and dropping them into a `libraries` folder.
- **Eloquent ORM:** `User::find(1)->posts` is infinitely more readable than `$this->db->get_where(...)`.
- **Blade:** A templating engine that actually makes sense.
- **Artisan:** A command line interface for my framework? Generating boilerplate code? Yes please.

It's a steep learning curve understanding the *IoC (Inversion of Control)* container, but the code I'm writing is cleaner, more decoupled, and actually testable. CodeIgniter served me well, but it's time to move on.
