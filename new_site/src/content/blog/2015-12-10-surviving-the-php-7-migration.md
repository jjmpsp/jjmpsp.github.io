---
title: "Surviving the PHP 7 Migration: It Breaks, But It's Fast"
description: "We upgraded our legacy application from PHP 5.6 to 7.0. Here is everything that broke."
date: "2015-12-10"
tags: ["PHP", "Migration", "Performance", "Legacy Code"]
archived: true
---

The hype around **PHP 7** is real. They're claiming 2x performance improvements over PHP 5.6. For our resource-heavy reporting dashboard, that's a massive cost saving on servers.

So, we decided to upgrade.

### The "Fatal Error" Parade

We knew old `mysql_*` functions were removed (we cleaned most of those up years ago), but we got caught by a few other gotchas:
1.  **Uniform Variable Syntax:** `$foo->$bar['baz']` is interpreted differently now. We had to rewrite a bunch of dynamic property access logic.
2.  **Fatal Errors:** Many things that used to just be warnings or notices are now fatal errors that crash the request.
3.  **`set_exception_handler`:** The new `Throwable` interface meant our custom error handling caught `Exception` but missed `Error`.

### The Result

After three days of patching usage of `func_get_args()` and fixing variable references, we deployed.

The response times on our API dropped from ~350ms to ~160ms. **Without changing a single line of application logic.**

The pain of the upgrade was absolutely worth the performance gain. If you are still on 5.6, get off it now.
