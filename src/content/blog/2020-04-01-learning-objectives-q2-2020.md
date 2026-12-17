---
title: "Learning Objectives for Quarter 2 of 2020"
description: "My learning goals for Q2 2020 - moving from Docker to Kubernetes, running a local cluster, and the core objects I want to understand."
date: "2020-04-01"
tags: ["Learning", "Goals", "Docker", "K8s"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about getting under the hood of **Docker**. This quarter, it's time to move up a level.

### Focus for Q2 2020

For this quarter, my primary focus is shifting towards **Docker & Kubernetes**.

1. **Mastering Docker:** I want to go beyond the basics and understand the internals.
2. **Exploring K8s:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: Kubernetes for real

Docker runs containers. Kubernetes runs *lots* of containers, across lots of machines, and keeps them in the state you asked for. I wrote about [the core concepts of Kubernetes](/blog/2018-10-10-understanding-the-core-concepts-of-kubernetes.html) a while back, but reading about it and running it are two very different things.

The goal this quarter is to get properly comfortable with the core objects:

- **Pods:** one or more containers that run together.
- **Deployments:** "I want 3 copies of this pod running, always", plus rolling updates.
- **Services:** a stable address in front of a set of pods.
- **ConfigMaps and Secrets:** configuration kept out of the image.
- **Ingress:** routing outside traffic to the right service.

A Deployment is a good place to start, as it shows the whole idea of Kubernetes in a few lines. You describe what you want, and Kubernetes works out how to get there:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hello
spec:
  replicas: 3
  selector:
    matchLabels:
      app: hello
  template:
    metadata:
      labels:
        app: hello
    spec:
      containers:
        - name: hello
          image: nginx:alpine
          ports:
            - containerPort: 80
```

### How I'm going to do it

- **A local cluster.** [minikube](https://minikube.sigs.k8s.io/) or [kind](https://kind.sigs.k8s.io/) run a whole Kubernetes cluster on a laptop, so I can break things without anyone noticing.
- **The official [Kubernetes tutorials](https://kubernetes.io/docs/tutorials/)**, which walk through deploying, exposing, scaling and updating an app.
- **kubectl, every day.** `kubectl get`, `describe` and `logs` are how you find out what's actually going on.

### Practical Projects

I plan to build a small demo application using **CI/CD** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
