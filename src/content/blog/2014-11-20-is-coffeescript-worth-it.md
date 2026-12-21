---
title: "Is CoffeeScript Worth the Transpilation Step?"
description: "Syntactic sugar or unnecessary abstraction? My thoughts on Python-esque JavaScript."
date: "2014-11-20"
tags: ["JavaScript", "CoffeeScript", "Syntactic Sugar", "Web Development"]
archived: true
---

I've joined a team that uses **CoffeeScript** exclusively. Coming from a C# and standard JS background, the significant whitespace and lack of curly braces `{}` was a shock to the system.

<!--more-->

## What is CoffeeScript?

CoffeeScript is a little language that compiles down to plain JavaScript. You write `.coffee` files, run them through the compiler, and out come normal `.js` files that any browser can run. The idea is to keep all the good parts of JavaScript but with a cleaner, Ruby/Python-style syntax.

Here's a quick taste. This CoffeeScript:

```coffeescript
square = (x) -> x * x

class Animal
  constructor: (@name) ->

  speak: ->
    "#{@name} makes a noise"
```

compiles into something like this JavaScript:

```javascript
var Animal, square;

square = function(x) {
  return x * x;
};

Animal = (function() {
  function Animal(name) {
    this.name = name;
  }

  Animal.prototype.speak = function() {
    return "" + this.name + " makes a noise";
  };

  return Animal;
})();
```

You can see why people like it!

## The Good

It is undeniably concise.

- **Functions:** `(x) -> x * x` is so much cleaner than `function(x) { return x * x; }`.
- **Classes:** Finally, a class syntax that looks like a real class!
- **Existential Operator:** `user?.name` is a feature I wish native JS had right now. No more `if (user && user.name)` chains.
- **String interpolation:** `"Hello #{name}"` instead of `'Hello ' + name`.
- **Comprehensions:** `(item.name for item in items when item.active)` replaces a whole `for` loop.
- **`var` is handled for you:** you can't accidentally create a global variable by forgetting `var`, which is one of the most common JavaScript bugs out there.

## The Bad

Debugging involves map files, which can sometimes be flaky. When they don't work, the line numbers in your browser's console point at the compiled JavaScript, not the CoffeeScript you actually wrote. And there is that underlying fear: *what if the transpiler output is inefficient?*

There are a few other things that have caught me out:

- **Implicit returns.** Every function returns its last expression, whether you wanted it to or not. Loops at the end of a function quietly build and return an array.
- **Whitespace matters.** One wrong indent and your code means something completely different, and it's not always obvious.
- **No variable shadowing.** If a variable with the same name exists in an outer scope, CoffeeScript reuses it rather than creating a new one. That's caused me at least one "how is this value changing?!" moment.
- **Another build step.** Everything has to be compiled before it runs, so you need a watcher or a task runner set up on every machine.

I also find myself constantly converting JS snippets from Stack Overflow into CoffeeScript in my head (or using js2coffee.org).

## Verdict

It's fun to write, primarily because it lets me type less. If you're on a team that already uses it, embrace it. You'll be up to speed in a week or two.

If you're starting a new project on your own, I'd think twice. Every new developer has to learn it, and with the rumours of **ES6** bringing classes and arrow functions to native JavaScript soon, I wonder if CoffeeScript's days are numbered?

For now, I'm enjoying the cleaner files.
