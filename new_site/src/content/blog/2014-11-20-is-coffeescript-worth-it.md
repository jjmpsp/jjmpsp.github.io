---
title: "Is CoffeeScript Worth the Transpilation Step?"
description: "Syntactic sugar or unnecessary abstraction? My thoughts on Python-esque JavaScript."
date: "2014-11-20"
tags: ["JavaScript", "CoffeeScript", "Syntactic Sugar"]
archived: true
---

I've joined a team that uses **CoffeeScript** exclusively. Coming from a C# and standard JS background, the significant whitespace and lack of curly braces `{}` was a shock to the system.

### The Good

It is undeniably concise.
- **Functions:** `(x) -> x * x` is so much cleaner than `function(x) { return x * x; }`.
- **Classes:** Finally, a class syntax that looks like a real class!
- **Existential Operator:** `user?.name` is a feature I wish native JS had right now.

### The Bad

Debugging involves map files, which can sometimes be flaky. And there is that underlying fear: *what if the transpiler output is inefficient?*

I also find myself constantly converting JS snippets from Stack Overflow into CoffeeScript in my head (or using js2coffee.org).

### Verdict

It's fun to write, primarily because it lets me type less. But with the rumors of **ES6** bringing classes and arrow functions to native JavaScript soon, I wonder if CoffeeScript's days are numbered? For now, I'm enjoying the cleaner files.
