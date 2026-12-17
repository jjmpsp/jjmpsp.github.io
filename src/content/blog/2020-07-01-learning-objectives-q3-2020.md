---
title: "Learning Objectives for Quarter 3 of 2020"
description: "My learning goals for Q3 2020 - building a CI/CD pipeline that builds, tests and deploys a containerised demo app to Kubernetes."
date: "2020-07-01"
tags: ["Learning", "Goals", "Docker", "K8s"]
---

Another quarter, another set of technologies to master. The tech world moves fast, and sticking to a learning plan is the only way to keep up.

<!--more-->

### Retrospective on Last Quarter

Last quarter's plan was all about getting hands-on with **Kubernetes** on a local cluster (I've written up some of that in [diving into Kubernetes](/blog/2020-05-15-diving-into-kubernetes.html)). This quarter, I want to join the dots.

### Focus for Q3 2020

For this quarter, my primary focus is shifting towards **Docker & Kubernetes**.

1. **Mastering Docker:** I want to go beyond the basics and understand the internals.
2. **Exploring K8s:** I've heard great things about this tool and want to build a small side project with it.
3. **Reading:** I'm planning to finish "Designing Data-Intensive Applications" (again).

### This quarter: the pipeline

Knowing Docker and Kubernetes is one thing. Getting code from a `git push` all the way to a running container, automatically and safely, is where they really pay off. That's what CI/CD is about:

- **Continuous Integration (CI):** every push is built and tested automatically, so problems are caught straight away.
- **Continuous Delivery/Deployment (CD):** every change that passes the tests can be (or is) released automatically.

The pipeline I want to build for my demo app looks like this:

1. Push to GitHub.
2. Run the tests.
3. Build a Docker image, tagged with the commit hash.
4. Push it to a container registry.
5. Update the Kubernetes Deployment to use the new image.

Using GitHub Actions, the first few steps look something like this:

```yaml
name: build
on:
  push:
    branches: [master]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm ci && npm test
      - run: docker build -t registry.example.com/demo:${{ github.sha }} .
      - run: docker push registry.example.com/demo:${{ github.sha }}
```

Tagging images with the commit hash (rather than `latest`) means I always know exactly which code is running, and rolling back is just a case of deploying the previous tag.

### How I'm going to do it

- The [GitHub Actions documentation](https://docs.github.com/en/actions).
- Keeping registry credentials and the cluster's config in the CI tool's secrets, never in the repository.
- Starting simple: one environment first, then adding a staging step before production (like I did for [GitHub Pages environments](/blog/2019-11-13-how-to-create-multiple-environments-for-github-pages.html)).

### Practical Projects

I plan to build a small demo application using **CI/CD** to cement this knowledge. Theory is good, but code is better.

What are you learning this quarter?
