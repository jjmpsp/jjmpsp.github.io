---
title: "Experimenting with Kubernetes: Moving Beyond Docker Compose"
description: "My journey taking container orchestration to the next level by setting up a local K8s cluster and realizing why everyone makes a fuss about pods."
date: "2020-05-15"
# heroImage: "/static/img/blog/kubernetes-experiment.jpg"
tags: ["DevOps", "Kubernetes", "Docker", "Infrastructure"]
---

I've been using **Docker** for local development for years now. It's fantastic—no more "it works on my machine" excuses, cleaner dependency management, and `docker-compose up` is ingrained in my muscle memory. But lately, I've felt like I'm hitting a ceiling.

Docker Compose is great for running a stack on a single server (or my laptop), but what happens when you need to scale? What happens when one container dies and needs to be resurrected on a different node?

Enter **Kubernetes (K8s)**.

I'll be honest, my previous attempts to learn K8s involved reading dry documentation and getting overwhelmed by terms like *Ingress*, *Sidecar*, and *StatefulSet*. This weekend, I decided to stop reading and start *doing*.

### key Takeaways from Weekend Hack

I fired up a local cluster using **Minikube** (though I hear **Kind** is great too) and tried to port one of my old PHP/Laravel apps.

Here is what I learned:

1.  **Pods are ephemeral.** This was a hard mindset shift. You can't just SSH into a container and change a config file. You have to treat them like cattle, not pets.
2.  **Declarative Configuration is powerful.** Writing `.yaml` files for *Deployments* and *Services* felt tedious at first, but realizing I could nuke the entire cluster and restore it with `kubectl apply -f .` was a lightbulb moment.
3.  **Networking is... complex.** Exposing a service to the outside world wasn't as simple as `ports: - "80:80"`. I spent a good few hours understanding NodePorts vs LoadBalancers.

### Why bother?

Is it overkill for my personal blog? Absolutely. But for the complex systems I work on professionally, the self-healing capabilities alone are worth the learning curve.

I'm definitely going to dive deeper into **Helm** charts next. Templating these massive YAML files seems like the only way to stay sane.

Has anyone else made the jump recently? What tools are you using to manage your clusters?
