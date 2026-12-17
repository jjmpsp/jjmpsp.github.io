---
title: "Learning Objectives for Quarter 4 of 2020"
description: "My learning goals for Q4 2020 - running containers well in production with health checks, resource limits, monitoring and a proper reverse proxy."
date: "2020-10-01"
tags: ["Learning", "Goals", "Docker", "K8s"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about building a **CI/CD pipeline** to get my demo app deployed automatically. This quarter, I want to look after it properly once it's running.

### Focus for Q4 2020

For this quarter, my primary focus is shifting towards **Docker & Kubernetes**.

1. **Mastering Docker:** I want to go beyond the basics and understand the internals.
2. **Exploring K8s:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: running it in production

Deploying something is the easy part. Keeping it healthy is where the real work is. The areas I want to focus on:

- **Health checks.** Kubernetes can only restart a broken container if it knows it's broken. *Liveness probes* answer "is this container alive?", and *readiness probes* answer "is it ready to receive traffic?".
- **Resource requests and limits.** Tell Kubernetes how much CPU and memory a container needs, and the most it's allowed, so one greedy app can't starve everything else on the node.
- **Monitoring.** Prometheus to collect metrics, and Grafana to graph them. If you can't see it, you can't fix it.
- **Getting traffic in.** I've already compared [Traefik, NGINX and HAProxy](/blog/2020-08-15-choosing-reverse-proxy-traefik-nginx-haproxy.html) as reverse proxies, so the next step is putting one in front of the cluster as an Ingress controller.

Probes and limits are just a few extra lines in the container spec:

```yaml
containers:
  - name: demo
    image: registry.example.com/demo:abc123
    resources:
      requests:
        cpu: 100m
        memory: 128Mi
      limits:
        cpu: 500m
        memory: 256Mi
    livenessProbe:
      httpGet:
        path: /healthz
        port: 8080
      initialDelaySeconds: 10
    readinessProbe:
      httpGet:
        path: /ready
        port: 8080
```

### How I'm going to do it

- Adding `/healthz` and `/ready` endpoints to my demo app.
- Installing Prometheus and Grafana on my local cluster with Helm, which is where last year's Helm practice comes in handy.
- Deliberately breaking things (killing pods, filling up memory) to see how the cluster reacts.

### Practical Projects

I plan to build a small demo application using **CI/CD** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
