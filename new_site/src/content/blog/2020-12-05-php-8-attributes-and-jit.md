---
title: "PHP 8.0: Attributes, JIT, and Constructor Promotion"
description: "The syntactic sugar in PHP 8 is sweet. Finally, less boilerplate."
date: "2020-12-05"
tags: ["PHP", "PHP 8", "New Features", "JIT"]
---

**PHP 8.0** is out, and while everyone is talking about the **JIT (Just In Time)** compiler, I'm actually more excited about the syntax improvements.

### Constructor Property Promotion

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

I write so many Value Objects and DTOs; this saves me thousands of keystrokes.

### Attributes (Annotations)

Finally, native support for metadata! No more parsing DocBlocks with Regex to read `@Route("/api/users")`. Now we have `#[Route("/api/users")]` and it's a first-class citizen in the language.

The JIT is cool for CPU-intensive tasks, but these syntax changes make *every* file I write cleaner.
