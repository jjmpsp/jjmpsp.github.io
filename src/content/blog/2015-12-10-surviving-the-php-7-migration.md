---
title: "Surviving the PHP 7 Migration: It Breaks, But It's Fast"
description: "We upgraded our legacy application from PHP 5.6 to 7.0. Here is everything that broke."
date: "2015-12-10"
tags: ["PHP", "Migration", "Performance", "Legacy Code", "Web Development"]
archived: true
---

The hype around **PHP 7** is real. They're claiming 2x performance improvements over PHP 5.6. For our resource-heavy reporting dashboard, that's a massive cost saving on servers.

So, we decided to upgrade.

<!--more-->

## Why is PHP 7 so much faster?

PHP 7 is built on a reworked engine (the "PHPNG" project). The short version is that it uses a lot less memory to store the same values, and it does a lot less copying of data around behind the scenes. Less memory and less work means more requests per second from the same server, and that's before you change any of your own code.

## The "Fatal Error" Parade

We knew old `mysql_*` functions were removed (we cleaned most of those up years ago), but we got caught by a few other gotchas.

### 1. Uniform Variable Syntax

`$foo->$bar['baz']` is interpreted differently now. We had to rewrite a bunch of dynamic property access logic.

PHP 7 reads variable expressions strictly from left to right. In PHP 5, that line meant "the property whose name is stored in `$bar['baz']`". In PHP 7, it means "get the property named by `$bar`, then take `['baz']` from it". The fix is to add braces so there's no doubt what you mean:

```php
// PHP 5 meaning, written so it works the same in PHP 7
$foo->{$bar['baz']}

// PHP 7 meaning
($foo->$bar)['baz']
```

### 2. Fatal Errors

Many things that used to just be warnings or notices are now fatal errors that crash the request. Calling a method on `null`, for example, used to stop the request with a fatal error that you couldn't catch at all. Now it throws an `Error` that you *can* catch, but only if you know to look for it, which brings me on to...

### 3. `set_exception_handler` and `Throwable`

The new `Throwable` interface meant our custom error handling caught `Exception` but missed `Error`. In PHP 7, both `Exception` and the new `Error` class implement `Throwable`, but `Error` does *not* extend `Exception`. So code like this quietly stops catching things:

```php
try {
    $report->generate();
} catch (Exception $e) {
    // Never reached for an Error in PHP 7!
    Log::error($e);
}
```

We changed our handlers to catch both. If you need to support PHP 5 and 7 at the same time, catch them separately:

```php
try {
    $report->generate();
} catch (Throwable $e) { // PHP 7
    Log::error($e);
} catch (Exception $e) { // PHP 5
    Log::error($e);
}
```

### 4. `func_get_args()`

In PHP 7, `func_get_args()` returns the *current* value of a parameter, not the value it was originally passed. So if a function changes `$id` before calling `func_get_args()`, you get the changed value. We had a few old helper functions that relied on the old behaviour.

## How we tested it

If you're about to do the same, here's what I'd suggest:

- **Run your test suite on PHP 7** before you change anything else. If you don't have a test suite, now is a great excuse to start one.
- **Use a static checker** such as [php7cc](https://github.com/sstalle/php7cc) to scan your code for things that are known to break.
- **Turn error reporting all the way up** on your staging server and click through every page. Notices you've been ignoring for years are a good hint of where the problems are.
- **Check your extensions.** Not every PECL extension had a PHP 7 version on day one.

## The Result

After three days of patching usage of `func_get_args()` and fixing variable references, we deployed.

The response times on our API dropped from ~350ms to ~160ms. **Without changing a single line of application logic.**

The pain of the upgrade was absolutely worth the performance gain. If you are still on 5.6, get off it now.
