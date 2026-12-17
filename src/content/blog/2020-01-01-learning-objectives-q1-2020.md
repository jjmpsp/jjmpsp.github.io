---
title: "Learning Objectives for Quarter 1 of 2020"
description: "My learning goals for Q1 2020 - going beyond the basics of Docker, starting on Kubernetes, and why containers are worth the effort."
date: "2020-01-01"
tags: ["Learning", "Goals", "Docker", "K8s"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

I spent a lot of time digging into **Helm** last quarter. It was challenging, but I feel much more confident using it in production environments now.

### Focus for Q1 2020

For this quarter, my primary focus is shifting towards **Docker & Kubernetes**.

1. **Mastering Docker:** I want to go beyond the basics and understand the internals.
2. **Exploring K8s:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### Why Docker and Kubernetes?

Containers have gone from "that thing the DevOps team plays with" to the normal way of shipping software. If an application runs in a container on my laptop, it'll run the same way on a test server, in production, or in any cloud. Kubernetes then takes care of running lots of those containers: restarting them when they fail, scaling them up when they're busy, and rolling out new versions without downtime.

### This quarter: Docker internals

I've been using Docker for a while (including [Windows containers](/blog/2019-11-13-how-to-create-docker-containers-for-windows.html) at work), but mostly by copying Dockerfiles and hoping for the best. This quarter, the plan is to properly understand what's going on underneath:

- **Namespaces and cgroups.** The Linux kernel features that make a container feel like its own machine (namespaces) and stop it hogging all of the CPU and memory (cgroups). A container is really just a normal process with these applied.
- **Image layers.** Every instruction in a Dockerfile creates a layer, and layers are cached. Ordering your Dockerfile well makes builds much faster.
- **Multi-stage builds.** Build in one image, then copy only the result into a small final image, like this:

```dockerfile
# Build stage
FROM node:12 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Final stage: just the built files and a web server
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
```

### How I'm going to do it

- The official [Docker documentation](https://docs.docker.com/), especially the Dockerfile best practices page.
- Running `docker history` and `docker inspect` on images I use every day to see how they're built.
- Rewriting one of my own Dockerfiles to make the image as small as possible.

### Practical Projects

I plan to build a small demo application using **CI/CD** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
