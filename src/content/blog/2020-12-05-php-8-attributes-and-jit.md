---
title: "PHP 8.0: Attributes, JIT, and Constructor Promotion"
description: "The syntactic sugar in PHP 8 is sweet: constructor promotion, attributes, named arguments, match, and the nullsafe operator, plus what the JIT really does."
date: "2020-12-05"
tags: ["PHP", "PHP 8", "New Features", "JIT", "Web Development"]
---

**PHP 8.0** is out, and while everyone is talking about the **JIT (Just In Time)** compiler, I'm actually more excited about the syntax improvements.

<!--more-->

## Constructor Property Promotion

Look at this diff. It's beautiful.

```php
// Old PHP
class Point {
    public float $x;
    public float $y;
    public function __construct(float $x, float $y) {
        $this->x = $x;
        $this->y = $y;
    }
}

// PHP 8
class Point {
    public function __construct(
        public float $x,
        public float $y,
    ) {}
}
```

I write so many Value Objects and DTOs; this saves me thousands of keystrokes. (Notice the trailing comma after the last parameter too. That's now allowed in parameter lists, which makes diffs cleaner.)

## Attributes (Annotations)

Finally, native support for metadata! No more parsing DocBlocks with Regex to read `@Route("/api/users")`. Now we have `#[Route("/api/users")]` and it's a first-class citizen in the language.

```php
// Before: a comment that a library had to parse
/**
 * @Route("/api/users", methods={"GET"})
 */
public function list() { /* ... */ }

// PHP 8: real syntax, checked by the language
#[Route('/api/users', methods: ['GET'])]
public function list() { /* ... */ }
```

Frameworks can read attributes with the Reflection API (`$method->getAttributes()`), and because they're actual code, your IDE understands them too. Symfony already supports them for routes.

## Named Arguments

You can now pass arguments by name, in any order, and skip the optional ones you don't care about:

```php
// What does true mean here? Who knows.
htmlspecialchars($string, ENT_QUOTES, 'UTF-8', false);

// Ah, that's what it means.
htmlspecialchars($string, double_encode: false);
```

## match

`match` is like `switch`, but it returns a value, uses strict comparison (`===`), and doesn't need `break`:

```php
$label = match ($statusCode) {
    200, 201 => 'Success',
    404      => 'Not found',
    500      => 'Server error',
    default  => 'Unknown',
};
```

If nothing matches and there's no `default`, it throws an error rather than quietly carrying on.

## The Nullsafe Operator

No more chains of null checks:

```php
// Before
$country = null;
if ($user !== null && $user->getAddress() !== null) {
    $country = $user->getAddress()->getCountry();
}

// PHP 8
$country = $user?->getAddress()?->getCountry();
```

## And the JIT?

PHP normally compiles your code to *opcodes*, which are then run by the Zend Engine (and cached by OPcache). The JIT goes a step further and compiles hot code paths into machine code while the program runs.

For CPU-heavy work (maths, image processing, long-running scripts) that can be a big speed boost. For a typical web app, which spends most of its time waiting on the database and the network, the difference is much smaller. It's switched off by default; you turn it on in `php.ini`:

```ini
opcache.enable=1
opcache.jit_buffer_size=100M
opcache.jit=tracing
```

The JIT is cool for CPU-intensive tasks, but these syntax changes make *every* file I write cleaner.

Which PHP 8 feature are you most looking forward to using?
