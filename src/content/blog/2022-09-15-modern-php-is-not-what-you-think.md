---
title: "Modern PHP Is Not What You Think It Is"
description: "Stop making 'PHP is dead' jokes. A tour of modern PHP 8.1: union types, enums, readonly properties, fibers, performance, and the tooling around it."
date: "2022-09-15"
tags: ["PHP", "Modern PHP", "Types", "Ecosystem", "Web Development"]
---

I still hear the jokes. "Does anyone still use PHP?" "Double underscore spaghetti code."

If you haven't looked at PHP since version 5, you are criticising a ghost. **Modern PHP** (8.1+) is a strictly typed, object-oriented language with a massive ecosystem.

<!--more-->

## What's changed

### Types

We have union types `int|string`, intersection types `HasName&HasId`, and `readonly` properties. Add `declare(strict_types=1);` to the top of a file, and PHP will throw an error instead of quietly converting `"5"` into `5`:

```php
<?php
declare(strict_types=1);

final class Money
{
    public function __construct(
        public readonly int $amount,     // can be set once, never changed
        public readonly Currency $currency,
    ) {}
}

function format(int|float $value): string
{
    return number_format($value, 2);
}
```

### Enums

Native enums are finally here and they are powerful. They can have values, methods, and even implement interfaces:

```php
enum Status: string
{
    case Draft = 'draft';
    case Published = 'published';
    case Archived = 'archived';

    public function label(): string
    {
        return match ($this) {
            Status::Draft => 'Draft',
            Status::Published => 'Live',
            Status::Archived => 'Archived',
        };
    }
}

$status = Status::from('published');
echo $status->label(); // Live
```

No more class constants and hoping nobody passes in a string you didn't expect.

### Async

There's no native async/await yet, but PHP 8.1 added **Fibers** to the language itself, which are the building block that async libraries need. Tools like **Swoole**, **ReactPHP** and **Amp** are pushing the boundaries, and Laravel Octane uses Swoole (or RoadRunner) to keep your app in memory between requests.

### Performance

PHP 7 roughly doubled the speed of PHP 5.6 for typical web apps, PHP 8 added a JIT compiler, and every release since has kept improving. PHP 8.1 blows Python and Ruby out of the water in raw web benchmarks. (I wrote about the [PHP 8.0 features](/blog/2020-12-05-php-8-attributes-and-jit.html) when it came out.)

## The ecosystem

The language is only half of it. The tooling around PHP today is excellent:

- **Composer** for dependencies, with hundreds of thousands of packages on Packagist.
- **Laravel** and **Symfony**, two mature frameworks that are a joy to work with (and I've long been a fan of [Symfony's components](/blog/2018-06-20-why-i-love-symfony-components.html)).
- **PHPStan** and **Psalm** for static analysis, catching bugs before your code even runs.
- **PHPUnit** and **Pest** for testing.
- **PSR standards** from the PHP-FIG, so libraries work nicely together.

## So why do people still laugh at it?

Mostly because of old code. A lot of the web still runs on PHP written fifteen years ago, and it's easy to judge a language by its worst examples. Plenty of terrible JavaScript was written in 2007 too!

I use Go and Node.js for specific tasks, but for building a robust, maintainable web application with complex business logic? PHP + Laravel/Symfony is still unbeatable in development speed and stability.

When did you last give PHP a proper look?
