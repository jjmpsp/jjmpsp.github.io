---
title: "Learning Objectives for Quarter 1 of 2024"
description: "My learning goals for Q1 2024 - learning Rust properly, starting with ownership and borrowing, and why it's worth the steep learning curve."
date: "2024-01-01"
tags: ["Learning", "Goals", "Rust", "WebAssembly"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

I spent a lot of time digging into **Go** last quarter. It was challenging, but I feel much more confident using it in production environments now.

### Focus for Q1 2024

For this quarter, my primary focus is shifting towards **Rust & Performance**.

1. **Mastering Rust:** I want to go beyond the basics and understand the internals.
2. **Exploring WebAssembly:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### Why Rust?

Go taught me how nice it is to have a fast, compiled language with simple deployment (one binary, no runtime to install). Rust goes further: it's as fast as C and C++, but its compiler stops whole classes of bugs, like using memory after it's been freed, or two threads changing the same data at once, before your code ever runs. It's also topped the Stack Overflow survey's "most loved language" list for years.

The catch is the learning curve. Rust makes you think about things other languages hide from you.

### This quarter: ownership and borrowing

This is the bit everyone says is hard, so I want to tackle it first:

- **Ownership.** Every value has exactly one owner. When the owner goes out of scope, the value is freed. No garbage collector needed.
- **Moving.** Assigning a value to another variable *moves* it. The original can't be used any more.
- **Borrowing.** You can lend a value out with a reference (`&`) without giving up ownership. You can have lots of read-only references, *or* one mutable reference (`&mut`), but not both at once.

```rust
fn length(s: &String) -> usize {
    s.len() // borrows s, doesn't take ownership
}

fn main() {
    let name = String::from("Joel");
    let len = length(&name);
    println!("{} has {} letters", name, len); // name is still usable

    let moved = name;
    // println!("{}", name); // compile error: name was moved
}
```

The compiler's error messages are famously helpful, which makes a big difference when it keeps telling you no.

### How I'm going to do it

- [The Rust Programming Language](https://doc.rust-lang.org/book/) ("the book"), free online.
- [Rustlings](https://github.com/rust-lang/rustlings), small exercises that get you reading and fixing Rust code.
- Rewriting a small command-line tool of mine in Rust.

### Practical Projects

I plan to build a small demo application, designed using **System Design** principles, to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
