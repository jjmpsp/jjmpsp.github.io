---
title: "Finally Giving in to TypeScript"
description: "I fought it for years. I didn't want build steps. I was wrong."
date: "2019-04-20"
tags: ["JavaScript", "TypeScript", "Frontend", "Typing", "Web Development"]
archived: true
---

"JavaScript is dynamic! That's the power!"

That was my argument for years. I didn't want to define interfaces. I didn't want to compile my code just to run it. I thought **TypeScript** was just Java developers trying to ruin the web.

<!--more-->

## The Bug That Broke the Camel's Back

Last week, we shipped a bug to production because I passed a number string `"5"` into a function that expected a number `5`, and `Math.floor` returned something unexpected. It took us 4 hours to debug.

If we had TypeScript, the compiler would have yelled at me in VS Code before I even saved the file.

Here's the kind of thing I mean. In plain JavaScript, nothing stops this:

```javascript
function addVat(price) {
  return price + price * 0.2;
}

addVat("5"); // "51" - string concatenation, then maths. Oops.
```

In TypeScript, you say what the function expects:

```typescript
function addVat(price: number): number {
  return price + price * 0.2;
}

addVat("5");
// Error: Argument of type '"5"' is not assignable to parameter of type 'number'.
```

The red squiggle appears as you type. No deploy, no 4 hours of debugging.

## What TypeScript actually is

TypeScript is JavaScript with types added on top. Every valid JavaScript file is (more or less) valid TypeScript, and the compiler strips the types out again to give you normal JavaScript that runs anywhere. The types only exist while you're writing code, to catch mistakes before they happen.

## Experience So Far

I'm converting a small utility library to TypeScript.

1. **Autocomplete is god-tier.** I don't need to tab back and forth to documentation to remember object properties.
2. **Refactoring is safe.** I can rename a function and know it updated everywhere.
3. **`any` is a trap.** I'm trying really hard not to use `any`, but it's tempting when the types get complex.

That last one is worth expanding on. `any` switches type checking off for that value, so one `any` can quietly spread through your code and you lose the safety you came for. When you genuinely don't know what something is (data from an API, for example), TypeScript 3's `unknown` type is a much safer choice: it forces you to check what you've got before you use it.

Interfaces are where it starts to feel really nice:

```typescript
interface User {
  id: number;
  name: string;
  email?: string; // optional
}

function greet(user: User) {
  return `Hello ${user.name}`;
}
```

Now every function that takes a `User` knows exactly what's on it, and so does your editor.

## Adopting it gradually

You don't have to convert everything in one go, which was one of my biggest worries. A few things that have helped:

- **Start with `allowJs`.** TypeScript can compile your existing `.js` files alongside new `.ts` ones, so you can convert one file at a time.
- **Turn on `strict` early** if you can, ideally on new code. It's much harder to switch on later.
- **Install type definitions** for libraries you use. Most popular packages have them available as `@types/<package-name>` on npm.

A minimal `tsconfig.json` to get started:

```json
{
  "compilerOptions": {
    "target": "es2017",
    "module": "commonjs",
    "strict": true,
    "allowJs": true,
    "outDir": "dist"
  },
  "include": ["src"]
}
```

I'm sorry, Microsoft. You were right. Types are good.
