---
title: "Why I Love Symfony Components (Without the Framework)"
description: "You don't need the whole kitchen sink. Just use the parts you need."
date: "2018-06-20"
tags: ["PHP", "Symfony", "Composer", "Architecture"]
---

I'm working on a small CLI tool for a client. They didn't want a full Laravel or Symfony installation—it needed to be lightweight.

In the past, I would have written my own router, my own console argument parser, and my own HTTP client. It would have been buggy and unmaintained.

### The Component Era

Thanks to **Composer** and standard **PSR** interfaces, I just pulled in:
- `symfony/console`: For handling command line arguments and colors.
- `symfony/process`: For executing shell commands safely.
- `guzzlehttp/guzzle`: For making API requests.

My `composer.json` is small, but I have enterprise-grade tools powering my simple script.

This is the maturation of PHP. We aren't locked into "monolithic" frameworks anymore. We are composing applications from robust, decoupled libraries. It's a great time to be a PHP developer.
