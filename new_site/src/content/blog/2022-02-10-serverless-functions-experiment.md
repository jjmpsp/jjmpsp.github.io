---
title: "Serverless Functions: My Backend is Gone"
description: "Experimenting with AWS Lambda and Vercel. Do I really not need a server anymore?"
date: "2022-02-10"
tags: ["Serverless", "AWS", "Backend", "Architecture"]
---

I've spent years managing VPSs, configuring Nginx, and worrying about uptime monitoring.

For my latest side project—a simple API that resizes images—I decided to try **Serverless Functions**.

### The Setup

I deployed a Next.js app to **Vercel**, and created a file under `pages/api/resize.js`.

That was it.

No SSH. No `apt-get update`. No configuring PM2 to restart the node process if it crashes.

### The Paradigm Shift

Everything is event-driven now. The function spins up cold, runs for 200ms, and dies.

**Pros:**
- **Cost:** It costs literally $0.00 until someone uses it.
- **Scale:** If 10,000 people hit it at once, AWS just spins up 10,000 instances (in theory).

**Cons:**
- **Cold Starts:** That first request after a while takes 2 seconds.
- **Database Connections:** This is the tricky part. Opening a new DB connection for every request is a bad idea. I had to learn about connection pooling in a stateless environment.

It's not a silver bullet, but for micro-tasks and utility APIs? I'm never provisioning an EC2 instance again.
