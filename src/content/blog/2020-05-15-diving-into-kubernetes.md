---
title: "Experimenting with Kubernetes: Moving Beyond Docker Compose"
description: "A weekend hack moving a Laravel app from Docker Compose to a local Kubernetes cluster with Minikube: what pods, deployments and services are, and the lessons I learned."
date: "2020-05-15"
# heroImage: "/static/img/blog/kubernetes-experiment.jpg"
tags: ["DevOps", "Kubernetes", "Docker", "Infrastructure"]
---

I've been using **Docker** for local development for years now. It's fantastic: no more "it works on my machine" excuses, cleaner dependency management, and `docker-compose up` is ingrained in my muscle memory. But lately, I've felt like I'm hitting a ceiling.

Docker Compose is great for running a stack on a single server (or my laptop), but what happens when you need to scale? What happens when one container dies and needs to be resurrected on a different node?

Enter **Kubernetes (K8s)**.

<!--more-->

I'll be honest, my previous attempts to learn K8s involved reading dry documentation and getting overwhelmed by terms like *Ingress*, *Sidecar*, and *StatefulSet*. This weekend, I decided to stop reading and start *doing*.

### Docker Compose vs Kubernetes

If you know Compose, a lot of Kubernetes maps across:

| Docker Compose | Kubernetes | What it does |
|---|---|---|
| A service's container | **Pod** | One or more containers running together |
| `deploy: replicas: 3` | **Deployment** | Keeps a set number of pods running, and handles rolling updates |
| Service name on the network | **Service** | A stable name and IP in front of a group of pods |
| `ports: - "80:80"` | **Service** (NodePort/LoadBalancer) or **Ingress** | Lets outside traffic in |
| `environment:` / `.env` | **ConfigMap** and **Secret** | Configuration kept out of the image |
| `volumes:` | **PersistentVolumeClaim** | Storage that outlives a pod |

The big difference is that Compose *starts* things, and Kubernetes keeps *watching* them. You tell it what you want, and it constantly works to make reality match.

### Key Takeaways from the Weekend Hack

I fired up a local cluster using **Minikube** (though I hear **Kind** is great too) and tried to port one of my old PHP/Laravel apps.

```bash
minikube start
kubectl create deployment laravel --image=my-laravel-app:latest
kubectl expose deployment laravel --type=NodePort --port=80
minikube service laravel
```

Here is what I learned:

1. **Pods are ephemeral.** This was a hard mindset shift. You can't just SSH into a container and change a config file. You have to treat them like cattle, not pets. Any change you make inside a pod is lost when it's replaced, so config belongs in ConfigMaps, and anything you need to keep (uploads, sessions, the database) has to live outside the pod.
2. **Declarative configuration is powerful.** Writing `.yaml` files for *Deployments* and *Services* felt tedious at first, but realising I could nuke the entire cluster and restore it with `kubectl apply -f .` was a lightbulb moment.
3. **Networking is... complex.** Exposing a service to the outside world wasn't as simple as `ports: - "80:80"`. I spent a good few hours understanding NodePorts vs LoadBalancers.

On that last point, here's the short version:

- **ClusterIP** (the default): only reachable from inside the cluster.
- **NodePort**: opens a port (30000–32767) on every node. Fine for testing.
- **LoadBalancer**: asks your cloud provider for a real load balancer with a public IP. On Minikube, `minikube tunnel` fakes this for you.
- **Ingress**: one entry point that routes traffic to different services by hostname or path. This is what you'd usually use in production.

### Commands I used constantly

```bash
kubectl get pods                 # what's running?
kubectl describe pod <name>      # why isn't it running?!
kubectl logs -f <name>           # what's it saying?
kubectl exec -it <name> -- sh    # poke around (but don't change anything!)
kubectl apply -f .               # make the cluster match my YAML
```

### Why bother?

Is it overkill for my personal blog? Absolutely. But for the complex systems I work on professionally, the self-healing capabilities alone are worth the learning curve.

I'm definitely going to dive deeper into **Helm** charts next. Templating these massive YAML files seems like the only way to stay sane.

Has anyone else made the jump recently? What tools are you using to manage your clusters?
