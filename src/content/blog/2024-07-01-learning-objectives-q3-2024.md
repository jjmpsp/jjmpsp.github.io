---
title: "Learning Objectives for Quarter 3 of 2024"
description: "My learning goals for Q3 2024 - measuring performance properly, with benchmarks, profilers and flame graphs, before optimising anything."
date: "2024-07-01"
tags: ["Learning", "Goals", "Rust", "WebAssembly"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about **WebAssembly**. This quarter, I want to get better at the "Performance" half of this year's theme.

### Focus for Q3 2024

For this quarter, my primary focus is shifting towards **Rust & Performance**.

1. **Mastering Rust:** I want to go beyond the basics and understand the internals.
2. **Exploring WebAssembly:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: measuring performance

The biggest lesson about performance is that you can't guess where the slow bit is. You have to measure. So this quarter is about the tools and habits for doing that well:

- **Benchmarks.** Small, repeatable tests that time one piece of code. In Rust, [Criterion](https://github.com/bheisler/criterion.rs) runs them many times and tells you whether a change actually made a statistically significant difference.
- **Profilers.** Tools that sample a running program to show where the time is really going.
- **Flame graphs.** A picture of a profile, where the widest bars are where your program spends the most time. They make it obvious where to look first.
- **Big O.** Picking a better algorithm or data structure (say, a `HashMap` lookup instead of searching a list) beats any amount of micro-optimising.

A Criterion benchmark looks like this:

```rust
use criterion::{black_box, criterion_group, criterion_main, Criterion};

fn bench_fib(c: &mut Criterion) {
    c.bench_function("fibonacci 50", |b| b.iter(|| fibonacci(black_box(50))));
}

criterion_group!(benches, bench_fib);
criterion_main!(benches);
```

### The process I want to stick to

1. Decide what "fast enough" means.
2. Measure.
3. Change one thing.
4. Measure again.
5. Keep it only if it helped.

It's the same approach as [making a website faster](/blog/2019-11-13-how-to-make-a-website-load-faster-in-2019.html), just at a lower level.

### How I'm going to do it

- *The Rust Performance Book*, which is free online.
- Using `cargo flamegraph` on my own Rust projects.

### Practical Projects

I plan to build a small demo application, designed using **System Design** principles, to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
