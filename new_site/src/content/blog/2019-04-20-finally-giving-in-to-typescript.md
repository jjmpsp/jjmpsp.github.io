---
title: "Finally Giving in to TypeScript"
description: "I fought it for years. I didn't want build steps. I was wrong."
date: "2019-04-20"
tags: ["JavaScript", "TypeScript", "Frontend", "Typing"]
archived: true
---

"JavaScript is dynamic! That's the power!"

That was my argument for years. I didn't want to define interfaces. I didn't want to compile my code just to run it. I thought **TypeScript** was just Java developers trying to ruin the web.

### The Bug That Broke the Camel's Back

Last week, we shipped a bug to production because I passed a number string `"5"` into a function that expected a number `5`, and `math.floor` returned something unexpected. It took us 4 hours to debug.

If we had TypeScript, the compiler would have yelled at me in VS Code before I even saved the file.

### Experience So Far

I'm converting a small utility library to TypeScript.
1.  **Autocomplete is god-tier.** I don't need to tab back and forth to documentation to remember object properties.
2.  **Refactoring is safe.** I can rename a function and know it updated everywhere.
3.  **`any` is a trap.** I'm trying really hard not to use `any`, but it's tempting when the types get complex.

I'm sorry, Microsoft. You were right. Types are good.
