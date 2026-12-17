---
title: "Learning Objectives for Quarter 2 of 2024"
description: "My learning goals for Q2 2024 - compiling Rust to WebAssembly, running it in the browser, and when Wasm is (and isn't) the right tool."
date: "2024-04-01"
tags: ["Learning", "Goals", "Rust", "WebAssembly"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about getting to grips with **Rust**'s ownership and borrowing rules. This quarter, I'm moving on to the second item on my list.

### Focus for Q2 2024

For this quarter, my primary focus is shifting towards **Rust & Performance**.

1. **Mastering Rust:** I want to go beyond the basics and understand the internals.
2. **Exploring WebAssembly:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: WebAssembly

WebAssembly (Wasm) is a compact binary format that runs in every modern browser at close to native speed. You don't usually write it by hand: you compile it from languages like Rust, C++ or Go. Rust has some of the best tooling for it, which is why it's next on my list.

With [wasm-pack](https://rustwasm.github.io/wasm-pack/) and `wasm-bindgen`, exposing a Rust function to JavaScript is just an attribute:

```rust
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn fibonacci(n: u32) -> u64 {
    let (mut a, mut b) = (0u64, 1u64);
    for _ in 0..n {
        let next = a + b;
        a = b;
        b = next;
    }
    a
}
```

```bash
wasm-pack build --target web
```

Then from JavaScript:

```javascript
import init, { fibonacci } from './pkg/my_wasm.js';

await init();
console.log(fibonacci(50));
```

### When is it worth it?

This is the main thing I want to work out. WebAssembly is great for heavy number crunching: image and video processing, games, simulations, or bringing existing C/C++ libraries to the web. But calling between JavaScript and Wasm has a cost, and for everyday DOM work, plain JavaScript is usually simpler and just as fast.

It's also not just for browsers any more. WASI lets Wasm run on servers, and some platforms use it for lightweight, sandboxed functions at the edge.

### How I'm going to do it

- The free [Rust and WebAssembly book](https://rustwasm.github.io/docs/book/).
- Building a small browser demo that does something heavy in Rust, and comparing it with a plain JavaScript version.

### Practical Projects

I plan to build a small demo application, designed using **System Design** principles, to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
