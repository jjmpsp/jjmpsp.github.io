---
title: "Serverless Functions: My Backend is Gone"
description: "Experimenting with serverless functions on Vercel (and AWS Lambda) for an image-resizing API: how it works, the pros and cons, and the database connection problem."
date: "2022-02-10"
tags: ["Serverless", "AWS", "Backend", "Architecture"]
---

I've spent years managing VPSs, configuring Nginx, and worrying about uptime monitoring.

For my latest side project (a simple API that resizes images), I decided to try **Serverless Functions**.

<!--more-->

### What "serverless" actually means

There are still servers, obviously. You just don't manage them. You write a function, upload it, and the platform runs it whenever a request (or some other event) comes in. It handles scaling, patching and restarting for you, and you pay per request rather than per month.

### The Setup

I deployed a Next.js app to **Vercel**, and created a file under `pages/api/resize.js`.

That was it.

No SSH. No `apt-get update`. No configuring PM2 to restart the node process if it crashes.

Every file in `pages/api` becomes its own function. Here's roughly what mine looks like, using the [sharp](https://sharp.pixelplumbing.com/) image library:

```javascript
// pages/api/resize.js
import sharp from 'sharp';

export default async function handler(req, res) {
  const { url, width = 400 } = req.query;
  if (!url) {
    return res.status(400).json({ error: 'Missing url' });
  }

  const original = await fetch(url).then(r => r.arrayBuffer());
  const resized = await sharp(Buffer.from(original))
    .resize(parseInt(width, 10))
    .webp()
    .toBuffer();

  res.setHeader('Content-Type', 'image/webp');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.send(resized);
}
```

(That `Cache-Control` header matters: it means a CDN can keep the resized image, so the function only has to run once per image and size. In a real version I'd also only allow URLs from my own domains, or anyone could use it to resize their images on my bill!)

Under the hood, Vercel runs these as AWS Lambda functions, so the same ideas apply if you go straight to AWS.

### The Paradigm Shift

Everything is event-driven now. The function spins up cold, runs for 200ms, and dies.

**Pros:**
- **Cost:** It costs literally $0.00 until someone uses it.
- **Scale:** If 10,000 people hit it at once, AWS just spins up 10,000 instances (in theory). In practice, AWS accounts have a concurrency limit (1,000 by default) that you can ask to increase.
- **No maintenance:** no OS updates, no security patches, no 3am "the server's down" alerts.

**Cons:**
- **Cold Starts:** That first request after a while takes 2 seconds, because the platform has to start a fresh environment and load your code. Smaller functions with fewer dependencies start faster.
- **Time and size limits:** functions have a maximum run time, so long-running jobs need a different approach.
- **Database Connections:** This is the tricky part. Opening a new DB connection for every request is a bad idea. I had to learn about connection pooling in a stateless environment.

### The database connection problem

A traditional server opens a pool of database connections when it starts, and reuses them for every request. Serverless functions don't have a "start", and with 500 functions running at once, you can easily open 500 connections and knock your database over.

What helps:

- **Create the connection outside the handler.** Code outside the handler function runs once per instance, and a warm instance reuses it for the next request.
- **Use a connection pooler** in front of the database, like PgBouncer for PostgreSQL, or a managed option like Amazon RDS Proxy.
- **Use a database built for it.** Databases with an HTTP API (like DynamoDB) don't need long-lived connections at all.

```javascript
import { Pool } from 'pg';

// Created once per instance and reused while it stays warm
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });

export default async function handler(req, res) {
  const { rows } = await pool.query('SELECT id, name FROM products LIMIT 10');
  res.json(rows);
}
```

It's not a silver bullet, but for micro-tasks and utility APIs? I'm never provisioning an EC2 instance again.
